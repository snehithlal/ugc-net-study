// Loads everything in /content. Used by the pages and by scripts/check.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { inline, markdown } from './render.mjs';

// One folder per subject. Build another subject with SUBJECT=<folder> npm run build.
export const subject = process.env.SUBJECT || 'electronic-science';
export const root = path.join(process.cwd(), 'content', subject);
export const subjects = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content', 'subjects.json'), 'utf8'));
export const { generators } = await import(/* @vite-ignore */ pathToFileURL(path.join(root, 'generators', 'index.mjs')).href);
export const read = (...p) => fs.readFileSync(path.join(root, ...p), 'utf8');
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

export function hash(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619); return (h >>> 0).toString(36); }
export function rng(seed) {
  let a = parseInt(hash(seed), 36) >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function shuffled(list, seed) {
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
//   Q4 | topic-slug | M          (add " | old" when it is outside the syllabus of 2019)
//   question
//   1) option ... 4) option
//   = 3 explanation
function parsePaper(p) {
  if (!has('papers', p.id + '.txt')) return [];
  return read('papers', p.id + '.txt').trim().split(/\n\s*\n/).map((b) => {
    const m = b.match(/^Q(\d+) \| ([\w-]+) \| ([EMH])( \| old)?\n([\s\S]*?)\n1\) (.*)\n2\) (.*)\n3\) (.*)\n4\) (.*)\n= ([1-4]) ([\s\S]*)$/);
    if (!m) throw new Error(`Bad question in paper ${p.id}: ${b.slice(0, 90)}`);
    return { id: `${p.id}-q${m[1]}`, no: +m[1], paper: p.id, source: `${p.title}, Q${m[1]}`, topic: m[2], level: m[3], old: !!m[4], q: m[5], options: m.slice(6, 10), answer: +m[10] - 1, ...(steps[`${p.id}-q${m[1]}`] || { sol: m[11].trim() }) };
  });
}

export const html = (x) => ({ ...x, q: inline(x.q.replace(/\b([Aa]) (?=(8|11|18|80)\b)/g, '$1n ')), options: x.options.map(inline), hint: x.hint && inline(x.hint), sol: x.sol.split('\n').map((l) => l.trim()).filter(Boolean).map(inline) });
// "(A) ... (B) ... (C) ..." reads badly in one block: put each on its own line, and matching lists side by side
function labels(t, set) { const at = []; let from = 0; for (const c of set) { const m = new RegExp(`(^|\\s)\\(${c}\\)\\s`).exec(t.slice(from)); if (!m) break; at.push([from + m.index + m[1].length, m[0].length - m[1].length, c]); from += m.index + m[0].length - 1; } return at; }
const cut = (t, at) => at.map(([i, n, c], k) => [c, t.slice(i + n, at[k + 1]?.[0]).trim().replace(/[,;]$/, '')]);
const items = (l) => `<ul class="st">${l.map(([c, x]) => `<li><b>${c}</b><span>${x}</span></li>`).join('')}</ul>`;
export function statements(t) {
  for (const [set, low] of [['ABCDE', ['I', 'II', 'III', 'IV', 'V']], ['abcde', ['i', 'ii', 'iii', 'iv', 'v']]]) {
    const a = labels(t, set); if (a.length < 3) continue;
    const head = t.slice(0, a[0][0]).trim(), l = cut(t, a), end = l.at(-1), r = labels(end[1], low);
    if (r.length > 2) { const right = cut(end[1], r); end[1] = end[1].slice(0, r[0][0]).replace(/[\s,;:]*(with|and)?[\s:]*$/, ''); right.at(-1)[1] = right.at(-1)[1].replace(/\.$/, ''); return `${head}<div class="pair">${items(l)}${items(right)}</div>`; }
    const m = /^(.*?[^.])\.\s+([A-Z].*)$/s.exec(end[1]); let tail = ''; if (m) { end[1] = m[1]; tail = m[2]; } else end[1] = end[1].replace(/\.$/, '');
    return `${head}${items(l)}${tail}`;
  }
  return t;
}
export const pastQuestions = papers.flatMap(parsePaper).map(html).map((q) => ({ ...q, q: statements(q.q) }));
// How often a topic is asked: only papers since December 2020 (the syllabus of 2019), and only papers whose Paper 1 or Paper 2 we have
const recent = papers.map((p) => p.id).filter((id) => +id.slice(0, 4) >= 2020 && pastQuestions.some((q) => q.paper === id)), kindOf = Object.fromEntries(units.flatMap((u) => u.topics.map((t) => [t.slug, u.paper])));
export function asked(slug) {
  const of = recent.filter((id) => pastQuestions.some((q) => q.paper === id && kindOf[q.topic] === kindOf[slug])).length, l = pastQuestions.filter((q) => q.topic === slug && recent.includes(q.paper)), n = l.length, papers = new Set(l.map((q) => q.paper)).size;
  return { n, papers, of, level: n >= 12 ? 'high' : n >= 6 ? 'mid' : 'low', label: n >= 12 ? 'Asked very often' : n >= 6 ? 'Asked often' : n ? 'Asked sometimes' : 'Rarely asked' };
}
export const stepIds = Object.keys(steps);

// One screen for each heading, and one last screen for exam notes, mistakes and the recap
function split(lesson) {
  const html = lesson.html.replace(/<section class="note (?:exam|mistake|summary)">/, '<h2 id="recap">Recap</h2>$&');
  return html.split(/(?=<h2 id=")/).filter((x) => x.trim()).map((h) => ({ id: (h.match(/<h2 id="([^"]*)"/) || [])[1], name: (h.match(/<h2[^>]*>([\s\S]*?)<\/h2>/) || ['', ''])[1].replace(/<annotation[\s\S]*?<\/annotation>|<span class="katex-html"[\s\S]*$/g, '').replace(/<[^>]+>/g, '').trim(), html: h }));
}

// words.txt: the word list. The first use of a word in a lesson gets a dotted line; a tap shows the meaning.
export const words = (has('words.txt') ? read('words.txt') : '').split('\n').filter((l) => l.trim() && !l.startsWith('#')).map((l) => { const [w, m, slug, scope = ''] = l.split(' | ').map((x) => x.trim()); if (!m || !slug) throw new Error('Bad word: ' + l); const forms = w.split(',').map((x) => x.trim()); return { word: forms[0], forms, m, slug, scope: scope.split(' ').filter(Boolean) }; });
const attr = (x) => x.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const unitOf = Object.fromEntries(units.flatMap((u) => u.topics.map((t) => [t.slug, u.id])));
function mark(html, slug) {
  const unit = unitOf[slug], first = {}, fits = words.filter((w) => { const yes = w.scope.filter((x) => !x.startsWith('!')); return w.slug !== slug && (unitOf[w.slug] === 'p1') === (unit === 'p1') && !w.scope.includes('!' + slug) && (!yes.length || yes.includes(unit)); });
  if (!fits.length) return html;
  const by = new Map(fits.flatMap((w) => w.forms.map((f) => [f.toLowerCase(), [w, f]]))), re = new RegExp(`(?<![\\w-])(${[...by.keys()].sort((a, b) => b.length - a.length).map((x) => x.replace(/[-]/g, '\\-')).join('|')})(?![\\w-])`, 'gi'), open = [];
  const skip = (t) => /^<(a|h[1-6]|code|pre|svg|figure|summary|button|th|annotation)\b/.test(t) || /class="(katex|eqs)/.test(t);
  return html.replace(/<[^>]+>|[^<]+/g, (t) => {
    if (t[0] === '<') { if (t[1] === '/') open.pop(); else if (!/\/>$|^<(br|hr|img|input|wbr)\b|^<!/.test(t)) open.push(skip(t) || open.at(-1) === true); return t; }
    if (open.at(-1) === true) return t;
    return t.replace(re, (x) => { const [w, f] = by.get(x.toLowerCase()); if (first[w.word] || (/[A-Z]{2}/.test(f) && x !== f)) return x; first[w.word] = 1; return `<span class="wd" role="button" tabindex="0" data-m="${attr(w.m)}" data-w="${attr(w.word)}" data-l="${w.slug}">${x}</span>`; });
  });
}
// formulas.txt: "# unit", "@lesson", then "name | formula | note"
export const formulas = (has('formulas.txt') ? read('formulas.txt') : '').split(/^# /m).slice(1).map((b) => { const [id, ...l] = b.trim().split('\n'), groups = []; for (const x of l) { if (!x.trim()) continue; if (x.startsWith('@')) { if (!unitOf[x.slice(1).trim()]) throw new Error('Unknown lesson in formulas.txt: ' + x); groups.push({ slug: x.slice(1).trim(), rows: [] }); continue; } const [name, f, note] = x.split(' | '); if (!f) throw new Error('Bad formula line: ' + x); groups.at(-1).rows.push({ name: inline(name), f: inline(f.replace(/\\qquad|\\quad/g, '$ $')), note: note && inline(note) }); } return { unit: units.find((u) => u.id === id), groups }; });

export const topics = units.flatMap((u) => u.topics.map((t) => {
  const lesson = has('lessons', t.slug + '.md') ? markdown(read('lessons', t.slug + '.md')) : null;
  const own = has('questions', t.slug + '.txt') ? parseQuestions(read('questions', t.slug + '.txt'), t.slug) : [];
  const order = { E: 0, M: 1, H: 2 };
  const practice = [...own, ...generated(t.slug)].map(html).sort((a, b) => order[a.level] - order[b.level]);
  if (lesson) { lesson.html = mark(lesson.html, t.slug); lesson.parts = split(lesson); }
  const recap = lesson ? (lesson.html.match(/<section class="note summary"><h3>[\s\S]*?<\/h3>([\s\S]*?)<\/section>/) || [])[1] : `<ul>${t.notes.map((n) => `<li>${inline(n)}</li>`).join('')}</ul>`;
  const count = lesson ? lesson.html.replace(/<annotation[\s\S]*?<\/annotation>|<svg[\s\S]*?<\/svg>|<[^>]+>/g, ' ').split(/\s+/).length : 0;
  const first = lesson && lesson.html.match(/<section class="note (?:story|idea)">[\s\S]*?<p>([\s\S]*?)<\/p>/);
  const excerpt = first ? first[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : '';
  return { ...t, recap, minutes: Math.max(1, Math.round(count / 160)), excerpt, unit: u.id, unitNo: u.no, unitTitle: u.title, unitLabel: unitLabel(u), paper: u.paper, lesson, practice, links: links[t.slug] || [],
    notes: t.notes.map(inline), past: pastQuestions.filter((q) => q.topic === t.slug && !q.old) };
}));
export const bySlug = Object.fromEntries(topics.map((t) => [t.slug, t]));
export const ready = topics.filter((t) => t.lesson);
