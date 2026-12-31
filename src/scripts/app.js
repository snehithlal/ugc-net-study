// Everything the browser does. All progress lives in localStorage under one key.
import { questionCard } from '../lib/question.mjs';

const KEY = 'esg:v1', DAY = 864e5;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const base = document.body.dataset.base, page = document.body.dataset.page;
const blank = () => ({ q: {}, saved: {}, done: {}, read: {}, notes: {}, flags: {}, tests: [], days: {} });
let S = blank();
try { S = { ...blank(), ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* storage blocked: the site still works, only without memory */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast('This browser is not letting the site save progress.'); } };
const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
let tid; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tid); tid = setTimeout(() => t.classList.remove('on'), 2600); }
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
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
function dress(card) { const st = S.q[card.dataset.q]; $('.save', card).setAttribute('aria-pressed', !!S.saved[card.dataset.q]); card.classList.toggle('did', !!st); card.dataset.state = st ? (st.ok ? 'ok' : 'wrong') : 'new'; }
document.addEventListener('click', (e) => {
  const card = e.target.closest('.q'); if (!card || card.closest('#quiz .exam')) return;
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
if ($('#stats')) { const a = Object.values(S.q), ok = a.filter((x) => x.ok).length; if (a.length) { $('#stats').hidden = false; $('#stats').innerHTML = `<p><b>${a.length}</b> questions tried</p><p><b>${Math.round(ok / a.length * 100)}%</b> correct</p><p><b>${Object.keys(S.done).length}</b> lessons finished</p>`; } }

/* Home: three things to do today */
const GAP = [2, 7, 21, 45], dueList = () => Object.entries(S.done).filter(([, d]) => d.t + GAP[Math.min(d.r, 3)] * DAY <= Date.now()).map(([s]) => s);
$$('[data-subject]').forEach((a) => { a.addEventListener('click', () => { S.subject = a.dataset.subject; save(); }); });
if (page === 'home') {
  const path = JSON.parse($('#path').textContent), todo = path.filter((t) => !S.done[t.s]), began = S.last || Object.keys(S.done).length || Object.keys(S.q).length;
  if (!S.subject && !began) { $('#choose').hidden = false; $('#today').hidden = true; document.body.classList.add('choosing'); }
  const cur = S.last && !S.done[S.last.slug] && path.find((t) => t.s === S.last.slug), t = cur || todo[0], go = $('#go'), n = S.days[today()] || 0;
  if (t) { go.href = `${base}learn/${t.s}/${cur && S.last.sec ? '#' + S.last.sec : ''}`; $('small', go).textContent = `Lesson ${path.indexOf(t) + 1} of ${path.length}. ${t.l}`; $('h2', go).textContent = t.t; $('p', go).textContent = cur && S.last.secName ? `You stopped at "${S.last.secName}".` : `${t.m} minutes to read, then ${plural(t.n, 'question')}`; $('.cta', go).textContent = cur ? 'Continue the lesson' : 'Start the lesson'; }
  else { $('small', go).textContent = 'All lessons'; $('h2', go).textContent = 'You finished every lesson'; $('p', go).textContent = 'Take a full mock test now.'; go.href = base + 'practice/'; $('.cta', go).textContent = 'Open mock tests'; }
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
if (page === 'practice') {
  const box = $('#quiz'), setup = $('#setup');
  const mix = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Prefer unseen questions, then wrong ones; use at most 2 number-variants of one kind while others remain
  function choose(list, n) { const rank = (q) => { const s = S.q[q.id]; return s ? (s.ok ? 2 : 1) : 0; }; const used = {}, pick = [], rest = []; for (const q of mix([...list]).sort((a, b) => rank(a) - rank(b))) { const g = q.group; if (g && (used[g] || 0) >= 2) rest.push(q); else { if (g) used[g] = (used[g] || 0) + 1; pick.push(q); } } return mix([...pick, ...rest].slice(0, n)); }
  const fail = () => { box.hidden = false; setup.hidden = true; box.innerHTML = '<p class="empty">The questions did not load. Check your connection, then reload this page.</p>'; };
  async function start(name, filter, n, exam, minutes, pickList) {
    let b; try { b = await bank(); } catch { return fail(); }
    const qs = pickList ? pickList(b) : choose(b.filter(filter), n); minutes ||= Math.round(qs.length * 1.2); if (!qs.length) return toast('No questions for this choice yet.');
    S.test = { name, ids: qs.map((q) => q.id), picks: {}, at: 0, exam, end: exam ? Date.now() + minutes * 6e4 : 0, began: Date.now() }; save(); run();
  }
  async function run() {
    let b; try { b = await bank(); } catch { return fail(); }
    const by = Object.fromEntries(b.map((q) => [q.id, q])), T = S.test, qs = T.ids.map((i) => by[i]).filter(Boolean);
    setup.hidden = true; box.hidden = false; let clock;
    const finish = () => { clearInterval(clock); $('#toast').classList.remove('on'); const res = qs.map((q) => ({ q, c: T.picks[q.id] })), ok = res.filter((r) => r.c === r.q.answer).length;
      if (T.exam) res.forEach((r) => { if (r.c != null) record(r.q.id, r.c, r.c === r.q.answer); });
      S.tests = [{ name: T.name, ok, of: qs.length, t: Date.now() }, ...S.tests].slice(0, 20); delete S.test; save();
      const per = {}; res.forEach((r) => { const p = (per[r.q.topic] ||= [0, 0]); p[1]++; if (r.c === r.q.answer) p[0]++; });
      const pc = ok / qs.length; const names = Object.fromEntries(qs.map((q) => [q.topic, q.name]));
      box.innerHTML = `<h1 tabindex="-1">${ok} of ${qs.length} correct</h1><p class="lede">${pc >= .8 ? 'Strong result. Move on to a new topic.' : pc >= .5 ? 'Good base. Read the solutions of the wrong ones below.' : 'These topics need another read. Start with the solutions below.'}${T.exam ? ` Marks: ${ok * 2} of ${qs.length * 2}.` : ''}</p><ul class="bars">${Object.entries(per).map(([s, [a, o]]) => `<li><a href="${base}learn/${s}/">${esc(names[s] || s)}</a><meter min="0" max="${o}" value="${a}"></meter><b class="n">${a} of ${o}</b></li>`).join('')}</ul><p class="row"><a class="btn" href="${base}practice/">Take another test</a><a class="btn quiet" href="${base}revise/">Go to revision</a></p><h2>Solutions</h2>${res.map((r, i) => questionCard(r.q, i + 1)).join('')}`;
      $$('.q', box).forEach((c, i) => { dress(c); if (res[i].c != null) mark(c, res[i].c, true); else $('.verdict', c).textContent = 'You did not answer this one.'; reveal(c, true); }); scrollTo(0, 0); $('h1', box).focus(); };
    const draw = () => { const i = T.at, q = qs[i], pick = T.picks[q.id];
      box.innerHTML = `<div class="${T.exam ? 'exam' : 'learnmode'}"><div class="qbar"><b>${esc(T.name)}</b><span id="clock" ${T.exam ? '' : 'hidden'}></span><button class="link" id="quit" type="button">${T.exam ? 'Submit test' : 'Finish'}</button></div><progress max="${qs.length}" value="${Object.keys(T.picks).length}"></progress>${questionCard(q, `${i + 1} of ${qs.length}`, { eye: !T.exam })}<div class="step"><button class="btn quiet" id="back" type="button" ${i ? '' : 'disabled'}>Back</button><button class="btn" id="next" type="button">${i === qs.length - 1 ? (T.exam ? 'Submit test' : 'See result') : 'Next question'}</button></div>${T.exam ? `<details class="pal"><summary>All questions</summary><div>${qs.map((x, j) => `<button type="button" data-j="${j}" class="${T.picks[x.id] != null ? 'has' : ''}" ${j === i ? 'aria-current="true"' : ''}>${j + 1}</button>`).join('')}</div></details>` : ''}</div>`;
      const card = $('.q', box); dress(card); if (pick != null) { if (T.exam) $$('.opts button', card)[pick].setAttribute('aria-pressed', 'true'); else { card.dataset.tried = 1; mark(card, pick, pick !== q.answer); reveal(card, true); } }
      if (T.exam) { $$('.opts button', card).forEach((o) => { o.onclick = () => { const c = +o.dataset.i; if (T.picks[q.id] === c) delete T.picks[q.id]; else T.picks[q.id] = c; save(); $$('.opts button', card).forEach((x) => x.setAttribute('aria-pressed', +x.dataset.i === T.picks[q.id])); $('progress', box).value = Object.keys(T.picks).length; }; }); $('.save', card).onclick = () => { if (S.saved[q.id]) delete S.saved[q.id]; else S.saved[q.id] = Date.now(); save(); dress(card); }; }
      else card.addEventListener('tried', () => { T.picks[q.id] = S.q[q.id].c; save(); $('progress', box).value = Object.keys(T.picks).length; });
      const go = (j) => { T.at = j; save(); draw(); scrollTo(0, 0); };
      $('#back').onclick = () => go(i - 1); $('#next').onclick = () => (i === qs.length - 1 ? ask() : go(i + 1)); $('#quit').onclick = ask; $$('.pal button', box).forEach((p) => { p.onclick = () => go(+p.dataset.j); }); tick(); };
    let sure = 0; const ask = () => { const left = qs.length - Object.keys(T.picks).length; if (T.exam && left && Date.now() - sure > 4000) { sure = Date.now(); return toast(`${plural(left, 'question')} not answered. Tap again to submit.`); } finish(); };
    const tick = () => { if (!T.exam) return; const s = Math.max(0, Math.round((T.end - Date.now()) / 1000)); const c = $('#clock'); if (c) c.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} left`; if (!s) { toast('Time is up.'); finish(); } };
    if (T.exam) clock = setInterval(tick, 1000); draw();
  }
  const modes = { full: () => start('Full exam', null, 150, true, 180, (b) => [...choose(b.filter((q) => q.paper === 1), 50), ...choose(b.filter((q) => q.paper === 2), 100)]), daily: () => start('Five mixed questions', (q) => q.full, 5, false), mock2: () => start('Paper 2 mock', (q) => q.paper === 2, 100, true, 120), mock1: () => start('Paper 1 mock', (q) => q.paper === 1, 50, true, 60) };
  $$('.mode').forEach((m) => { m.onclick = () => modes[m.dataset.mode](); });
  $('#custom').onsubmit = (e) => { e.preventDefault(); const f = new FormData(e.target), t = f.get('topic'), n = +f.get('count'), exam = f.get('show') === 'end'; start(e.target.topic.selectedOptions[0].textContent, (q) => (t.length === 1 ? q.paper === +t : q.topic === t), n, exam, n * 1.2); };
  if (S.tests.length) { $('#history').hidden = false; $('.past-tests').innerHTML = S.tests.slice(0, 8).map((t) => `<li><span>${esc(t.name)}</span><b>${t.ok} of ${t.of}</b><small>${new Date(t.t).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</small></li>`).join(''); }
  if (S.test) { if (S.test.exam && S.test.end < Date.now()) run(); else { const b = document.createElement('p'); b.className = 'resume'; b.innerHTML = `<button type="button">Continue: ${esc(S.test.name)}, question ${S.test.at + 1}</button>`; b.onclick = run; $('.modes').before(b); } }
  else if (location.hash === '#daily') modes.daily();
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
    try { const want = new Set(ids), qs = (await bank()).filter((q) => want.has(q.id)); out.innerHTML = `<p class="fine">${plural(qs.length, 'question')}. ${set === 'wrong' ? 'Answer one correctly and it leaves this list next time.' : ''}</p>` + qs.slice(0, cap).map((q, i) => questionCard(q, i + 1)).join('') + (qs.length > cap ? '<button class="btn quiet" type="button" id="moreagain">Show 5 more</button>' : ''); $$('.q', out).forEach(dress); if ($('#moreagain')) $('#moreagain').onclick = () => { cap += 5; again(); }; } catch { out.innerHTML = '<p class="empty">The questions did not load. Check your connection, then reload this page.</p>'; } };
  $$('[data-set]').forEach((b) => { b.onclick = () => { set = b.dataset.set; cap = 5; $$('[data-set]').forEach((x) => x.setAttribute('aria-pressed', x === b)); again(); }; }); again();
}

/* All notes */
if (page === 'notes') {
  const el = $('#titles'), l = JSON.parse(el.textContent).filter(([s]) => S.notes[s]?.trim());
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

/* Plan */
if (page === 'plan') {
  const i = $('#start'); const draw = () => { const s = new Date(i.value + 'T00:00'); if (isNaN(s)) return; const f = (d) => d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }); $$('[data-week]').forEach((l) => { const a = new Date(s); a.setDate(a.getDate() + l.dataset.week * 7); const b = new Date(a); b.setDate(b.getDate() + 6); $('small', l).textContent = `${f(a)} to ${f(b)}`; const n = Date.now(); l.classList.toggle('now', n >= +a && n < +b + DAY); }); };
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
