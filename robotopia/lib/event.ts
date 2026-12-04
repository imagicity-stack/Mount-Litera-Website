/**
 * The ONLY place that turns eventConfig into values the browser may see.
 * Client components receive a PublicEvent and never the config itself.
 */
import 'server-only';
import { eventConfig } from '@/content/site';

export type PublicEvent =
  | { revealed: false; dateLabel: string }
  | { revealed: true; dateLabel: string; isoDate: string; shortLabel: string };

const ISO_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:[+-]\d{2}:\d{2}|Z)$/;

function formatLong(iso: string) {
  // e.g. "Weekday, DD January 2027" (rendered in India time)
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kolkata'
  }).format(new Date(iso));
}

function formatShort(iso: string) {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kolkata'
  }).format(new Date(iso));
}

export function getPublicEvent(): PublicEvent {
  const revealed = eventConfig.dateRevealed as boolean;
  const eventDate = eventConfig.eventDate as string;

  if (!revealed) {
    return { revealed: false, dateLabel: eventConfig.publicDateLabel };
  }

  if (!ISO_PATTERN.test(eventDate) || Number.isNaN(Date.parse(eventDate))) {
    throw new Error(
      'content/site.ts: dateRevealed is true but eventDate is empty or not in the format YYYY-MM-DDTHH:MM:SS+05:30'
    );
  }

  return {
    revealed: true,
    isoDate: eventDate,
    dateLabel: formatLong(eventDate),
    shortLabel: formatShort(eventDate)
  };
}

/** Replaces {date} / {dateLabel} in content strings. */
export function fillDate(text: string, event: PublicEvent) {
  const label = event.revealed ? event.shortLabel : event.dateLabel;
  return text.replace(/\{date\}|\{dateLabel\}/g, label);
}
