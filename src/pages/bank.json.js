import { topics } from '../lib/content.mjs';
// Every question, for quizzes and revision. Loaded only on the pages that need it.
export const GET = () => new Response(JSON.stringify(topics.flatMap((t) => [...t.practice, ...t.past].map(({ id, topic, level, group, q, options, answer, hint, sol, source }) => ({ id, topic, name: t.title, paper: t.paper, full: !!t.lesson, level, group, q, options, answer, hint, sol, source })))));
