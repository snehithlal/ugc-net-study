// Lists words of the past papers that no lesson contains, to find facts still missing from the lessons.
// Use: node scripts/gaps.mjs 2026-06
import fs from 'node:fs';
import { pastQuestions, subject } from '../src/lib/content.mjs';
const dir = `content/${subject}/lessons/`, all = fs.readdirSync(dir).map((f) => fs.readFileSync(dir + f, 'utf8')).join(' ').toLowerCase();
const stem = (w) => w.replace(/(ing|ed|es|s|ly|ion|al)$/, '');
for (const q of pastQuestions.filter((x) => !process.argv[2] || x.paper === process.argv[2])) {
  const text = [q.q, ...q.options].join(' ').replace(/<annotation.*?<\/annotation>/g, ' ').replace(/<[^>]+>|&\w+;/g, ' ').toLowerCase();
  const miss = [...new Set(text.match(/[a-z][a-z-]{3,}/g) || [])].filter((w) => !/^[a-e]-[iv]+$/.test(w) && !all.includes(stem(w)));
  if (miss.length) console.log(`${q.id}  ${q.topic}: ${miss.join(', ')}`);
}
