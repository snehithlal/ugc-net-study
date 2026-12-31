// Builds the ten full mock exams. The mix of question kinds copies the last three real papers:
// Paper 2 has about 14 "arrange", 15 "match", 20 "which statements", 27 number and 24 direct questions, ten from each unit.
// The facts are written by hand in content/<subject>/mock. The same files always give the same exams, so scores can be compared.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { root, rng, shuffled, hash, html, statements, topics, units, bySlug, generators } from './content.mjs';
export const COUNT = 10;
const dir = path.join(root, 'mock'), on = fs.existsSync(dir), L = 'ABCDE', RN = ['I', 'II', 'III', 'IV'];
const mixed = (a, seed) => shuffled(a, seed).map((x) => x[0]);

// Fact files: "@topic", then "+ true", "- false :: correction", "= title | left ~ right | ...", "> title | first > second > ... :: note"
const facts = {};
if (on) for (const f of fs.readdirSync(dir).filter((x) => /^\d.*\.txt$/.test(x)).sort()) {
  let t; for (const l of fs.readFileSync(path.join(dir, f), 'utf8').split('\n')) {
    if (l.startsWith('@')) { if (!bySlug[l.slice(1).trim()]) throw new Error(`Unknown topic ${l} in ${f}`); t = facts[l.slice(1).trim()] ||= { yes: [], no: [], match: [], order: [] }; }
    else if (l.startsWith('+ ')) t.yes.push({ s: l.slice(2), ok: true, n: 0 });
    else if (l.startsWith('- ')) { const [s, why] = l.slice(2).split(' :: '); if (!why) throw new Error('No correction: ' + l); t.no.push({ s, why, ok: false, n: 0 }); }
    else if (l.startsWith('= ')) { const [title, ...p] = l.slice(2).split(' | '); const pairs = p.map((x) => x.split(' ~ ')); if (pairs.length < 4 || pairs.some((x) => x.length !== 2) || new Set(pairs.map((x) => x[1])).size !== pairs.length) throw new Error('Bad match: ' + l); t.match.push({ title, pairs, n: 0 }); }
    else if (l.startsWith('> ')) { const [main, note] = l.slice(2).split(' :: '), i = main.lastIndexOf(' | '); const it = main.slice(i + 3).split(' > '); if (it.length < 3 || !note) throw new Error('Bad order: ' + l); t.order.push({ title: main.slice(0, i), items: it, note, n: 0 }); }
    else if (l.trim()) throw new Error(`Bad line in ${f}: ${l}`);
  }
}
const made = []; // questions that exist only in the mocks
function add(topic, q, options, answer, sol, hint, kind, extra = {}) {
  const id = `mock-${hash(topic + q + options.join('|'))}`, old = made.find((x) => x.id === id); if (old) return old;
  const x = { ...html({ id, topic, level: 'M', q, options, answer, sol: sol.join('\n'), hint }), kind, ...extra }; x.q = statements(x.q); made.push(x); return x;
}
const list = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);
let exam = 0; // a sentence used in this exam goes to the end of the queue
const least = (a, seed) => mixed(a, seed).sort((x, y) => (x.e === exam) - (y.e === exam) || x.n - y.n), use = (x) => { x.n++; x.e = exam; };

function which(topic, seed) {
  const f = facts[topic], r = rng(seed), k = 4, right = r() < .5 ? 2 : 3;
  const pick = mixed([...least(f.yes, seed).slice(0, right), ...least(f.no, seed + 'n').slice(0, k - right)], seed + 'm'); pick.forEach(use);
  const good = pick.map((x, i) => (x.ok ? L[i] : '')).join(''), all = ['AB', 'AC', 'AD', 'BC', 'BD', 'CD', 'ABC', 'ABD', 'ACD', 'BCD'];
  const near = mixed(all.filter((x) => x !== good), seed + 'o').sort((a, b) => Math.abs(a.length - good.length) - Math.abs(b.length - good.length)).slice(0, 3);
  const opts = [good, ...near].sort((a, b) => a.length - b.length || (a < b ? -1 : 1));
  return add(topic, `Which statements are correct? ${pick.map((x, i) => `(${L[i]}) ${x.s}`).join(' ')}`, opts.map((o) => `${list([...o])} only`), opts.indexOf(good), [...pick.map((x, i) => (x.ok ? `(${L[i]}) is correct.` : `(${L[i]}) is wrong: ${x.why}.`)), `So ${list([...good])}.`], 'Judge each sentence alone. One sentence that you know for sure removes two options.', 'statements');
}
function odd(topic, seed) {
  const f = facts[topic], bad = least(f.no, seed)[0], good = least(f.yes, seed).slice(0, 3); [bad, ...good].forEach(use); const m = shuffled([bad, ...good], seed);
  return add(topic, `Which statement about "${bySlug[topic].title}" is NOT correct?`, m.map((x) => x[0].s), m.findIndex((x) => x[1] === 0), [`This sentence is wrong: ${bad.why}.`, 'The other three are correct. Read them once more, they are worth remembering.'], 'Look for the one wrong sentence. Three are true.', 'single');
}
function two(topic, seed) {
  const f = facts[topic], r = rng(seed), a = least(r() < .5 ? f.yes : f.no, seed)[0]; use(a); const b = least(r() < .5 ? f.yes : f.no, seed + '2').find((x) => x !== a); use(b);
  return add(topic, `Statement I: ${a.s}.<br>Statement II: ${b.s}.`, ['Both statements are correct', 'Both statements are wrong', 'I is correct, II is wrong', 'I is wrong, II is correct'], a.ok ? (b.ok ? 0 : 2) : b.ok ? 3 : 1, [a, b].map((x, i) => `Statement ${RN[i]} is ${x.ok ? 'correct' : `wrong: ${x.why}`}.`), 'Judge the two sentences one after the other.', 'two');
}
function match(topic, seed) {
  const m = least(facts[topic].match, seed)[0], v = m.n++; const pairs = mixed(m.pairs, `${m.title}${v}`).slice(0, 4), right = shuffled(pairs.map((p) => p[1]), seed), code = pairs.map((_, i) => right.findIndex((x) => x[1] === i));
  const text = (c) => c.map((x, i) => `${L[i]}-${RN[x]}`).join(', '), set = new Set([text(code)]), r = rng(seed + 'c');
  while (set.size < 4) { const c = [...code], i = Math.floor(r() * 4), j = Math.floor(r() * 4); if (i === j) continue; [c[i], c[j]] = [c[j], c[i]]; if (r() < .6) { const a = Math.floor(r() * 4), b = Math.floor(r() * 4); [c[a], c[b]] = [c[b], c[a]]; } set.add(text(c)); }
  const o = shuffled([...set], seed + 'o');
  return add(topic, `${m.title}: ${pairs.map((p, i) => `(${L[i]}) ${p[0]}`).join(' ')} with ${right.map((x, i) => `(${RN[i]}) ${x[0]}`).join(' ')}`, o.map((x) => x[0]), o.findIndex((x) => x[1] === 0), [...pairs.map((p, i) => `${L[i]}-${RN[code[i]]}: ${p[0]} goes with ${p[1]}.`)], 'Start with the pair that you know for sure. It often leaves only one or two options.', 'match');
}
function order(topic, seed) {
  const m = least(facts[topic].order, seed)[0], v = m.n++; const keep = mixed(m.items.map((x, i) => [x, i]), `${m.title}${v}`).slice(0, 4).sort((a, b) => a[1] - b[1]).map((x) => x[0]), shown = shuffled(keep, seed), n = keep.length;
  const right = keep.map((_, i) => L[shown.findIndex((x) => x[1] === i)]), set = new Set([right.join(', ')]), r = rng(seed + 'c');
  while (set.size < 4) { const c = [...right], i = Math.floor(r() * n), j = Math.floor(r() * n); if (i === j) continue; [c[i], c[j]] = [c[j], c[i]]; if (n > 3 && r() < .5) { const a = Math.floor(r() * n), b = Math.floor(r() * n); [c[a], c[b]] = [c[b], c[a]]; } set.add(c.join(', ')); }
  const o = shuffled([...set], seed + 'o'), whole = keep.length === m.items.length;
  return add(topic, `${m.title}: ${shown.map((x, i) => `(${L[i]}) ${x[0]}`).join(' ')}`, o.map((x) => x[0]), o.findIndex((x) => x[1] === 0), [`The right order: ${right.map((l, i) => `${l} (${keep[i]})`).join(', ')}.`, `${whole ? '' : `The full list is: ${m.items.join(', ')}. `}Remember: ${m.note}.`], 'Find the first or the last one. That usually removes two options.', 'order');
}

// Fresh values for the number problems
const extra = on ? (await import(/* @vite-ignore */ pathToFileURL(path.join(root, 'generators', 'mock.mjs')).href)).default : {};
const seen = new Set(topics.flatMap((t) => t.practice.map((q) => q.q)));
const gens = Object.fromEntries(topics.map((t) => [t.slug, [...(generators[t.slug] || []).map((g, i) => ({ g, k: `g${i}`, n: 0 })), ...(extra[t.slug] || []).map((g, i) => ({ g, k: `m${i}`, n: 0 }))]]));
function number(topic, seed) {
  const plain = (s) => s.replace(/<annotation[\s\S]*?<\/annotation>/g, '');
  for (const e of least(gens[topic], seed).sort((a, b) => a.n - b.n || (a.g.level === 'E') - (b.g.level === 'E'))) for (let i = 0; i < 60; i++) {
    const id = `${seed}-${e.k}-${i}`, r = rng(id), m = e.g.make((a) => a[Math.floor(r() * a.length)]); if (!m) continue;
    const wrong = [...new Set(m.wrong.map(String))].filter((w) => w !== String(m.ans)).slice(0, 3), x = html({ q: m.q, options: [String(m.ans), ...wrong], sol: m.sol });
    if (wrong.length < 3 || new Set(x.options).size < 4 || seen.has(x.q)) continue;
    seen.add(x.q); e.n++; const o = shuffled(x.options, id), q = { id: `mock-${hash(topic + plain(x.q))}`, topic, level: e.g.level, q: x.q, options: o.map((y) => y[0]), answer: o.findIndex((y) => y[1] === 0), sol: x.sol, hint: 'Write what is given, then choose the formula. Keep the units the same.', kind: 'number' };
    made.push(q); return q;
  }
  return null;
}
const used = new Set();
function bank(topic, seed) { // a direct question from the lesson practice, harder ones first
  const q = mixed(bySlug[topic].practice.filter((x) => !x.group && !used.has(x.id)), seed).sort((a, b) => (a.level === 'E') - (b.level === 'E'))[0]; if (!q) return null; used.add(q.id); return { ...q, kind: 'single' };
}
// One table with five questions
function table(n) {
  const r = rng(`table${n}`), pick = (a) => a[Math.floor(r() * a.length)], T = [['Books sold by four shops', 'Shop'], ['Students in four departments', 'Department'], ['Mobile phones made by four companies (thousands)', 'Company'], ['Rice grown in four districts (thousand tonnes)', 'District'], ['Visitors in four museums (thousands)', 'Museum']][n % 5], Y = [2021, 2022, 2023, 2024, 2025];
  let D; do { D = [0, 1, 2, 3].map(() => Y.map(() => 20 * (3 + Math.floor(r() * 18)))); } while (new Set(D.map((x) => x.reduce((a, b) => a + b))).size < 4 || D.some((d) => d[0] === d[4]));
  const N = ['P', 'Q', 'R', 'S'], sum = (a) => a.reduce((x, y) => x + y, 0), tot = D.map(sum), col = (j) => sum(D.map((d) => d[j]));
  const head = `<div class="scroll"><table><caption>${T[0]}</caption><thead><tr><th>${T[1]}</th>${Y.map((y) => `<th>${y}</th>`).join('')}</tr></thead><tbody>${D.map((d, i) => `<tr><th>${N[i]}</th>${d.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const out = [], one = (q, a, w, sol, k) => { const W = [...new Set(w.map(String))].filter((x) => x !== String(a)).slice(0, 3); if (W.length < 3) throw new Error('table options ' + n + q); const o = shuffled([String(a), ...W], `t${n}${k}`); out.push(add('data-interpretation', head + q, o.map((x) => x[0]), o.findIndex((x) => x[1] === 0), sol, 'Take only the numbers that you need from the table. Round them to compare quickly.', 'table')); };
  const i = pick([0, 1, 2, 3]), a = D[i][0], b = D[i][4], pc = Math.abs(b - a) / a * 100, w = b > a ? 'rise' : 'fall', p1 = (x) => `${x.toFixed(1)}%`;
  one(`What was the ${w} of ${T[1].toLowerCase()} ${N[i]} from 2021 to 2025, in per cent of 2021?`, p1(pc), [p1(Math.abs(b - a) / b * 100), p1(pc / 2), p1(pc + 12), p1(pc * 1.5)], [`2021: ${a}. 2025: ${b}. Difference: ${Math.abs(b - a)}.`, `Divide by the old value: ${Math.abs(b - a)}/${a} = ${p1(pc)}.`], 1);
  const best = tot.indexOf(Math.max(...tot)); one(`Which ${T[1].toLowerCase()} has the largest total for the five years?`, N[best], N, [`Totals: ${N.map((x, k) => `${x} ${tot[k]}`).join(', ')}.`, `The largest is ${N[best]}.`], 2);
  const j = pick([1, 2, 3]), g = (x, y) => (y ? g(y, x % y) : x), [x, y] = [D[0][j], D[1][j]], d = g(x, y), rt = (m, k) => { const e = g(m, k); return `${m / e} : ${k / e}`; };
  one(`What is the ratio of P to Q in ${Y[j]}?`, `${x / d} : ${y / d}`, [rt(y, x), rt(x + 20, y), rt(x, y + 20), rt(x + 40, y)], [`P: ${x}. Q: ${y}.`, `Divide both by ${d}: ${x / d} : ${y / d}.`], 3);
  const m = pick([0, 1, 2, 3, 4]), c = col(m), s = D[2][m] / c * 100; one(`What part of the total of ${Y[m]} belongs to R?`, p1(s), [p1(D[2][m] / (c - D[2][m]) * 100), p1(s + 6), p1(Math.abs(s - 5) + 1), p1(s * 1.4)], [`Total of ${Y[m]}: ${D.map((z) => z[m]).join(' + ')} = ${c}.`, `${D[2][m]}/${c} = ${p1(s)}.`], 4);
  const h = pick([0, 1, 3]), av = tot[h] / 5; one(`What is the yearly average of ${N[h]} over the five years?`, av, [av + 12, av - 8, tot[h] / 4, av + 20], [`Sum: ${D[h].join(' + ')} = ${tot[h]}.`, `${tot[h]} ÷ 5 = ${av}.`], 5);
  return out;
}
const passages = on ? fs.readFileSync(path.join(dir, 'passages.txt'), 'utf8').split(/^# /m).slice(1).map((b) => { const [top, ...qs] = b.split(/^\? /m); const [title, ...t] = top.trim().split('\n'); return { title, text: t.join(' '), qs: qs.map((x) => { const l = x.trim().split('\n'); return { q: l[0], o: [l[1].slice(2), ...l.slice(2, 5).map((y) => y.slice(2))], sol: l[5].slice(2) }; }) }; }) : [];
const passage = (n) => { const p = passages[n]; return p.qs.map((x, i) => { const o = shuffled(x.o, p.title + i); return add('comprehension', `<div class="passage"><b>Read the passage.</b> ${p.text}</div>${x.q}`, o.map((y) => y[0]), o.findIndex((y) => y[1] === 0), [x.sol], 'Go back to the passage and find the sentence. The answer must stand there, not only in your head.', 'passage'); }); };

const O = [1, 1, 2, 1, 2, 1, 2, 1, 2, 1], M = [2, 1, 1, 2, 1, 2, 1, 2, 1, 2], N = [2, 3, 3, 3, 3, 3, 2, 3, 2, 3];
const heavy = {}; // how often a topic was used, over all exams
function draw(slugs, make, count, seed, here, ok = () => true) {
  const out = []; for (let k = 0; out.length < count && k < 60; k++) {
    const t = mixed(slugs.filter(ok), `${seed}${k}`).sort((a, b) => (here[a] || 0) - (here[b] || 0) || (heavy[a] || 0) - (heavy[b] || 0))[0], q = make(t, `${seed}-${k}-${t}`);
    here[t] = (here[t] || 0) + (q ? 1 : .5); if (q && !out.includes(q)) { out.push(q); heavy[t] = (heavy[t] || 0) + 1; }
  } return out;
}
const slugsOf = (id) => topics.filter((t) => t.unit === id).map((t) => t.slug);
export const mocks = on ? Array.from({ length: COUNT }, (_, n) => { exam = n + 1;
  const s = `exam${n + 1}`, p2 = units.filter((u) => u.paper === 2 && u.no > 0), single = [], st = [], ma = [], or = [];
  p2.forEach((u, i) => { const all = slugsOf(u.id), k = (i + n * 3) % 10, here = {}, g = (x) => gens[x].length > 0;
    or.push(...draw(all, order, O[k], `${s}${u.id}o`, here)); ma.push(...draw(all, match, M[k], `${s}${u.id}m`, here)); st.push(...draw(all, which, 2, `${s}${u.id}s`, here));
    const num = draw(all, number, N[k], `${s}${u.id}n`, here, g), left = 10 - O[k] - M[k] - 2 - num.length;
    single.push(...num, ...draw(all, odd, 1, `${s}${u.id}x`, here), ...draw(all, bank, left - 1, `${s}${u.id}b`, here)); });
  const talk = (t, i) => { const h = {}; const f = [order(t, `${s}${t}o`), match(t, `${s}${t}m`), which(t, `${s}${t}s`), which(t, `${s}${t}s2`)]; f.push([bank, odd, two][(n + i) % 3](t, `${s}${t}b`) || odd(t, `${s}${t}x`)); return mixed(f, s + t); };
  const T = 'teaching-aptitude', num = (t, c) => draw([t], number, c, `${s}${t}`, {}), lg = 'logical-reasoning';
  const p1 = [...table(n), ...talk(T, 0), ...talk('research-aptitude', 1), ...talk('communication-skills', 2), ...num('maths-reasoning', 5), ...mixed([...num(lg, 2), which(lg, `${s}l`), n % 3 ? match(lg, `${s}lm`) : order(lg, `${s}lo`), bank(lg, `${s}lb`)], s + lg), ...talk('ict', 0), ...talk('environment', 1), ...talk('higher-education', 2), ...passage(n)];
  return { no: n + 1, p1, p2: [...mixed(single, s + 'z'), ...mixed(st, s + 'y'), ...mixed(ma, s + 'x'), ...mixed(or, s + 'w')] };
}) : [];
export const mockQuestions = made.filter((q) => mocks.some((m) => m.p1.includes(q) || m.p2.includes(q)));
