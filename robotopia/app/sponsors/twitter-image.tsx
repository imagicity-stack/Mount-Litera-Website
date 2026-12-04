import { ogAlt, ogSize, renderOg } from '@/lib/og';

export const alt = ogAlt();
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
  return renderOg('Sponsor the future. Put your brand in front of Hazaribagh.');
}
