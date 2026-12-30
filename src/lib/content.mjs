// Loads everything in /content. Used by the pages and by scripts/check.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { inline, markdown } from './render.mjs';

// One folder per subject. Build another subject with SUBJECT=<folder> npm run build.
export const subject = process.env.SUBJECT || 'electronic-science';
const root = path.join(process.cwd(), 'content', subject);
export const subjects = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content', 'subjects.json'), 'utf8'));
const { generators } = await import(/* @vite-ignore */ pathToFileURL(path.join(root, 'generators', 'index.mjs')).href);
const read = (...p) => fs.readFileSync(path.join(root, ...p), 'utf8');
const has = (...p) => fs.existsSync(path.join(root, ...p));

// syllabus.txt: "# id | number | paper | title" starts a unit, "slug | title" a topic, "- text" a note.
export const units = read('syllabus.txt').split(/^# /m).slice(1).map((block) => {
  const [head, ...lines] = block.trim().split('\n');
  const [id, no, paper, title] = head.split(' | ');
  const topics = [];
  for (const l of lines) {
    if (l.startsWith('- ')) topics.at(-1).notes.push(l.slice(2));
    else if (l.trim()) { const [slug, t] = l.split(' | '); topics.push({ slug, title: t, notes: [] }); }
  }
  return { id, no: +no, paper: +paper, title, topics };
});
export const unitLabel = (u) => (u.paper === 1 ? 'Paper 1' : u.no ? `Unit ${u.no}` : 'Start here');
export const papers = JSON.parse(read('papers.json'));
// syllabus-official.txt: "# unit", then "official line | lesson, lesson"
export const official = read('syllabus-official.txt').split(/^# /m).slice(1).map((b) => { const [id, ...l] = b.trim().split('\n'); return { id, lines: l.map((x) => { const [text, s] = x.split(' | '); return { text, slugs: s.split(', ') }; }) }; });
const links = JSON.parse(read('links.json'));

function hash(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619); return (h >>> 0).toString(36); }
export function rng(seed) {
  let a = parseInt(hash(seed), 36) >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function shuffled(list, seed) {
  const r = rng(seed), o = list.map((x, i) => [x, i]);
  for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
  return o;
}

// Question file format:
//   ? E|M|H question      (easy, medium, hard)
//   + right option
//   - wrong option  (three of them)
//   ~ hint               (optional: the idea to use)
//   = solution           (one step on each line)
export function parseQuestions(txt, topic) {
  return txt.split(/^(?=\? )/m).filter((b) => b.startsWith('? ')).map((b) => {
    const m = b.match(/^\? ([EMH]) ([\s\S]*?)\n\+ (.*)\n- (.*)\n- (.*)\n- (.*)\n(?:~ (.*)\n)?= ([\s\S]*)$/);
    if (!m) throw new Error(`Bad question in ${topic}: ${b.slice(0, 90)}`);
    const id = `${topic}-${hash(m[2])}`;
    const mix = shuffled([m[3], m[4], m[5], m[6]], id);
    return { id, topic, level: m[1], q: m[2].trim(), options: mix.map((x) => x[0]), answer: mix.findIndex((x) => x[1] === 0), hint: m[7], sol: m[8].trim() };
  });
}

// Generators make number problems: same method, fresh values, answer computed by code.
function generated(topic) {
  const out = [];
  for (const [gi, g] of (generators[topic] || []).entries()) {
    const seen = new Set(); let tries = 0, n = 0;
    while (n < (g.count || 5) && tries++ < 400) {
      const id = `${topic}-g${gi}-${tries}`, r = rng(id);
      const pick = (a) => a[Math.floor(r() * a.length)];
      const made = g.make(pick);
      if (!made) continue;
      const wrong = [...new Set(made.wrong.map(String))].filter((w) => w !== String(made.ans)).slice(0, 3);
      if (wrong.length < 3 || seen.has(made.q)) continue;
      seen.add(made.q); n++;
      const mix = shuffled([String(made.ans), ...wrong], id);
      out.push({ id, topic, level: g.level, group: `${topic}-g${gi}`, q: made.q, options: mix.map((x) => x[0]), answer: mix.findIndex((x) => x[1] === 0), sol: made.sol });
    }
  }
  return out;
}

// solutions.txt: step-by-step working for past questions. "@id", then "~ idea", then one step on each line.
const steps = Object.fromEntries((has('solutions.txt') ? read('solutions.txt') : '').split(/^@/m).slice(1).map((b) => {
  const [id, ...l] = b.trim().split('\n'); return [id.trim(), { hint: l[0].startsWith('~ ') ? l.shift().slice(2) : undefined, sol: l.join('\n') }];
}));

// Paper file format: blocks separated by blank lines
//   Q4 | topic-slug | M
//   question
//   1) option ... 4) option
//   = 3 explanation
function parsePaper(p) {
  if (!has('papers', p.id + '.txt')) return [];
  return read('papers', p.id + '.txt').trim().split(/\n\s*\n/).map((b) => {
    const m = b.match(/^Q(\d+) \| ([\w-]+) \| ([EMH])\n([\s\S]*?)\n1\) (.*)\n2\) (.*)\n3\) (.*)\n4\) (.*)\n= ([1-4]) ([\s\S]*)$/);
    if (!m) throw new Error(`Bad question in paper ${p.id}: ${b.slice(0, 90)}`);
    return { id: `${p.id}-q${m[1]}`, no: +m[1], paper: p.id, source: `${p.title}, Q${m[1]}`, topic: m[2], level: m[3], q: m[4], options: m.slice(5, 9), answer: +m[9] - 1, ...(steps[`${p.id}-q${m[1]}`] || { sol: m[10].trim() }) };
  });
}

const html = (x) => ({ ...x, q: inline(x.q), options: x.options.map(inline), hint: x.hint && inline(x.hint), sol: x.sol.split('\n').map((l) => l.trim()).filter(Boolean).map(inline) });
export const pastQuestions = papers.flatMap(parsePaper).map(html);
export const stepIds = Object.keys(steps);

// One screen for each heading, and one last screen for exam notes, mistakes and the recap
function split(lesson) {
  const html = lesson.html.replace(/<section class="note (?:exam|mistake|summary)">/, '<h2 id="recap">Recap</h2>$&');
  return html.split(/(?=<h2 id=")/).filter((x) => x.trim()).map((h) => ({ id: (h.match(/<h2 id="([^"]*)"/) || [])[1], name: (h.match(/<h2[^>]*>([\s\S]*?)<\/h2>/) || ['', ''])[1].replace(/<annotation[\s\S]*?<\/annotation>|<span class="katex-html"[\s\S]*$/g, '').replace(/<[^>]+>/g, '').trim(), html: h }));
}

export const topics = units.flatMap((u) => u.topics.map((t) => {
  const lesson = has('lessons', t.slug + '.md') ? markdown(read('lessons', t.slug + '.md')) : null;
  const own = has('questions', t.slug + '.txt') ? parseQuestions(read('questions', t.slug + '.txt'), t.slug) : [];
  const order = { E: 0, M: 1, H: 2 };
  const practice = [...own, ...generated(t.slug)].map(html).sort((a, b) => order[a.level] - order[b.level]);
  if (lesson) lesson.parts = split(lesson);
  const recap = lesson ? (lesson.html.match(/<section class="note summary"><h3>[\s\S]*?<\/h3>([\s\S]*?)<\/section>/) || [])[1] : `<ul>${t.notes.map((n) => `<li>${inline(n)}</li>`).join('')}</ul>`;
  const words = lesson ? lesson.html.replace(/<annotation[\s\S]*?<\/annotation>|<svg[\s\S]*?<\/svg>|<[^>]+>/g, ' ').split(/\s+/).length : 0;
  const first = lesson && lesson.html.match(/<section class="note (?:story|idea)">[\s\S]*?<p>([\s\S]*?)<\/p>/);
  const excerpt = first ? first[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : '';
  return { ...t, recap, minutes: Math.max(1, Math.round(words / 160)), excerpt, unit: u.id, unitNo: u.no, unitTitle: u.title, unitLabel: unitLabel(u), paper: u.paper, lesson, practice, links: links[t.slug] || [],
    notes: t.notes.map(inline), past: pastQuestions.filter((q) => q.topic === t.slug) };
}));
export const bySlug = Object.fromEntries(topics.map((t) => [t.slug, t]));
export const ready = topics.filter((t) => t.lesson);
