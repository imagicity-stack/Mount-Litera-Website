'use client';

import { MapPin, Navigation } from 'lucide-react';
import { useState } from 'react';

/**
 * Google Maps costs about 1 MB. On slow 4G that is a lot, so the map only
 * loads when someone taps the button. Until then: a light placeholder.
 */
export default function MapEmbed({ embedUrl, linkUrl, venue }: { embedUrl: string; linkUrl: string; venue: string }) {
  const [show, setShow] = useState(false);

  if (show && embedUrl) {
    return (
      <div className="frame overflow-hidden p-1.5 [--cut:14px]">
        <iframe
          src={embedUrl}
          title={`Map: ${venue}`}
          className="block aspect-[4/3] w-full border-0 sm:aspect-[16/10]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="frame relative flex aspect-[4/3] flex-col items-center justify-center gap-4 overflow-hidden p-6 text-center [--cut:14px] sm:aspect-[16/10]">
      <div className="grid-lines absolute inset-0 -z-0 opacity-80" aria-hidden="true" />
      <span className="relative flex h-14 w-14 items-center justify-center bg-brand text-white">
        <MapPin className="h-7 w-7" aria-hidden="true" />
      </span>
      <p className="relative max-w-xs font-display text-lg font-extrabold italic text-ink">{venue}</p>
      <div className="relative flex flex-col gap-3 sm:flex-row">
        {embedUrl ? (
          <button type="button" onClick={() => setShow(true)} className="btn-primary">
            <span className="btn-inner">Load map</span>
          </button>
        ) : null}
        <a href={linkUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
          <span className="btn-inner">
            <Navigation className="h-4 w-4" aria-hidden="true" />
            Open in Google Maps
          </span>
        </a>
      </div>
    </div>
  );
}
