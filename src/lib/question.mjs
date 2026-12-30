// One question card. Used while building pages and again in the browser for quizzes.
const EYE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4.5L6 21Z"/></svg>';
const LEVEL = { E: 'Easy', M: 'Medium', H: 'Hard' };
export function questionCard(q, n, { eye = true } = {}) {
  return `<article class="q" id="${q.id}" data-q="${q.id}" data-a="${q.answer}" data-level="${q.level}">
<header><b>Question ${n}</b><span class="lv ${q.level}">${LEVEL[q.level]}</span>${q.source ? `<span class="src">${q.source}</span>` : ''}
<button class="icon save" type="button" aria-pressed="false" aria-label="Save this question">${STAR}</button></header>
<div class="ask">${q.q}</div>
<div class="opts">${q.options.map((o, i) => `<button type="button" data-i="${i}"><i>${i + 1}</i><span>${o}</span></button>`).join('')}</div>
${eye ? `<button class="eye" type="button" aria-expanded="false">${EYE}<span>Show answer</span></button>` : ''}
<div class="sol" hidden><p class="verdict"></p><p><b>Answer: option ${q.answer + 1}</b></p><div>${q.sol}</div>${q.source ? '<p class="fine">Worked out by us. This is not the official answer key.</p>' : ''}<button class="flag" type="button">Report a mistake</button></div>
</article>`;
}
