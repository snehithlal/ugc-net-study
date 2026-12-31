// Name and icons when she puts the site on her home screen.
import { url } from '../lib/url.ts';

const icon = (size: number) => ({
  src: url(`icon-${size}.png`),
  sizes: `${size}x${size}`,
  type: 'image/png',
});

export const GET = () =>
  Response.json({
    name: 'Electronic Science',
    short_name: 'E Science',
    start_url: url(),
    scope: url(),
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    icons: [icon(192), icon(512)],
  });
