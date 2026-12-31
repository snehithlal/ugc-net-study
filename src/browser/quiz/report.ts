// The result: marks, weak areas, then every answer with its explanation.
import { questionCard } from '../../lib/question-card.ts';
import type { BankQuestion } from '../data.ts';
import { $, $$, base, escapeHtml, lessonUrl, maybe, setPressed } from '../dom.ts';
import { markChoice, restoreCard, showSolution } from '../question-cards.ts';
import type { OpenTest } from '../store.ts';
import { showQuizBox } from './start.ts';

type FinishedTest = Pick<OpenTest, 'name' | 'picks' | 'exam' | 'mock'>;

interface Result {
  question: BankQuestion;
  number: number;
  pick: number | undefined;
}
/** The result of one unit, or of one topic in a short quiz. */
interface Area {
  name: string;
  slug: string;
  correct: number;
  total: number;
  /** Lessons with wrong answers. */
  weakLessons: Map<string, string>;
}

/** June 2026, unreserved category. Keep in step with src/pages/mock.astro */
const CUT_OFFS = [
  { name: 'JRF', marks: 178 },
  { name: 'Assistant Professor', marks: 158 },
  { name: 'PhD only', marks: 142 },
];
const SHOWN_AT_ONCE = 10;

const isCorrect = ({ pick, question }: Result) => pick === question.answer;
const isOpen = ({ pick }: Result) => pick == null;

function groupByArea(results: Result[], byUnit: boolean): Area[] {
  const areas: Record<string, Area> = {};
  for (const result of results) {
    const { area, topic, name } = result.question;
    const entry = (areas[byUnit ? area : topic] ??= {
      name: byUnit ? area : name,
      slug: topic,
      correct: 0,
      total: 0,
      weakLessons: new Map(),
    });
    entry.total++;
    if (isCorrect(result)) entry.correct++;
    else entry.weakLessons.set(topic, name);
  }
  const unitNumber = ({ name }: Area) => Number(/^Unit (\d+)/.exec(name)?.[1] || 0);
  return Object.values(areas).sort((a, b) => unitNumber(a) - unitNumber(b));
}

function comment(share: number): string {
  if (share >= 0.8) return 'Strong result.';
  if (share >= 0.55) return 'Good base. The wrong ones below show what to read next.';
  return 'These topics need another read. Start with the explanations below.';
}

function statsHtml(results: Result[], isFullExam: boolean, minutes: number): string {
  const correct = results.filter(isCorrect).length;
  const open = results.filter(isOpen).length;
  const paperMarks = (paper: number) => {
    const list = results.filter(({ question }) => question.paper === paper);
    return `<p><b>${list.filter(isCorrect).length * 2}</b> of ${list.length * 2} in Paper ${paper}</p>`;
  };
  return [
    `<p><b>${correct}</b> correct</p>`,
    `<p><b>${results.length - correct - open}</b> wrong</p>`,
    open ? `<p><b>${open}</b> not answered</p>` : '',
    isFullExam ? paperMarks(1) + paperMarks(2) : '',
    minutes ? `<p><b>${minutes}</b> min used</p>` : '',
  ].join('');
}

function cutOffsHtml(marks: number): string {
  const items = CUT_OFFS.map((cutOff) => {
    const reached = marks >= cutOff.marks;
    const text = reached ? 'You are above it' : `${cutOff.marks - marks} marks more`;
    return `<li class="${reached ? 'met' : ''}"><b>${cutOff.name}: ${cutOff.marks}</b><span>${text}</span></li>`;
  });
  return `<ul class="need">${items.join('')}</ul><p class="fine">Cut-off of June 2026, unreserved category. It changes every time.</p>`;
}

function areaHtml(area: Area, byUnit: boolean): string {
  const name = escapeHtml(area.name);
  const lessons = [...area.weakLessons].map(
    ([slug, title]) => `<a href="${lessonUrl(slug)}">${escapeHtml(title)}</a>`,
  );
  const label =
    byUnit && lessons.length
      ? `<details><summary>${name}</summary><p>Read again: ${lessons.join(', ')}</p></details>`
      : `<a href="${lessonUrl(area.slug)}">${name}</a>`;
  return `<li>${label}<meter min="0" max="${area.total}" value="${area.correct}"></meter><b class="n">${area.correct} of ${area.total}</b></li>`;
}

function weakAreasHtml(areas: Area[]): string {
  const share = ({ correct, total }: Area) => correct / total;
  const weak = areas
    .filter((area) => share(area) < 0.6)
    .sort((a, b) => share(a) - share(b))
    .slice(0, 3);
  if (!weak.length) return '';
  const names = weak.map((area) => `<b>${escapeHtml(area.name)}</b>`).join(', ');
  return `<p>Your weakest ${weak.length === 1 ? 'area is' : 'areas are'} ${names}. Open them above to see which lessons to read.</p>`;
}

/** The questions with their explanations, in groups: wrong, not answered, correct, all. */
function setUpExplanations(box: HTMLElement, results: Result[]) {
  const groups = [
    { name: 'Wrong', list: results.filter((result) => !isOpen(result) && !isCorrect(result)) },
    { name: 'Not answered', list: results.filter(isOpen) },
    { name: 'Correct', list: results.filter(isCorrect) },
    { name: 'All', list: results },
  ].filter((group) => group.list.length);
  const chips = $('.chips', box);
  const out = $('#sols');
  let shown = SHOWN_AT_ONCE;

  function draw(index: number) {
    const { list } = groups[index];
    const rest = Math.min(SHOWN_AT_ONCE, list.length - shown);
    const cards = list.slice(0, shown).map(({ question, number }) => questionCard(question, number));
    const more =
      rest > 0 ? `<button class="btn quiet" type="button" id="moresols">Show ${rest} more</button>` : '';
    out.innerHTML = cards.join('') + more;
    $$('.q', out).forEach((card, i) => {
      const { pick } = list[i];
      restoreCard(card);
      if (pick != null) markChoice(card, pick, true);
      else $('.verdict', card).textContent = 'You did not answer this one.';
      showSolution(card, true);
    });
    const moreButton = maybe('#moresols');
    if (moreButton)
      moreButton.onclick = () => {
        const place = scrollY;
        shown += SHOWN_AT_ONCE;
        draw(index);
        scrollTo(0, place);
      };
    $$('button', chips).forEach((button, i) => setPressed(button, i === index));
  }

  chips.innerHTML = groups
    .map(({ name, list }) => `<button type="button">${name} (${list.length})</button>`)
    .join('');
  $$('button', chips).forEach((button, i) => {
    button.onclick = () => {
      shown = SHOWN_AT_ONCE;
      draw(i);
    };
  });
  draw(0);
}

export function showReport(test: FinishedTest, questions: BankQuestion[], timeUsed: number) {
  document.body.classList.remove('testing');
  const results = questions.map((question, i) => ({
    question,
    number: i + 1,
    pick: test.picks[question.id],
  }));
  const total = questions.length;
  const correct = results.filter(isCorrect).length;
  const marks = correct * 2;
  const isLong = total >= 50;
  const isFullExam = total === 150 && new Set(questions.map((question) => question.paper)).size === 2;
  const areas = groupByArea(results, isLong);
  const minutes = test.exam && timeUsed ? Math.max(1, Math.round(timeUsed / 60_000)) : 0;

  const box = showQuizBox(`
    <h1 tabindex="-1">${test.exam ? `${marks} of ${total * 2} marks` : `${correct} of ${total} correct`}</h1>
    <p class="lede">${escapeHtml(test.name)}. ${comment(correct / total)}</p>
    <div class="stats">${statsHtml(results, isFullExam, minutes)}</div>
    ${isFullExam ? cutOffsHtml(marks) : ''}
    <h2>${isLong ? 'Marks by unit' : 'By topic'}</h2>
    <ul class="bars">${areas.map((area) => areaHtml(area, isLong)).join('')}</ul>
    ${isLong ? weakAreasHtml(areas) : ''}
    <h2 id="answers">Answers and explanations</h2>
    <p class="fine">Under each explanation you can write a note in your own words. All of them are in <a href="${base}notes/">My notes</a>.</p>
    <div class="chips"></div><div id="sols"></div>
    <p class="row"><a class="btn" href="${base}${test.mock ? 'mock/' : 'practice/'}">${test.mock ? 'All mock exams' : 'Take another test'}</a><a class="btn quiet" href="${base}revise/">Go to revision</a></p>`);
  setUpExplanations(box, results);
  scrollTo(0, 0);
  $('h1', box).focus();
}
