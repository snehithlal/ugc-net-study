// The short theory of each topic (Hint button) and its exam shortcuts (below every solution).
import { topics } from '../data/index.ts';

export const GET = () =>
  Response.json(
    Object.fromEntries(topics.map((topic) => [topic.slug, [topic.title, topic.recap, topic.shortcuts]])),
  );
