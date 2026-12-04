'use client';

import { useEffect, useRef } from 'react';
import type { MotionTier } from '@/lib/client/device';

type Node = { x: number; y: number; vx: number; vy: number; r: number; hot: boolean };

/**
 * Slow neural-network constellation. Canvas 2D (no WebGL library), capped
 * pixel ratio, paused when off-screen or when the tab is hidden.
 */
export default function NeuralField({ tier }: { tier: Exclude<MotionTier, 'off'> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const lite = tier === 'lite';
    const dpr = Math.min(window.devicePixelRatio || 1, lite ? 1 : 1.5);
    const linkDist = lite ? 110 : 140;
    const frameGap = lite ? 1000 / 30 : 0; // lite phones: 30fps cap
    let w = 0;
    let h = 0;
    let nodes: Node[] = [];
    let raf = 0;
    let last = 0;
    let visible = true;
    const pointer = { x: -9999, y: -9999, active: false };

    const seed = () => {
      const area = w * h;
      const count = lite ? Math.min(26, Math.round(area / 22000)) : Math.min(72, Math.round(area / 15000));
      nodes = Array.from({ length: Math.max(12, count) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.4 + 0.6,
        hot: Math.random() < 0.08
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible || (frameGap && now - last < frameGap)) return;
      last = now;

      ctx.clearRect(0, 0, w, h);

      for (const n of nodes) {
        if (pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 160 * 160 && d2 > 1) {
            const f = (1 - Math.sqrt(d2) / 160) * 0.035;
            n.vx += dx * f * 0.02;
            n.vy += dy * f * 0.02;
          }
        }
        n.vx *= 0.995;
        n.vy *= 0.995;
        // keep a minimum drift so the field never freezes
        if (Math.abs(n.vx) < 0.04) n.vx += (Math.random() - 0.5) * 0.02;
        if (Math.abs(n.vy) < 0.04) n.vy += (Math.random() - 0.5) * 0.02;
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = w + 20;
        if (n.x > w + 20) n.x = -20;
        if (n.y < -20) n.y = h + 20;
        if (n.y > h + 20) n.y = -20;
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDist * linkDist) {
            const alpha = (1 - Math.sqrt(d2) / linkDist) * 0.32;
            ctx.strokeStyle = `rgba(0,229,255,${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        if (pointer.active) {
          const dx = a.x - pointer.x;
          const dy = a.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 180 * 180) {
            ctx.strokeStyle = `rgba(255,107,26,${((1 - Math.sqrt(d2) / 180) * 0.4).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        ctx.fillStyle = n.hot ? 'rgba(255,107,26,.95)' : 'rgba(125,243,255,.85)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.hot ? n.r + 0.6 : n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = pointer.y >= 0 && pointer.y <= rect.height;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    resize();
    raf = requestAnimationFrame(draw);

    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && document.visibilityState === 'visible';
    });
    io.observe(canvas);
    const onVis = () => {
      visible = document.visibilityState === 'visible';
    };
    document.addEventListener('visibilitychange', onVis);
    if (!lite) {
      window.addEventListener('pointermove', onPointer, { passive: true });
      window.addEventListener('pointerdown', onPointer, { passive: true });
      window.addEventListener('pointerleave', onLeave);
      window.addEventListener('blur', onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointerdown', onPointer);
      window.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
    };
  }, [tier]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full animate-[fadeIn_1.2s_ease_forwards] opacity-0" aria-hidden="true" />;
}
