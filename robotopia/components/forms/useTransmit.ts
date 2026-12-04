'use client';

import { useEffect, useRef, useState } from 'react';
import type { Errors } from '@/lib/validation';

type Status = 'idle' | 'sending' | 'success' | 'error';

export function useTransmit(endpoint: string, validate: (input: Record<string, unknown>) => { ok: boolean; errors?: Errors }) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const focusFirst = (errs: Errors) => {
    const first = Object.keys(errs)[0];
    if (!first) return;
    const el = formRef.current?.elements.namedItem(first);
    if (el instanceof HTMLElement) el.focus();
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const input = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, unknown>;

    const check = validate(input);
    if (!check.ok && check.errors) {
      setErrors(check.errors);
      focusFirst(check.errors);
      return;
    }

    setErrors({});
    setStatus('sending');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...input, startedAt: startedAt.current })
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: Errors };
      if (res.ok && body.ok) {
        setStatus('success');
        formRef.current?.reset();
        return;
      }
      if (res.status === 400 && body.errors) {
        setErrors(body.errors);
        setStatus('idle');
        focusFirst(body.errors);
        return;
      }
      setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  const clearError = (name: string) =>
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });

  const reset = () => {
    startedAt.current = Date.now();
    setStatus('idle');
  };

  return { status, errors, onSubmit, formRef, clearError, reset };
}
