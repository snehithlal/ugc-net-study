import { topics } from '../lib/content.mjs';
// Every question of the lessons and past papers, for quizzes and revision. Loaded only on the pages that need it.
export const GET = () => new Response(JSON.stringify(topics.flatMap((t) => [...t.practice, ...t.past].map(({ id, topic, level, group, q, options, answer, hint, sol, source, paper }) => ({ id, topic, name: t.title, unit: t.unit, area: t.paper === 1 ? t.title : `${t.unitLabel}: ${t.unitTitle}`, paper: t.paper, past: paper ? 1 : 0, full: !!t.lesson, level, group, q, options, answer, hint, sol, source })))));
