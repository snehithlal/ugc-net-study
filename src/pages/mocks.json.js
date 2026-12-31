import { bySlug } from '../lib/content.mjs';
import { mocks, mockQuestions } from '../lib/mocks.mjs';
// The ten mock exams: the order of the questions, and the questions that are not in bank.json.
const area = (t) => (bySlug[t].paper === 1 ? bySlug[t].title : `${bySlug[t].unitLabel}: ${bySlug[t].unitTitle}`);
export const GET = () => new Response(JSON.stringify({ sets: mocks.map((m) => ({ p1: m.p1.map((q) => q.id), p2: m.p2.map((q) => q.id) })), q: mockQuestions.map(({ id, topic, level, q, options, answer, hint, sol }) => ({ id, topic, name: bySlug[topic].title, area: area(topic), paper: bySlug[topic].paper, level, q, options, answer, hint, sol })) }));
