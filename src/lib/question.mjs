// One question card. Used while building pages and again in the browser for quizzes.
const EYE = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.750 10.750 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.750 10.750 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>';
const STAR = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>';
const BULB = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 14c.2-1 .7-1.700 1.500-2.500 1-.9 1.500-2.200 1.500-3.500A6 6 0 0 0 6 8c0 1 .2 2.200 1.500 3.500.7.7 1.300 1.500 1.500 2.500M9 18h6M10 22h4"/></svg>';
const LEVEL = { E: 'Easy', M: 'Medium', H: 'Hard' };
export function questionCard(q, n, { eye = true } = {}) {
  return `<article class="q" id="${q.id}" data-q="${q.id}" data-topic-of="${q.topic}" data-a="${q.answer}" data-level="${q.level}">
<header><b>Question ${n}</b><span class="lv ${q.level}">${LEVEL[q.level]}</span>${q.source || q.tag ? `<span class="src">${q.source || q.tag}</span>` : ''}
<button class="icon save" type="button" aria-pressed="false" aria-label="Save this question">${STAR}</button></header>
${q.old ? '<p class="old">Old syllabus. You can skip this question.</p>' : ''}<div class="ask">${q.q}</div>
<div class="opts">${q.options.map((o, i) => `<button type="button" data-i="${i}"><i>${i + 1}</i><span>${o}</span></button>`).join('')}</div>
${eye ? `<div class="acts"><button class="hint" type="button" aria-expanded="false">${BULB}<span>Hint</span></button><button class="eye" type="button" aria-expanded="false">${EYE}<span>Show solution</span></button></div>` : ''}
<p class="verdict" role="status"></p>
<div class="theory" hidden>${q.hint ? `<p class="idea"><b>Idea to use.</b> ${q.hint}</p>` : ''}<div class="recap"></div></div>
<div class="sol" hidden><b class="how">How to solve it</b>${q.sol.length > 1 ? `<ol>${q.sol.map((s) => `<li>${s}</li>`).join('')}</ol>` : `<p>${q.sol[0]}</p>`}<p class="ans"><b>Answer: option ${q.answer + 1}</b><span>${q.options[q.answer].replace(/\b([A-E])-(?=[IV])/g, "$1-\u2060")}</span></p><a class="read" href="#">Read the lesson</a><button class="flag" type="button">Report a mistake</button><div class="mine"><button class="link write" type="button">Write a note</button></div>${q.source || q.tag ? '<p class="fine">Worked out by us. This is not the official answer key.</p>' : ''}</div>
</article>`;
}
