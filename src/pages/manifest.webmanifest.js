import { url } from '../lib/url.mjs';
export const GET = () => new Response(JSON.stringify({ name: 'Electronic Science', short_name: 'E Science', start_url: url(), scope: url(), display: 'standalone', background_color: '#ffffff', theme_color: '#ffffff',
  icons: [{ src: url('icon-192.png'), sizes: '192x192', type: 'image/png' }, { src: url('icon-512.png'), sizes: '512x512', type: 'image/png' }] }));
