import { ogAlt, ogSize, renderOg } from '@/lib/og';

export const alt = ogAlt();
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
  return renderOg('An experiment in artificial intelligence and authentic humanity.');
}
