// The short theory of each topic, opened from the Hint button of any question.
import { topics } from '../data/index.ts';

export const GET = () =>
  Response.json(Object.fromEntries(topics.map((topic) => [topic.slug, [topic.title, topic.recap]])));
