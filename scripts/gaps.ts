// Lists words of the past papers that no lesson contains, to find facts still missing from the lessons.
// Use: npm run gaps -- 2026-06
import { list, read } from '../src/data/files.ts';
import { pastQuestions } from '../src/data/index.ts';

const lessons = list('lessons')
  .map((file) => read('lessons', file))
  .join(' ')
  .toLowerCase();
const stem = (word: string) => word.replace(/(ing|ed|es|s|ly|ion|al)$/, '');
const isMatchCode = (word: string) => /^[a-e]-[iv]+$/.test(word); // "a-iii"

const paper = process.argv[2];
for (const question of pastQuestions.filter((item) => !paper || item.paper === paper)) {
  const text = [question.q, ...question.options]
    .join(' ')
    .replace(/<annotation.*?<\/annotation>/g, ' ')
    .replace(/<[^>]+>|&\w+;/g, ' ')
    .toLowerCase();
  const words = new Set(text.match(/[a-z][a-z-]{3,}/g) ?? []);
  const missing = [...words].filter((word) => !isMatchCode(word) && !lessons.includes(stem(word)));
  if (missing.length) console.log(`${question.id}  ${question.topic}: ${missing.join(', ')}`);
}
