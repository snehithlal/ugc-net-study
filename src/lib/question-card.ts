// The HTML of one question. Used while the pages are built, and again in the browser for quizzes.

const EYE =
  '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.750 10.750 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.750 10.750 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>';
const RIBBON =
  '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>';
const BULB =
  '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 14c.2-1 .7-1.700 1.500-2.500 1-.9 1.500-2.200 1.500-3.500A6 6 0 0 0 6 8c0 1 .2 2.200 1.500 3.500.7.7 1.300 1.500 1.500 2.500M9 18h6M10 22h4"/></svg>';

const LEVELS = { E: 'Easy', M: 'Medium', H: 'Hard' };

/** What a card needs. Both the questions of the build and those of bank.json fit. */
export interface CardQuestion {
  id: string;
  topic: string;
  level: 'E' | 'M' | 'H';
  q: string;
  options: string[];
  answer: number;
  hint?: string;
  sol: string[];
  /** The quick way. */
  tip?: string;
  /** "June 2026, Q12" */
  source?: string;
  /** Shown in place of the source, for example the title of the lesson. */
  tag?: string;
  old?: boolean;
}

interface CardOptions {
  /** False in an exam: no hint and no solution before the end. */
  help?: boolean;
}

export function questionCard(
  question: CardQuestion,
  number: number | string,
  { help = true }: CardOptions = {},
) {
  const { id, topic, level, answer, options, hint, sol, tip } = question;
  const from = question.source || question.tag;

  const optionButtons = options
    .map((option, i) => `<button type="button" data-i="${i}"><i>${i + 1}</i><span>${option}</span></button>`)
    .join('');
  const helpButtons = help
    ? `<div class="acts"><button class="hint" type="button" aria-expanded="false">${BULB}<span>Hint</span></button>` +
      `<button class="eye" type="button" aria-expanded="false">${EYE}<span>Show solution</span></button></div>`
    : '';
  const steps =
    sol.length > 1 ? `<ol>${sol.map((step) => `<li>${step}</li>`).join('')}</ol>` : `<p>${sol[0]}</p>`;
  // Keep "A-III" in one piece at the end of a line
  const rightOption = options[answer].replace(/\b([A-E])-(?=[IV])/g, '$1-\u2060');

  return `<article class="q" id="${id}" data-q="${id}" data-topic-of="${topic}" data-a="${answer}" data-level="${level}">
<header><b>Question ${number}</b><span class="lv ${level}">${LEVELS[level]}</span>${from ? `<span class="src">${from}</span>` : ''}
<button class="icon save" type="button" aria-pressed="false" aria-label="Save this question">${RIBBON}</button></header>
${question.old ? '<p class="old">Old syllabus. You can skip this question.</p>' : ''}<div class="ask">${question.q}</div>
<div class="opts">${optionButtons}</div>
${helpButtons}
<p class="verdict" role="status"></p>
<div class="theory" hidden>${hint ? `<p class="idea"><b>Idea to use.</b> ${hint}</p>` : ''}<div class="recap"></div></div>
<div class="sol" hidden><b class="how">How to solve it</b>${steps}<p class="ans"><b>Answer: option ${answer + 1}</b><span>${rightOption}</span></p>${tip ? `<p class="tip"><b>Shortcut</b>${tip}</p>` : ''}<div class="more"></div><a class="read" href="#">Read the lesson</a><button class="flag" type="button">Report a mistake</button><div class="mine"><button class="link write" type="button">Write a note</button></div>${from ? '<p class="fine">Worked out by us. This is not the official answer key.</p>' : ''}</div>
</article>`;
}
