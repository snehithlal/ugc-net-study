// Checks all content before a build: broken maths, wrong question format,
// duplicate ids, missing topics, and at least 30 questions in every written lesson.
import { topics, ready, pastQuestions, bySlug, stepIds, official } from '../src/lib/content.mjs';
const bad = [], ids = new Set();
for (const t of topics) for (const q of [...t.practice, ...t.past]) {
  if (ids.has(q.id)) bad.push(`Duplicate id ${q.id}`); ids.add(q.id);
  if (q.options.length !== 4 || new Set(q.options).size !== 4) bad.push(`Options repeat in ${q.id}: ${q.options}`);
  if (!(q.answer >= 0 && q.answer < 4)) bad.push(`No answer in ${q.id}`);
  if (/NaN|undefined/.test(q.q + q.options + q.sol)) bad.push(`Bad number in ${q.id}: ${q.q}`);
}
for (const q of pastQuestions) if (!bySlug[q.topic]) bad.push(`Unknown topic ${q.topic} in ${q.id}`);
for (const i of stepIds) if (!pastQuestions.some((q) => q.id === i)) bad.push(`Solution for unknown question ${i}`);
const short = pastQuestions.filter((q) => !stepIds.includes(q.id)); if (short.length) console.log(`${short.length} past questions still have a short solution`);
for (const t of ready) if (t.practice.length < 30 && t.slug !== 'how-to-solve') bad.push(`${t.slug} has only ${t.practice.length} practice questions (30 needed)`);
for (const o of official) for (const l of o.lines) for (const s of l.slugs) if (!bySlug[s]) bad.push(`Syllabus line points to unknown topic ${s}`);
const covered = new Set(official.flatMap((o) => o.lines.flatMap((l) => l.slugs))); for (const t of topics) if (t.unit !== 'u0' && !covered.has(t.slug)) bad.push(`${t.slug} is not on the syllabus page`);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log(`Content OK: ${ready.length} full lessons of ${topics.length} topics, ${ready.reduce((n, t) => n + t.practice.length, 0)} practice and ${pastQuestions.length} past questions.`);
