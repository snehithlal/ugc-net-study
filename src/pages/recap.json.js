import { topics } from '../lib/content.mjs';
// The short theory of each topic, opened from the Hint button of any question.
export const GET = () => new Response(JSON.stringify(Object.fromEntries(topics.map((t) => [t.slug, [t.title, t.recap]]))));
