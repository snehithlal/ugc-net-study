// Everything the browser does. All progress lives in localStorage under one key.
import { questionCard } from '../lib/question.mjs';

const KEY = 'esg:v1', DAY = 864e5;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const base = document.body.dataset.base, page = document.body.dataset.page;
const blank = () => ({ q: {}, saved: {}, done: {}, read: {}, notes: {}, qn: {}, flags: {}, tests: [], mock: {}, days: {} });
let S = blank();
try { S = { ...blank(), ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* storage blocked: the site still works, only without memory */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast('This browser is not letting the site save progress.'); } };
const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
let tid; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tid); tid = setTimeout(() => t.classList.remove('on'), 2600); }
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let mockP; const mockData = () => (mockP ||= fetch(base + 'mocks.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }));
// All questions; those of the mock exams are added only when one of them is asked for
const pool = async (ids) => { const b = await bank(); return ids.some((i) => i.startsWith('mock-')) ? [...b, ...(await mockData()).q] : b; };
let bankP; const bank = () => (bankP ||= fetch(base + 'bank.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }));

/* Theme and text size */
const root = document.documentElement;
const THEMES = { day: ['Day', '#ffffff'], paper: ['Paper', '#fff8e8'], night: ['Night', '#0d1630'] };
const paint = () => { const t = THEMES[root.dataset.theme] || THEMES.day; $('#theme').setAttribute('aria-label', `Reading colours: ${t[0]}. Tap to change`); $('meta[name=theme-color]').content = t[1]; };
$('#theme').onclick = () => { const o = Object.keys(THEMES); S.theme = root.dataset.theme = o[(o.indexOf(root.dataset.theme) + 1) % 3]; save(); paint(); toast(`${THEMES[S.theme][0]} colours`); };
$('#size').onclick = () => { const o = ['m', 'l', 'xl', 's']; S.size = root.dataset.size = o[(o.indexOf(root.dataset.size) + 1) % 4]; save(); toast({ s: 'Small text', m: 'Normal text', l: 'Large text', xl: 'Extra large text' }[S.size]); };
paint();

/* Question cards: try, reveal, save, report */
function reveal(card, open) {
  const sol = $('.sol', card), eye = $('.eye', card); sol.hidden = !open;
  $$('.opts button', card).forEach((b, i) => b.classList.toggle('right', open && i === +card.dataset.a));
  const r = $('.read', card); r.href = `${base}learn/${card.dataset.topicOf}/`; r.hidden = $('.topic')?.dataset.slug === card.dataset.topicOf;
  if (open) names().then((n) => { if (n[card.dataset.topicOf]) r.textContent = `Read the lesson: ${n[card.dataset.topicOf][0]}`; }, () => {});
  if (eye) { eye.setAttribute('aria-expanded', open); $('span', eye).textContent = open ? 'Hide solution' : 'Show solution'; }
}
let recapP; const names = () => (recapP ||= fetch(base + 'recap.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }));
async function theory(card, open) {
  const box = $('.theory', card), out = $('.recap', card); box.hidden = !open; $('.hint', card).setAttribute('aria-expanded', open); $('.hint span', card).textContent = open ? 'Hide hint' : 'Hint';
  if (!open || out.innerHTML) return;
  try { const [t, h] = (await names())[card.dataset.topicOf]; const own = $('.idea', card); out.innerHTML = `<details ${own ? '' : 'open'}><summary>Short theory: ${esc(t)}</summary>${h}</details>`; } catch { recapP = null; out.innerHTML = '<p class="empty">The theory did not load. Check your connection, then tap Hint again.</p>'; }
}
function mark(card, choice, final) {
  $$('.opts button', card).forEach((b, i) => { if (i === choice && choice !== +card.dataset.a) b.classList.add('wrong'); b.setAttribute('aria-pressed', i === choice); });
  const ok = choice === +card.dataset.a, v = $('.verdict', card); v.textContent = ok ? 'Correct.' : final ? `You chose option ${choice + 1}.` : 'Not this one. Open the hint, then try again.'; v.className = 'verdict ' + (ok ? 'ok' : 'no');
}
function record(id, choice, ok) { const p = S.q[id] || { n: 0 }; S.q[id] = { c: choice, ok, n: p.n + 1, t: Date.now() }; const d = today(); S.days[d] = (S.days[d] || 0) + 1; save(); }
// Her own words under a question. They are collected on the notes page.
function writer(card, focus) { const box = $('.mine', card), id = card.dataset.q; if ($('textarea', box)) return; box.innerHTML = '<label>My note<textarea rows="2" placeholder="In your own words"></textarea></label>'; const t = $('textarea', box); t.value = S.qn[id]?.t || ''; t.oninput = () => { if (t.value.trim()) S.qn[id] = { t: t.value, s: card.dataset.topicOf }; else delete S.qn[id]; save(); }; if (focus) t.focus(); }
function dress(card) { if (S.qn[card.dataset.q]) writer(card); const st = S.q[card.dataset.q]; $('.save', card).setAttribute('aria-pressed', !!S.saved[card.dataset.q]); card.classList.toggle('did', !!st); card.dataset.state = st ? (st.ok ? 'ok' : 'wrong') : 'new'; }
document.addEventListener('click', (e) => {
  const card = e.target.closest('.q'); if (!card || card.closest('#quiz .exam')) return;
  if (e.target.closest('.write')) return writer(card, true);
  const id = card.dataset.q, opt = e.target.closest('.opts button');
  if (opt && $('.sol', card).hidden) { const c = +opt.dataset.i, ok = c === +card.dataset.a; if (!card.dataset.tried) { card.dataset.tried = 1; record(id, c, ok); dress(card); } mark(card, c); if (ok) reveal(card, true); card.dispatchEvent(new CustomEvent('tried', { bubbles: true })); }
  else if (e.target.closest('.hint')) theory(card, $('.theory', card).hidden);
  else if (e.target.closest('.eye')) { const open = $('.sol', card).hidden; if (!open) { $('.verdict', card).textContent = ''; delete card.dataset.tried; $$('.opts button', card).forEach((b) => { b.classList.remove('wrong'); b.removeAttribute('aria-pressed'); }); } reveal(card, open); }
  else if (e.target.closest('.save')) { if (S.saved[id]) delete S.saved[id]; else S.saved[id] = Date.now(); save(); dress(card); toast(S.saved[id] ? 'Saved. Find it under Revise.' : 'Removed from saved.'); }
  else if (e.target.closest('.flag')) { S.flags[id] = $('.ask', card).textContent.trim().slice(0, 120); save(); toast('Noted. The list is on the My progress page.'); }
});
$$('.q').forEach(dress);

/* Shared numbers */
const left = Object.values(S.q).filter((x) => !x.ok).length;
$$('meter[data-topics]').forEach((m) => { const n = m.dataset.topics.split(' ').filter((s) => S.done[s]).length; m.value = n; const b = $('.n', m.parentElement); if (b) b.textContent = `${n} of ${m.max}`; m.setAttribute('aria-label', `${n} of ${m.max} finished`); });
$$('[data-topic]').forEach((a) => { if (S.done[a.dataset.topic]) { a.classList.add('finished'); a.insertAdjacentHTML('beforeend', '<span class="sr"> (finished)</span>'); } });
if ($('.topics')) { const l = S.last && !S.done[S.last.slug] ? S.last.slug : null; const h = l ? $(`.topics [data-topic="${l}"]`) : $('.topics [data-topic]:not(.finished)'); h?.classList.add('here'); }
if ($('#stats')) { const a = Object.values(S.q), ok = a.filter((x) => x.ok).length; if (a.length) { $('#stats').hidden = false; $('#stats').innerHTML = `<p><b>${a.length}</b> questions tried</p><p><b>${Math.round(ok / a.length * 100)}%</b> correct</p><p><b>${Object.keys(S.done).length}</b> ${Object.keys(S.done).length === 1 ? "lesson" : "lessons"} finished</p>`; } }

/* Home: three things to do today */
const GAP = [2, 7, 21, 45], dueList = () => Object.entries(S.done).filter(([, d]) => d.t + GAP[Math.min(d.r, 3)] * DAY <= Date.now()).map(([s]) => s);
$$('[data-subject]').forEach((a) => { a.addEventListener('click', () => { S.subject = a.dataset.subject; save(); }); });
if (page === 'home') {
  const path = JSON.parse($('#path').textContent), todo = path.filter((t) => !S.done[t.s]), began = S.last || Object.keys(S.done).length || Object.keys(S.q).length;
  if (!S.subject && !began) { $('#choose').hidden = false; $('#today').hidden = true; document.body.classList.add('choosing'); }
  const cur = S.last && !S.done[S.last.slug] && path.find((t) => t.s === S.last.slug), t = cur || todo[0], go = $('#go'), n = S.days[today()] || 0;
  if (t) { go.href = `${base}learn/${t.s}/${cur && S.last.sec ? '#' + S.last.sec : ''}`; $('small', go).textContent = `Lesson ${path.indexOf(t) + 1} of ${path.length}. ${t.l}`; $('h2', go).textContent = t.t; $('p', go).textContent = cur && S.last.secName ? `You stopped at "${S.last.secName}".` : `${t.m} minutes to read, then ${plural(t.n, 'question')}`; $('.cta', go).textContent = cur ? 'Continue the lesson' : 'Start the lesson'; }
  else { $('small', go).textContent = 'All lessons'; $('h2', go).textContent = 'You finished every lesson'; $('p', go).textContent = 'Take a full mock exam now.'; go.href = base + 'mock/'; $('.cta', go).textContent = 'Open the mock exams'; }
  $('#hello').textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
  const d = dueList().length, r = $('#torevise'), f = $('#tofive');
  if (d || left) { $('small', r).textContent = [d && `${plural(d, 'lesson')} to look at again`, left && `${plural(left, 'question')} to try again`].filter(Boolean).join(', '); r.classList.add('wait'); } else r.classList.add('none');
  const five = S.tests.some((x) => x.name === 'Five mixed questions' && today(new Date(x.t)) === today()); if (five) { f.classList.add('finished'); $('small', f).textContent = 'Done for today. You can take another five.'; }
  $('#sofar').textContent = `You have finished ${Object.keys(S.done).length} of ${path.length} lessons.${n ? ` Today you answered ${plural(n, 'question')}.` : ''}`;
}

/* Topic list */
if ($('#filter')) $('#filter').oninput = (e) => { const w = e.target.value.toLowerCase().trim().split(/\s+/); let any = 0; const on = e.target.value.trim(); $$('.unit').forEach((u) => { u.open = !!on || u.classList.contains('cur'); let n = 0; $$('li', u).forEach((l) => { l.hidden = !w.every((x) => l.dataset.find.includes(x)); if (!l.hidden) n++; }); u.hidden = !n; any += n; }); $('#nofind').hidden = !!any; };

if (page === 'learn' && $('.topics')) { const cur = (location.hash && document.getElementById(location.hash.slice(1))) || $('.here')?.closest('.unit') || $('.unit'); cur.open = true; cur.classList.add('cur'); if (cur.id !== 'u0') cur.scrollIntoView(); addEventListener('hashchange', () => { const u = document.getElementById(location.hash.slice(1)); if (u) { u.open = true; u.scrollIntoView(); } }); }

/* Topic page: tabs, and a lesson shown one part at a time */
const topic = $('.topic');
if (topic) {
  document.body.classList.add('playing');
  const { slug, title } = topic.dataset, panels = $$('[data-panel]'), tabs = $$('.tabs a'), parts = $$('div.part'), order = panels.map((p) => p.id).filter((i) => i !== 'more-info');
  const label = { past: 'Go to past questions', practice: 'Go to practice', finish: 'Finish this lesson' };
  let tab = 'lesson', at = 0;
  const seg = document.createElement('div'); seg.className = 'seg'; seg.innerHTML = parts.map((p, i) => `<button type="button" data-i="${i}" aria-label="Part ${i + 1}: ${esc(p.dataset.name)}"><span>${esc(p.dataset.name)}</span></button>`).join('');
  const bar = document.createElement('div'); bar.className = 'bar'; bar.innerHTML = '<div><button class="btn quiet" type="button" id="prev">Back</button><button class="btn" type="button" id="fwd"></button></div>';
  const wide = matchMedia('(min-width: 70rem)'), side = document.createElement('aside'), notes = document.createElement('aside'); side.className = 'outline'; notes.className = 'beside';
  const place = () => { const w = wide.matches; if (w) { side.append(seg); notes.append($('#mynotes')); topic.append(side, notes); } else { side.remove(); notes.remove(); $('#lesson').prepend(seg); $('#more-info').prepend(note.closest('#mynotes')); } };
  const note = $('#note'); if (parts.length) { place(); wide.onchange = () => { place(); show(tab, at, true); }; const all = document.createElement('button'); all.type = 'button'; all.className = 'link mode2'; const name = () => { all.textContent = S.whole ? 'Show one part at a time' : 'Show the whole lesson on one page'; }; name(); all.onclick = () => { S.whole = !S.whole; save(); name(); show('lesson', at); }; $('#lesson').append(all); }
  topic.append(bar);
  function show(name, i = 0, quiet) {
    tab = name; at = Math.max(0, Math.min(i, parts.length - 1));
    panels.forEach((p) => { p.hidden = p.id !== tab; }); tabs.forEach((a) => (a.dataset.tab === tab ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    parts.forEach((p, j) => { p.hidden = !S.whole && j !== at; p.classList.toggle('in', j === at && !quiet); });
    seg.hidden = !!S.whole && !wide.matches; seg.classList.toggle('off', tab !== 'lesson'); $$('button', seg).forEach((b, j) => { b.className = j < at ? 'was' : ''; if (j === at) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    const k = order.indexOf(tab), inside = tab === 'lesson' && !S.whole && at < parts.length - 1; $('#fwd').textContent = inside ? 'Continue' : label[order[k + 1]] || 'Go to the lesson'; $('#prev').disabled = k <= 0 && (at === 0 || S.whole) && tab !== 'more-info'; bar.hidden = tab === 'finish';
    if (tab === 'lesson') { const p = parts[at]; S.last = { slug, title, sec: at ? p.dataset.id : '', secName: at ? p.dataset.name : '', t: Date.now() }; if (at === parts.length - 1) S.read[slug] ||= Date.now(); }
    else S.last = { slug, title, sec: tab, secName: { past: 'Past questions', practice: 'Practice', finish: 'Finish', 'more-info': 'Notes' }[tab], t: Date.now() };
    save(); steps(); if (!quiet) { const y = $('.tabs').getBoundingClientRect().top + scrollY - 70; scrollTo(0, tab === 'lesson' && !at ? 0 : y); }
  }
  $('#fwd').onclick = () => { const k = order.indexOf(tab); if (tab === 'lesson' && !S.whole && at < parts.length - 1) show('lesson', at + 1); else show(order[k + 1] || 'lesson'); };
  $('#prev').onclick = () => { const k = order.indexOf(tab); if (tab === 'lesson') show('lesson', at - 1); else show(order[k - 1] || 'lesson', parts.length - 1); };
  seg.onclick = (e) => { const b = e.target.closest('button'); if (b) show('lesson', +b.dataset.i); };
  tabs.forEach((a) => { a.onclick = (e) => { e.preventDefault(); show(a.dataset.tab, a.dataset.tab === 'lesson' ? at : 0); }; });
  // On a computer: arrow keys turn the parts, and selected text can go to the notes
  addEventListener('keydown', (e) => { if (e.target.closest('input,textarea,select') || e.metaKey || e.ctrlKey || e.altKey) return; if (e.key === 'ArrowRight') $('#fwd').click(); else if (e.key === 'ArrowLeft' && !$('#prev').disabled) $('#prev').click(); });
  const pick = document.createElement('button'); pick.type = 'button'; pick.className = 'pick'; pick.textContent = 'Add to my notes'; pick.hidden = true; document.body.append(pick);
  const chosen = () => { const x = getSelection(), n = x.rangeCount && x.getRangeAt(0).commonAncestorContainer; const el = n && (n.nodeType === 1 ? n : n.parentElement); if (!el?.closest('.prose, .sol, .theory')) return ''; const f = x.getRangeAt(0).cloneContents(); f.querySelectorAll('.katex-html').forEach((k) => k.remove()); f.querySelectorAll('.katex-mathml').forEach((k) => { k.textContent = k.querySelector('annotation')?.textContent || k.textContent; }); return f.textContent.replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim(); };
  document.addEventListener('mouseup', (e) => { if (!wide.matches || e.target === pick) return; setTimeout(() => { const t = chosen(); pick.hidden = t.length < 3; if (!pick.hidden) { const r = getSelection().getRangeAt(0).getBoundingClientRect(); pick.style.left = `${r.left + r.width / 2 + scrollX}px`; pick.style.top = `${r.top + scrollY - 46}px`; } }, 0); });
  pick.onmousedown = (e) => e.preventDefault();
  pick.onclick = () => { const t = chosen(); if (t) { note.value = (note.value ? note.value.trimEnd() + '\n' : '') + '- ' + t + '\n'; note.oninput(); note.scrollTop = note.scrollHeight; } pick.hidden = true; getSelection().removeAllRanges(); };
  function goHash() { const id = decodeURIComponent(location.hash.slice(1)); if (!id) return false; if (panels.some((p) => p.id === id)) { show(id); return true; } const i = parts.findIndex((p) => p.dataset.id === id); if (i >= 0) { show('lesson', i); if (S.whole) document.getElementById(id).scrollIntoView(); return true; } const el = document.getElementById(id), p = el?.closest('[data-panel]'); if (p) { show(p.id); el.hidden = false; el.scrollIntoView(); return true; } return false; }
  addEventListener('hashchange', goHash);
  const done = $('#done'), showDone = () => { const y = !!S.done[slug]; done.classList.toggle('quiet', y); done.textContent = y ? 'Undo' : 'I have finished this lesson'; $('#finishhead').textContent = y ? 'Lesson finished' : 'Ready to finish this lesson?'; $('#finishtext').textContent = y ? 'It comes back for a short revision in 2 days.' : 'Mark it finished when the recap makes sense and most practice questions feel easy. It comes back for a short revision in 2 days.'; if ($('#nextstep')) $('#nextstep').hidden = !y; steps(); };
  function steps() { const put = (k, ok, txt) => { const l = $(`[data-tab=${k}]`); if (!l) return; l.classList.toggle('ok', !!ok); if (txt) $('small', l).textContent = txt; };
    put('lesson', S.read[slug] || S.done[slug], S.read[slug] ? 'Read' : ''); for (const [k, sel] of [['past', '#past .q'], ['practice', '#pset .q']]) { const c = $$(sel), n = c.filter((x) => x.dataset.state !== 'new').length; put(k, c.length && n >= c.length, `${n} of ${c.length}`); } }
  done.onclick = () => { if (S.done[slug]) delete S.done[slug]; else S.done[slug] = { t: Date.now(), r: 0 }; save(); showDone(); }; showDone();
  topic.addEventListener('tried', steps);
  note.value = S.notes[slug] || ''; note.oninput = () => { if (note.value) S.notes[slug] = note.value; else delete S.notes[slug]; save(); };
  const was = S.last?.slug === slug ? S.last : null;
  if (!goHash()) { const i = was?.sec ? parts.findIndex((p) => p.dataset.id === was.sec) : -1; if (i > 0) show('lesson', i, true); else show(was?.sec && panels.some((p) => p.id === was.sec) && was.sec !== 'finish' ? was.sec : 'lesson', 0, true); }
  const cards = $$('#pset .q');
  if (cards.length) {
    let show = 'all', limit = 10;
    const fits = (c) => show === 'all' || (show === 'wrong' || show === 'new' ? c.dataset.state === show : c.dataset.level === show);
    const draw = () => { const m = cards.filter(fits); cards.forEach((c) => { c.hidden = true; }); m.slice(0, limit).forEach((c) => { c.hidden = false; }); $('#more').hidden = m.length <= limit; $('#more').textContent = `Show ${Math.min(10, m.length - limit)} more`; $('#nomatch').hidden = !!m.length; score(); };
    const score = () => { const t = cards.filter((c) => c.dataset.state !== 'new'), ok = t.filter((c) => c.dataset.state === 'ok'); $('#score').textContent = t.length ? `${t.length} of ${cards.length} tried, ${ok.length} correct.` : `${cards.length} questions. Tap an option to try. The hint has the theory and the solution shows each step.`; };
    const lastDid = cards.findLastIndex((c) => c.dataset.state !== 'new'); limit = Math.max(10, Math.ceil((lastDid + 2) / 10) * 10);
    $$('.chips button', $('#practice')).forEach((b) => { b.onclick = () => { show = b.dataset.show; limit = 10; $$('.chips button', $('#practice')).forEach((x) => x.setAttribute('aria-pressed', x === b)); draw(); }; });
    $('#more').onclick = () => { const first = cards.filter(fits)[limit]; limit += 10; draw(); first?.scrollIntoView({ block: 'start' }); };
    topic.addEventListener('tried', score);
    const want = decodeURIComponent(location.hash.slice(1)), i = cards.findIndex((c) => c.id === want); if (i >= limit) limit = Math.ceil((i + 1) / 10) * 10;
    draw(); if (i >= 0) { cards[i].hidden = false; cards[i].scrollIntoView(); }
  }
}

/* Quizzes */
if (page === 'practice' && $('#quiz')) {
  const box = $('#quiz'), setup = $('#setup');
  const mix = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Prefer unseen questions, then wrong ones; use at most 2 number-variants of one kind while others remain
  function choose(list, n) { const rank = (q) => { const s = S.q[q.id]; return s ? (s.ok ? 2 : 1) : 0; }; const used = {}, pick = [], rest = []; for (const q of mix([...list]).sort((a, b) => rank(a) - rank(b))) { const g = q.group; if (g && (used[g] || 0) >= 2) rest.push(q); else { if (g) used[g] = (used[g] || 0) + 1; pick.push(q); } } return mix([...pick, ...rest].slice(0, n)); }
  const fail = () => { box.hidden = false; setup.hidden = true; box.innerHTML = '<p class="empty">The questions did not load. Check your connection, then reload this page.</p>'; };
  async function start(name, filter, n, exam, minutes, pickList, more = {}) {
    let b; try { b = await bank(); } catch { return fail(); }
    const qs = pickList ? pickList(b) : choose(b.filter(filter), n); minutes ||= Math.round(qs.length * 1.2); if (!qs.length) return toast('No questions for this choice yet.');
    // Never throw away an exam that is half done without asking
    if (S.test?.exam && Object.keys(S.test.picks).length && !(await new Promise((yes) => { setup.hidden = true; box.hidden = false; box.innerHTML = `<h1 tabindex="-1">You have an unfinished test</h1><p class="lede">${esc(S.test.name)}: ${Object.keys(S.test.picks).length} of ${S.test.ids.length} answered. If you start a new one, these answers are lost.</p><p class="row"><button class="btn" type="button">Continue it</button><button class="btn quiet" type="button">Start "${esc(name)}"</button></p>`; const [keep, fresh] = $$('.btn', box); keep.onclick = () => yes(false); fresh.onclick = () => yes(true); $('h1', box).focus(); }))) return run();
    S.test = { name, ids: qs.map((q) => q.id || q), picks: {}, marks: {}, at: 0, exam, end: exam ? Date.now() + minutes * 6e4 : 0, began: Date.now(), ...more }; save(); run();
  }
  const PART = { full: ['', 180], 1: [', Paper 1', 60], 2: [', Paper 2', 120] };
  async function startMock(no, part) { let m; try { m = (await mockData()).sets[no - 1]; } catch { return fail(); } if (!m || !PART[part]) return; const ids = part === 'full' ? [...m.p1, ...m.p2] : m[`p${part}`]; await start(`Mock exam ${no}${PART[part][0]}`, null, 0, true, PART[part][1], () => ids, { mock: no, part }); }
  const clockText = (s) => `${s >= 3600 ? `${Math.floor(s / 3600)}:` : ''}${String(Math.floor(s / 60) % 60).padStart(s >= 3600 ? 2 : 1, '0')}:${String(s % 60).padStart(2, '0')}`;

  // Marks, weak areas, then every answer with its explanation
  function report(T, qs, spent) {
    document.body.classList.remove('testing'); setup.hidden = true; box.hidden = false;
    const res = qs.map((q, i) => ({ q, i, c: T.picks[q.id] })), right = (r) => r.c === r.q.answer, ok = res.filter(right).length, open = res.filter((r) => r.c == null).length, big = qs.length >= 50;
    const per = {}; res.forEach((r) => { const k = big ? r.q.area : r.q.topic, p = (per[k] ||= { n: big ? r.q.area : r.q.name, a: 0, o: 0, s: r.q.topic, w: {} }); p.o++; if (right(r)) p.a++; else p.w[r.q.topic] = r.q.name; });
    const num = (x) => +(/^Unit (\d+)/.exec(x.n)?.[1] || 0), rows = Object.values(per).sort((x, y) => num(x) - num(y)), pc = ok / qs.length, P = [1, 2].map((p) => res.filter((r) => r.q.paper === p)), both = P[0].length && P[1].length && qs.length === 150, marks = ok * 2;
    const need = both ? [['JRF', 178], ['Assistant Professor', 158], ['PhD only', 142]] : [];
    const weak = Object.values(per).filter((x) => x.a / x.o < .6).sort((x, y) => x.a / x.o - y.a / y.o).slice(0, 3);
    box.innerHTML = `<h1 tabindex="-1">${T.exam ? `${marks} of ${qs.length * 2} marks` : `${ok} of ${qs.length} correct`}</h1><p class="lede">${esc(T.name)}. ${pc >= .8 ? 'Strong result.' : pc >= .55 ? 'Good base. The wrong ones below show what to read next.' : 'These topics need another read. Start with the explanations below.'}</p>
      <div class="stats"><p><b>${ok}</b> correct</p><p><b>${qs.length - ok - open}</b> wrong</p>${open ? `<p><b>${open}</b> not answered</p>` : ''}${both ? P.map((l, i) => `<p><b>${l.filter(right).length * 2}</b> of ${l.length * 2} in Paper ${i + 1}</p>`).join('') : ''}${T.exam && spent ? `<p><b>${Math.max(1, Math.round(spent / 6e4))}</b> min used</p>` : ''}</div>
      ${need.length ? `<ul class="need">${need.map(([n, m]) => `<li class="${marks >= m ? 'met' : ''}"><b>${n}: ${m}</b><span>${marks >= m ? 'You are above it' : `${m - marks} marks more`}</span></li>`).join('')}</ul><p class="fine">Cut-off of June 2026, unreserved category. It changes every time.</p>` : ''}
      <h2>${big ? 'Marks by unit' : 'By topic'}</h2><ul class="bars">${rows.map((x) => `<li>${big && Object.keys(x.w).length ? `<details><summary>${esc(x.n)}</summary><p>Read again: ${Object.entries(x.w).map(([s, n]) => `<a href="${base}learn/${s}/">${esc(n)}</a>`).join(', ')}</p></details>` : `<a href="${base}learn/${x.s}/">${esc(x.n)}</a>`}<meter min="0" max="${x.o}" value="${x.a}"></meter><b class="n">${x.a} of ${x.o}</b></li>`).join('')}</ul>
      ${big && weak.length ? `<p>Your weakest ${weak.length === 1 ? 'area is' : 'areas are'} ${weak.map((x) => `<b>${esc(x.n)}</b>`).join(', ')}. Open them above to see which lessons to read.</p>` : ''}
      <h2 id="answers">Answers and explanations</h2><p class="fine">Under each explanation you can write a note in your own words. All of them are in <a href="${base}notes/">My notes</a>.</p><div class="chips"></div><div id="sols"></div>
      <p class="row"><a class="btn" href="${base}${T.mock ? 'mock/' : 'practice/'}">${T.mock ? 'All mock exams' : 'Take another test'}</a><a class="btn quiet" href="${base}revise/">Go to revision</a></p>`;
    const kinds = [['Wrong', (r) => r.c != null && !right(r)], ['Not answered', (r) => r.c == null], ['Correct', right], ['All', () => true]].map(([n, f]) => [n, res.filter(f)]).filter(([, l]) => l.length);
    let cap = 10; const out = $('#sols');
    const list = (k) => { const l = kinds[k][1]; out.innerHTML = l.slice(0, cap).map((r) => questionCard(r.q, r.i + 1)).join('') + (l.length > cap ? `<button class="btn quiet" type="button" id="moresols">Show ${Math.min(10, l.length - cap)} more</button>` : '');
      $$('.q', out).forEach((c, i) => { const r = l[i]; dress(c); if (r.c != null) mark(c, r.c, true); else $('.verdict', c).textContent = 'You did not answer this one.'; reveal(c, true); }); const m = $('#moresols'); if (m) m.onclick = () => { const y = scrollY; cap += 10; list(k); scrollTo(0, y); };
      $$('.chips button', box).forEach((b, i) => b.setAttribute('aria-pressed', i === k)); };
    $('.chips', box).innerHTML = kinds.map(([n, l]) => `<button type="button">${n} (${l.length})</button>`).join(''); $$('.chips button', box).forEach((b, i) => { b.onclick = () => { cap = 10; list(i); }; }); list(0); scrollTo(0, 0); $('h1', box).focus();
  }

  async function run() {
    const T = S.test; let b; try { b = await pool(T.ids); } catch { return fail(); }
    const by = Object.fromEntries(b.map((q) => [q.id, q])), qs = T.ids.map((i) => by[i]).filter(Boolean); T.marks ||= {};
    setup.hidden = true; box.hidden = false; let clock; document.body.classList.toggle('testing', !!T.exam);
    const finish = () => { clearInterval(clock); $('#toast').classList.remove('on'); const spent = Math.min(Date.now(), T.end || Infinity) - T.began, ok = qs.filter((q) => T.picks[q.id] === q.answer).length;
      if (T.exam) qs.forEach((q) => { const c = T.picks[q.id]; if (c != null) record(q.id, c, c === q.answer); });
      S.tests = [{ name: T.name, ok, of: qs.length, t: Date.now() }, ...S.tests].slice(0, 20);
      if (T.mock) (S.mock[T.mock] ||= {})[T.part] = { ok, of: qs.length, t: Date.now(), m: spent, p: qs.map((q) => T.picks[q.id] ?? '-').join('') };
      delete S.test; save(); report(T, qs, spent); };
    const sections = T.exam && new Set(qs.map((q) => q.paper)).size > 1 ? [1, 2] : [0], state = (x) => `${T.picks[x.id] != null ? 'has' : ''} ${T.marks[x.id] ? 'again' : ''}`;
    const map = (i) => { const n = Object.keys(T.picks).length, l = Object.keys(T.marks).length; return `<details class="pal" ${innerWidth >= 700 ? 'open' : ''}><summary>Question map</summary><p class="fine"><span class="key has"></span>${n} answered <span class="key"></span>${qs.length - n} open <span class="key again"></span>${l} to look at again</p>${sections.map((p) => `${p ? `<h3>Paper ${p}</h3>` : ''}<div>${qs.map((x, j) => (p && x.paper !== p ? '' : `<button type="button" data-j="${j}" class="${state(x)}" ${j === i ? 'aria-current="true"' : ''} aria-label="Question ${j + 1}${T.picks[x.id] != null ? ', answered' : ''}${T.marks[x.id] ? ', look again' : ''}">${j + 1}</button>`)).join('')}</div>`).join('')}</details>`; };
    const draw = () => { const i = T.at, q = qs[i], pick = T.picks[q.id];
      box.innerHTML = `<div class="${T.exam ? 'exam' : 'learnmode'}"><div class="qbar"><b>${esc(T.name)}</b><span id="clock" role="timer" ${T.exam ? '' : 'hidden'}></span><button class="link" id="quit" type="button">${T.exam ? 'Submit' : 'Finish'}</button></div><progress max="${qs.length}" value="${Object.keys(T.picks).length}" aria-label="Answered"></progress><div class="sheet"><div class="now">${sections.length > 1 ? `<p class="paperno">Paper ${q.paper}: ${q.paper === 1 ? 'teaching and research aptitude' : 'Electronic Science'}</p>` : ''}${questionCard(q, `${i + 1} of ${qs.length}`, { eye: !T.exam })}<div class="step"><button class="btn quiet" id="back" type="button" ${i ? '' : 'disabled'}>Back</button>${T.exam ? `<button class="btn quiet" id="later" type="button" aria-pressed="${!!T.marks[q.id]}">Look again later</button>` : ''}<button class="btn" id="next" type="button">${i === qs.length - 1 ? (T.exam ? 'Submit' : 'See result') : 'Next'}</button></div></div>${T.exam ? map(i) : ''}</div></div>`;
      const card = $('.q', box); dress(card); if (pick != null) { if (T.exam) $$('.opts button', card)[pick].setAttribute('aria-pressed', 'true'); else { card.dataset.tried = 1; mark(card, pick, pick !== q.answer); reveal(card, true); } }
      const go = (j) => { T.at = j; save(); draw(); scrollTo(0, 0); }, wire = () => $$('.pal button', box).forEach((p) => { p.onclick = () => go(+p.dataset.j); });
      const remap = () => { const o = $('.pal', box), was = o.open; o.outerHTML = map(i); $('.pal', box).open = was; wire(); };
      if (T.exam) { $$('.opts button', card).forEach((o) => { o.onclick = () => { const c = +o.dataset.i; if (T.picks[q.id] === c) delete T.picks[q.id]; else T.picks[q.id] = c; save(); $$('.opts button', card).forEach((x) => x.setAttribute('aria-pressed', +x.dataset.i === T.picks[q.id])); $('progress', box).value = Object.keys(T.picks).length; remap(); }; }); $('.save', card).onclick = () => { if (S.saved[q.id]) delete S.saved[q.id]; else S.saved[q.id] = Date.now(); save(); dress(card); };
        $('#later').onclick = (e) => { if (T.marks[q.id]) delete T.marks[q.id]; else T.marks[q.id] = 1; save(); e.target.setAttribute('aria-pressed', !!T.marks[q.id]); remap(); }; wire(); }
      else card.addEventListener('tried', () => { T.picks[q.id] = S.q[q.id].c; save(); $('progress', box).value = Object.keys(T.picks).length; });
      $('#back').onclick = () => go(i - 1); $('#next').onclick = () => (i === qs.length - 1 ? ask() : go(i + 1)); $('#quit').onclick = ask; tick(); };
    let sure = 0; const ask = () => { const left = qs.length - Object.keys(T.picks).length; if (T.exam && Date.now() - sure > 4000) { sure = Date.now(); return toast(left ? `${plural(left, 'question')} not answered. Tap again to submit.` : 'Tap again to submit.'); } finish(); };
    const tick = () => { if (!T.exam) return; const s = Math.max(0, Math.round((T.end - Date.now()) / 1000)); const c = $('#clock'); if (c) { c.textContent = `${clockText(s)} left`; c.classList.toggle('no', s < 600); } if (!s) { toast('Time is up.'); finish(); } };
    if (T.exam) clock = setInterval(tick, 1000); draw();
  }
  const daily = () => start('Five mixed questions', (q) => q.full, 5, false); $('[data-mode=daily]').onclick = daily;
  // Make your own quiz: say how many questions fit before she starts
  const form = $('#custom'), wants = () => { const f = Object.fromEntries(new FormData(form)); return { f, fit: (q) => (f.topic.length === 1 ? q.paper === +f.topic && q.unit !== 'u0' : q.topic === f.topic || q.unit === f.topic) && (f.level === 'any' || q.level === f.level) && (f.from === 'all' || !!q.past === (f.from === 'past')) && (f.state === 'any' || (S.q[q.id] && !S.q[q.id].ok)) }; };
  const count = async () => { try { const { f, fit } = wants(), n = (await bank()).filter(fit).length; $('#fits').textContent = n ? `${plural(n, 'question')} fit${n === 1 ? 's' : ''}.${n < +f.count ? ` The quiz will have ${n}.` : ''}` : f.state === 'wrong' ? 'You have no wrong answers here. Choose "New ones first".' : 'Nothing fits. Try another level.'; $('.btn', form).disabled = !n; } catch { bankP = null; } };
  form.onchange = count; if (!S.test) count();
  form.onsubmit = (e) => { e.preventDefault(); const { f, fit } = wants(), exam = f.show === 'end'; start(form.topic.selectedOptions[0].textContent, fit, +f.count, exam, 0); };
  if (S.tests.length) { $('#history').hidden = false; $('.past-tests').innerHTML = S.tests.slice(0, 8).map((t) => `<li><span>${esc(t.name)}</span><b>${t.ok} of ${t.of}</b><small>${new Date(t.t).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</small></li>`).join(''); }
  if (S.test) { if (S.test.exam && S.test.end < Date.now()) run(); else { const b = document.createElement('p'); b.className = 'resume'; b.innerHTML = `<button type="button">Continue: ${esc(S.test.name)}, question ${S.test.at + 1}${S.test.exam ? `, ${Math.max(1, Math.round((S.test.end - Date.now()) / 6e4))} minutes left` : ''}</button>`; b.onclick = run; $('.modes').before(b); } }
  else if (location.hash === '#daily') daily();
  const go = () => { const m = /^#(mock|see)=(\d+)&part=(full|1|2)$/.exec(location.hash); if (!m) return; history.replaceState(null, '', location.pathname); const no = +m[2], part = m[3];
    if (m[1] === 'see') { const r = S.mock[no]?.[part]; if (r) Promise.all([mockData(), bank()]).then(([d, b]) => { const by = Object.fromEntries([...b, ...d.q].map((q) => [q.id, q])), x = d.sets[no - 1], qs = (part === 'full' ? [...x.p1, ...x.p2] : x[`p${part}`]).map((i) => by[i]), picks = {}; qs.forEach((q, i) => { if (r.p[i] !== '-') picks[q.id] = +r.p[i]; }); report({ name: `Mock exam ${no}${PART[part][0]}`, picks, exam: true, mock: no }, qs, r.m); }, fail); return; }
    if (S.test && S.test.mock === no && S.test.part === part) return run();
    startMock(no, part); }; go();
  const pid = /^#paper=([\w-]+)$/.exec(location.hash)?.[1];
  if (pid && !(S.test && S.test.paper === pid)) { const name = JSON.parse($('#papernames').textContent)[pid]; if (name) start(name, null, 0, true, 0, (b) => b.filter((q) => q.id.startsWith(`${pid}-q`)).sort((x, y) => x.id.split('-q')[1] - y.id.split('-q')[1])).then(() => { if (S.test) { S.test.paper = pid; save(); } }); history.replaceState(null, '', location.pathname); }
}

/* Revision */
if (page === 'revise') {
  const names = JSON.parse($('#titles').textContent);
  const due = () => { const l = Object.entries(S.done).map(([s, d]) => ({ s, left: Math.ceil((d.t + GAP[Math.min(d.r, 3)] * DAY - Date.now()) / DAY) })).sort((a, b) => a.left - b.left), now = l.filter((x) => x.left <= 0), later = l.filter((x) => x.left > 0);
    $('#due').innerHTML = now.length ? now.map((x) => `<li><a href="#sheet-${x.s}">${esc(names[x.s] || x.s)}</a><button class="btn quiet" type="button" data-s="${x.s}">Revised</button></li>`).join('') : `<li class="empty">${l.length ? 'Nothing for today.' : 'Nothing yet. Finish a lesson and it will appear here.'}</li>`;
    $('#laterbox').hidden = !later.length; $('#later').innerHTML = later.map((x) => `<li><a href="${base}learn/${x.s}/">${esc(names[x.s] || x.s)}</a><small>In ${plural(x.left, 'day')}</small></li>`).join('');
    $$('#due button').forEach((b) => { b.onclick = () => { const d = S.done[b.dataset.s]; d.r++; d.t = Date.now(); save(); toast(`Good. See it again in ${GAP[Math.min(d.r, 3)]} days.`); due(); }; }); };
  due();
  const openSheet = () => { const d = location.hash.startsWith('#sheet-') && document.getElementById(location.hash.slice(1)); if (d) { d.closest('.group').open = true; d.open = true; d.scrollIntoView(); } }; addEventListener('hashchange', openSheet); openSheet();
  let set = 'wrong', cap = 5;
  const again = async () => { const ids = set === 'wrong' ? Object.keys(S.q).filter((i) => !S.q[i].ok) : Object.keys(S.saved); const out = $('#again');
    if (!ids.length) { out.innerHTML = `<p class="empty">${set === 'wrong' ? 'No wrong answers waiting. They will collect here as you practise.' : 'No saved questions. Tap the ribbon on any question to save it.'}</p>`; return; }
    try { const want = new Set(ids), qs = (await pool(ids)).filter((q) => want.has(q.id)); out.innerHTML = `<p class="fine">${plural(qs.length, 'question')}. ${set === 'wrong' ? 'Answer one correctly and it leaves this list next time.' : ''}</p>` + qs.slice(0, cap).map((q, i) => questionCard(q, i + 1)).join('') + (qs.length > cap ? '<button class="btn quiet" type="button" id="moreagain">Show 5 more</button>' : ''); $$('.q', out).forEach(dress); if ($('#moreagain')) $('#moreagain').onclick = () => { cap += 5; again(); }; } catch { out.innerHTML = '<p class="empty">The questions did not load. Check your connection, then reload this page.</p>'; } };
  $$('[data-set]').forEach((b) => { b.onclick = () => { set = b.dataset.set; cap = 5; $$('[data-set]').forEach((x) => x.setAttribute('aria-pressed', x === b)); again(); }; }); again();
}

/* Mock exams: marks so far */
if (page === 'practice' && $('.mocks')) {
  const best = []; $$('[data-mock]').forEach((l) => { const no = l.dataset.mock, m = S.mock[no] || {}, name = { full: 'Full exam', 1: 'Paper 1', 2: 'Paper 2' }, had = Object.entries(m); if (S.test?.mock === +no) { $('.state', l).textContent = 'You are in the middle of this one'; l.classList.add('open'); const a = $(`a[href$="part=${S.test.part}"]`, l); a.firstChild.textContent = 'Continue'; }
    if (!had.length) return; l.classList.add('taken'); if (m.full) best.push(m.full.ok * 2); if (S.test?.mock !== +no) $('.state', l).textContent = had.map(([k, r]) => `${name[k]}: ${r.ok * 2} of ${r.of * 2} marks`).join('. '); const s = $('.see', l); s.hidden = false; s.innerHTML = had.map(([k]) => `<a href="${base}practice/#see=${no}&part=${k}">Answers of ${k === 'full' ? 'the full exam' : name[k]}</a>`).join(''); });
  if (best.length) { $('#mocksum').hidden = false; $('#mocksum').textContent = `${plural(best.length, 'full exam')} taken. Best: ${Math.max(...best)} of 300 marks.`; }
}

/* All notes */
if (page === 'notes') {
  const el = $('#titles'), l = JSON.parse(el.textContent).filter(([s]) => S.notes[s]?.trim());
  const names = Object.fromEntries(JSON.parse(el.textContent).map(([a, t]) => [a, t])), own = Object.entries(S.qn);
  if (own.length) { $('#nonotes').hidden = true; $('#notetools').hidden = false; pool(own.map(([i]) => i)).then((b) => { const by = Object.fromEntries(b.map((q) => [q.id, q])); $('#qnotes').hidden = false; $('#qnotelist').innerHTML = own.filter(([i]) => by[i]).map(([i, n]) => `<li><details><summary>${esc(n.t.trim())}</summary><div class="ask">${by[i].q}</div><p class="ans"><b>Answer:</b> ${by[i].options[by[i].answer]}</p></details><a href="${base}learn/${n.s}/">${esc(names[n.s] || '')}</a></li>`).join(''); }, () => {}); }
  if (l.length) { $('#nonotes').hidden = true; $('#notetools').hidden = false; $('#notelist').innerHTML = l.map(([s, t, u]) => `<section class="mynote"><h2><small>${esc(u)}</small>${esc(t)}</h2><p>${esc(S.notes[s].trim())}</p><a href="${el.dataset.learn}${s}/">Open the lesson</a></section>`).join(''); }
}

/* Search */
if (page === 'search') {
  const inp = $('#q'), out = $('#results'), hits = $('#hits'); let idx;
  const go = async () => { const w = inp.value.toLowerCase().trim().split(/\s+/).filter(Boolean); history.replaceState(null, '', w.length ? '?q=' + encodeURIComponent(inp.value) : location.pathname);
    if (!w.length) { out.innerHTML = ''; hits.textContent = ''; return; }
    try { idx ||= await fetch(base + 'search.json').then((r) => r.json()); } catch { hits.textContent = 'Search did not load. Check your connection, then try again.'; return; }
    const r = idx.map((e) => { const t = e.t.toLowerCase(), s = e.s.toLowerCase(), x = e.x.toLowerCase(); let n = 0; for (const k of w) { const p = (t.includes(k) ? (e.top ? 12 : 3) : 0) + (s.includes(k) ? 6 : 0) + (x.includes(k) ? 1 : 0); if (!p) return null; n += p; } return { e, n }; }).filter(Boolean).sort((a, b) => b.n - a.n);
    hits.textContent = r.length ? plural(r.length, 'result') + (r.length > 40 ? ', best 40 shown' : '') : 'Nothing found. Try a shorter or simpler word.';
    out.innerHTML = r.slice(0, 40).map(({ e }) => { const i = Math.max(0, e.x.toLowerCase().indexOf(w[0]) - 50); return `<li><a href="${base}${e.u}"><b>${esc(e.t)}</b><small>${esc(e.s)}</small><span>${i ? '… ' : ''}${esc(e.x.slice(i, i + 140))}</span></a></li>`; }).join(''); };
  let w; inp.oninput = () => { clearTimeout(w); w = setTimeout(go, 120); }; inp.value = new URLSearchParams(location.search).get('q') || ''; go(); inp.focus();
}

/* Tap a word with a dotted line: its meaning opens near it, or at the bottom on a phone */
if ($('.wd')) {
  const box = document.createElement('div'); box.id = 'wordbox'; box.hidden = true; box.setAttribute('role', 'status'); document.body.append(box); let from;
  const close = () => { box.hidden = true; from?.classList.remove('on'); from = null; };
  const open = (w) => { if (from === w) return close(); close(); from = w; w.classList.add('on'); const d = w.dataset; box.innerHTML = `<button type="button" aria-label="Close">×</button><b>${esc(d.w[0].toUpperCase() + d.w.slice(1))}</b><p>${esc(d.m)}</p><a href="${base}learn/${d.l}/">Read the lesson about it</a>`; box.hidden = false; box.classList.toggle('sheetbox', innerWidth < 640);
    if (innerWidth >= 640) { const r = w.getClientRects()[0], x = Math.min(Math.max(12, r.left - 12), document.documentElement.clientWidth - box.offsetWidth - 12), up = r.bottom + box.offsetHeight + 90 > innerHeight; box.style.left = `${x + scrollX}px`; box.style.top = `${(up ? r.top - box.offsetHeight - 8 : r.bottom + 8) + scrollY}px`; } else box.style.cssText = ''; };
  document.addEventListener('click', (e) => { const w = e.target.closest?.('.wd'); if (w) { if (getSelection().toString().length < 2) open(w); } else if (!e.target.closest?.('#wordbox') || e.target.closest('#wordbox button')) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); const w = e.target.closest?.('.wd'); if (w && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(w); } });
}
if ($('#wfilter')) { const f = $('#wfilter'), rows = $$('.words > div'); f.oninput = () => { const q = f.value.toLowerCase().trim(); let n = 0; rows.forEach((r) => { r.hidden = !r.dataset.find.includes(q); n += !r.hidden; }); $('#nofind').hidden = !!n; }; }
if ($('#cover')) { const c = $('#cover'), sheet = $('.fsheet'); c.onclick = () => { const on = sheet.classList.toggle('covered'); c.setAttribute('aria-pressed', on); c.textContent = on ? 'Show all formulas' : 'Hide the formulas and test me'; $$('.fx.seen').forEach((x) => x.classList.remove('seen')); }; sheet.addEventListener('click', (e) => { if (sheet.classList.contains('covered')) e.target.closest('dd')?.querySelector('.fx').classList.toggle('seen'); }); }

/* Plan */
if (page === 'plan') {
  const i = $('#start'), f = (d) => d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  const draw = () => { const pace = S.pace || 'steady', s = new Date(i.value + 'T00:00'); $$('[data-pace]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.pace === pace)); $$('[data-plan]').forEach((o) => { o.hidden = o.dataset.plan !== pace; }); if (isNaN(s)) return; const rows = $$(`[data-plan=${pace}] [data-week]`); let end;
    rows.forEach((l) => { const a = new Date(s); a.setDate(a.getDate() + l.dataset.week * 7); const b = new Date(a); b.setDate(b.getDate() + 6); end = b; const n = Date.now(); $('small', l).textContent = `${a.toLocaleDateString(undefined, { day: 'numeric', month: 'short' })} to ${b.toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}`; l.classList.toggle('now', n >= +a && n < +b + DAY); }); $('#ends').textContent = `This plan ends on ${f(end)}.`; };
  $$('[data-pace]').forEach((b) => { b.onclick = () => { S.pace = b.dataset.pace; save(); draw(); }; });
  if (!S.start) { const d = new Date(); d.setDate(d.getDate() + ((8 - d.getDay()) % 7)); S.start = today(d); save(); } i.value = S.start; i.onchange = () => { if (i.value) { S.start = i.value; save(); draw(); } }; draw();
}

/* Progress and backup */
if (page === 'progress') {
  $('#export').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = `electronic-science-progress-${today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  $('#import').onchange = async (e) => { try { const d = JSON.parse(await e.target.files[0].text()); if (!d || typeof d.q !== 'object' || typeof d.done !== 'object') throw 0; S = { ...blank(), ...d }; save(); location.reload(); } catch { toast('That is not a backup file from this site.'); } e.target.value = ''; };
  const f = Object.entries(S.flags); if (f.length) { $('#flags').hidden = false; $('#flags textarea').value = f.map(([i, t]) => `${i}: ${t}`).join('\n'); $('#copyflags').onclick = async () => { try { await navigator.clipboard.writeText($('#flags textarea').value); toast('Copied.'); } catch { $('#flags textarea').select(); toast('Press copy on your keyboard.'); } }; }
  let sure = 0; $('#reset').onclick = () => { if (Date.now() - sure > 4000) { sure = Date.now(); toast('Tap again to erase everything.'); return; } S = { ...blank(), theme: S.theme, size: S.size }; save(); location.reload(); };
}

/* Works offline after the first visit */
if (import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register(base + 'sw.js').catch(() => {});
