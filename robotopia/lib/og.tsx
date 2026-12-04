import 'server-only';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { getPublicEvent } from '@/lib/event';

export const ogSize = { width: 1200, height: 630 };

/** Alt text / share text. While hidden: "ROBOTOPIA 1.0 | The AI Expo | January 2027 | Date: Classified" */
export function ogAlt() {
  const event = getPublicEvent();
  return event.revealed
    ? `ROBOTOPIA 1.0 | The AI Expo | ${event.shortLabel}`
    : `ROBOTOPIA 1.0 | The AI Expo | ${event.dateLabel} | Date: Classified`;
}

const root = process.cwd();
const font = (file: string) => readFile(join(root, 'node_modules/@fontsource/exo-2/files', file));
const png = async (file: string) => `data:image/png;base64,${(await readFile(join(root, 'assets/og', file))).toString('base64')}`;

/** Poster-style share card (light lavender, heavy italic wordmark, violet banner). */
export async function renderOg(kicker: string) {
  const event = getPublicEvent();
  const [black, bold, medium, tehs, ths] = await Promise.all([
    font('exo-2-latin-900-italic.woff'),
    font('exo-2-latin-700-italic.woff'),
    font('exo-2-latin-500-normal.woff'),
    png('tehs.png'),
    png('the-human-side.png')
  ]);
  const when = (event.revealed ? event.shortLabel : event.dateLabel).toUpperCase();

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          background: 'linear-gradient(160deg, #FFFFFF 0%, #F4F0FC 55%, #E9E0FA 100%)',
          fontFamily: 'Exo',
          position: 'relative',
          color: '#170E2C'
        }}
      >
        {/* corner slashes */}
        <div style={{ position: 'absolute', right: -30, top: 40, width: 150, height: 70, background: 'linear-gradient(100deg,#8B5CF6,#3B1A78)', transform: 'skewX(-38deg)', display: 'flex' }} />
        <div style={{ position: 'absolute', left: -30, bottom: 40, width: 120, height: 44, background: 'linear-gradient(100deg,#8B5CF6,#3B1A78)', transform: 'skewX(-38deg)', display: 'flex' }} />

        {/* presenters */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 44 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={tehs} width={204} height={64} alt="" />
          <div style={{ fontSize: 30, color: '#463B5E', fontWeight: 500, display: 'flex' }}>×</div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ths} width={106} height={64} alt="" />
          <div style={{ width: 2, height: 44, background: 'rgba(23,14,44,0.25)', display: 'flex' }} />
          <div style={{ fontSize: 18, fontWeight: 700, fontStyle: 'italic', letterSpacing: 9, display: 'flex' }}>PRESENT</div>
        </div>

        {/* wordmark */}
        <div style={{ display: 'flex', alignItems: 'baseline', marginTop: 26, fontWeight: 900, fontStyle: 'italic', fontSize: 150, lineHeight: 1, letterSpacing: -4 }}>
          <span style={{ color: '#170E2C' }}>ROBOTOPIA</span>
          <span style={{ color: '#6D28D9', marginLeft: 28 }}>1.0</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 26, marginTop: 14 }}>
          <div style={{ width: 150, height: 3, background: 'linear-gradient(90deg, transparent, #170E2C)', display: 'flex' }} />
          <div style={{ fontSize: 38, fontWeight: 700, fontStyle: 'italic', letterSpacing: 18, display: 'flex' }}>THE AI EXPO</div>
          <div style={{ width: 150, height: 3, background: 'linear-gradient(270deg, transparent, #170E2C)', display: 'flex' }} />
        </div>

        <div style={{ marginTop: 18, fontSize: 26, fontWeight: 500, color: '#463B5E', display: 'flex' }}>{kicker}</div>

        {/* banner */}
        <div
          style={{
            position: 'absolute',
            bottom: 46,
            display: 'flex',
            alignItems: 'center',
            gap: 22,
            padding: '16px 46px',
            background: 'linear-gradient(100deg, #3B1A78 0%, #6D28D9 60%, #7C3AED 100%)',
            transform: 'skewX(-14deg)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, transform: 'skewX(14deg)', color: '#FFFFFF', fontStyle: 'italic', fontWeight: 900, fontSize: 34, letterSpacing: 4 }}>
            <span>{when}</span>
            <span style={{ width: 2, height: 34, background: 'rgba(255,255,255,0.5)', display: 'flex' }} />
            <span style={{ fontWeight: 700, fontSize: 26, letterSpacing: 5 }}>{event.revealed ? 'SILWAR, HAZARIBAGH' : 'DATE: CLASSIFIED'}</span>
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Exo', data: black, weight: 900, style: 'italic' },
        { name: 'Exo', data: bold, weight: 700, style: 'italic' },
        { name: 'Exo', data: medium, weight: 500, style: 'normal' }
      ]
    }
  );
}
