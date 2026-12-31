// Shows the open test, one question at a time. An exam has a clock and a question map, and no help before the end.
import { questionCard } from '../../lib/question-card.ts';
import { questionsWithIds, type BankQuestion } from '../data.ts';
import { $, $$, escapeHtml, hideToast, maybe, plural, secondTap, setPressed, toast } from '../dom.ts';
import { markChoice, optionsOf, restoreCard, showSolution } from '../question-cards.ts';
import { progress, recordAnswer, save, toggleSaved, type OpenTest } from '../store.ts';
import { showReport } from './report.ts';
import { showLoadError, showQuizBox } from './start.ts';

const PAPER_NAMES = { 1: 'teaching and research aptitude', 2: 'Electronic Science' };
const LAST_MINUTES = 600; // the clock turns red

function clockText(seconds: number): string {
  const two = (n: number) => String(n).padStart(2, '0');
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60) % 60;
  return hours ? `${hours}:${two(minutes)}:${two(seconds % 60)}` : `${minutes}:${two(seconds % 60)}`;
}

/** All questions as small numbers: answered, open, or to look at again. */
function questionMap(test: OpenTest, questions: BankQuestion[]): string {
  const papers = hasTwoPapers(test, questions) ? [1, 2] : [0];
  const answered = Object.keys(test.picks).length;
  const button = (question: BankQuestion, i: number) => {
    const isAnswered = test.picks[question.id] != null;
    const isMarked = Boolean(test.marks[question.id]);
    const label = `Question ${i + 1}${isAnswered ? ', answered' : ''}${isMarked ? ', look again' : ''}`;
    return `<button type="button" data-j="${i}" class="${isAnswered ? 'has' : ''} ${isMarked ? 'again' : ''}" ${i === test.at ? 'aria-current="true"' : ''} aria-label="${label}">${i + 1}</button>`;
  };
  const section = (paper: number) => {
    const buttons = questions.map((question, i) =>
      paper && question.paper !== paper ? '' : button(question, i),
    );
    return `${paper ? `<h3>Paper ${paper}</h3>` : ''}<div>${buttons.join('')}</div>`;
  };
  return `<details class="pal" ${innerWidth >= 700 ? 'open' : ''}><summary>Question map</summary>
    <p class="fine"><span class="key has"></span>${answered} answered <span class="key"></span>${questions.length - answered} open <span class="key again"></span>${Object.keys(test.marks).length} to look at again</p>
    ${papers.map(section).join('')}</details>`;
}

const hasTwoPapers = (test: OpenTest, questions: BankQuestion[]) =>
  test.exam && new Set(questions.map((question) => question.paper)).size > 1;

function screenHtml(test: OpenTest, questions: BankQuestion[]): string {
  const { exam, at } = test;
  const question = questions[at];
  const isLast = at === questions.length - 1;
  const nextText = isLast ? (exam ? 'Submit' : 'See result') : 'Next';
  const paperLine = hasTwoPapers(test, questions)
    ? `<p class="paperno">Paper ${question.paper}: ${PAPER_NAMES[question.paper]}</p>`
    : '';
  const laterButton = exam
    ? `<button class="btn quiet" id="later" type="button" aria-pressed="${Boolean(test.marks[question.id])}">Look again later</button>`
    : '';
  return `<div class="${exam ? 'exam' : 'learnmode'}">
    <div class="qbar"><b>${escapeHtml(test.name)}</b><span id="clock" role="timer" ${exam ? '' : 'hidden'}></span><button class="link" id="quit" type="button">${exam ? 'Submit' : 'Finish'}</button></div>
    <progress max="${questions.length}" value="${Object.keys(test.picks).length}" aria-label="Answered"></progress>
    <div class="sheet"><div class="now">${paperLine}${questionCard(question, `${at + 1} of ${questions.length}`, { help: !exam })}
      <div class="step"><button class="btn quiet" id="back" type="button" ${at ? '' : 'disabled'}>Back</button>${laterButton}<button class="btn" id="next" type="button">${nextText}</button></div></div>
      ${exam ? questionMap(test, questions) : ''}</div></div>`;
}

export async function runTest() {
  const test = progress.test!;
  const questions = await questionsWithIds(test.ids).catch(() => null);
  if (!questions) return showLoadError();
  test.marks ||= {};
  const box = showQuizBox();
  document.body.classList.toggle('testing', test.exam);
  const answeredCount = () => Object.keys(test.picks).length;
  const isSecondTap = secondTap();
  let clock: number | undefined;

  function finish() {
    clearInterval(clock);
    hideToast();
    const now = Date.now();
    const timeUsed = Math.min(now, test.end || Infinity) - test.began;
    const correct = questions!.filter((question) => test.picks[question.id] === question.answer).length;
    if (test.exam)
      for (const { id, answer } of questions!) {
        const pick = test.picks[id];
        if (pick != null) recordAnswer(id, pick, pick === answer);
      }
    const result = { ok: correct, of: questions!.length, t: now };
    progress.tests = [{ name: test.name, ...result }, ...progress.tests].slice(0, 20);
    if (test.mock)
      (progress.mock[test.mock] ||= {})[test.part!] = {
        ...result,
        m: timeUsed,
        p: questions!.map((question) => test.picks[question.id] ?? '-').join(''),
      };
    delete progress.test;
    save();
    showReport(test, questions!, timeUsed);
  }

  function askToFinish() {
    const open = questions!.length - answeredCount();
    if (!test.exam || isSecondTap()) return finish();
    toast(open ? `${plural(open, 'question')} not answered. Tap again to submit.` : 'Tap again to submit.');
  }

  function goTo(index: number) {
    test.at = index;
    save();
    draw();
    scrollTo(0, 0);
  }

  function connectMap() {
    for (const button of $$('.pal button', box)) button.onclick = () => goTo(Number(button.dataset.j));
  }
  /** Redraws only the map, and keeps it open or closed. */
  function refreshMap() {
    const wasOpen = $<HTMLDetailsElement>('.pal', box).open;
    $('.pal', box).outerHTML = questionMap(test, questions!);
    $<HTMLDetailsElement>('.pal', box).open = wasOpen;
    connectMap();
  }
  const refreshBar = () => {
    $<HTMLProgressElement & HTMLElement>('progress', box).value = answeredCount();
  };

  function connectExamCard(card: HTMLElement, id: string) {
    const options = optionsOf(card);
    const showPick = () => options.forEach((option, i) => setPressed(option, i === test.picks[id]));
    if (test.picks[id] != null) showPick();
    options.forEach((option, i) => {
      option.onclick = () => {
        if (test.picks[id] === i) delete test.picks[id];
        else test.picks[id] = i;
        save();
        showPick();
        refreshBar();
        refreshMap();
      };
    });
    $('.save', card).onclick = () => {
      toggleSaved(id);
      restoreCard(card);
    };
    $('#later').onclick = () => {
      if (test.marks[id]) delete test.marks[id];
      else test.marks[id] = 1;
      save();
      setPressed($('#later'), Boolean(test.marks[id]));
      refreshMap();
    };
    connectMap();
  }

  function connectQuizCard(card: HTMLElement, { id, answer }: BankQuestion) {
    const pick = test.picks[id];
    if (pick != null) {
      card.dataset.tried = '1';
      markChoice(card, pick, pick !== answer);
      showSolution(card, true);
    }
    card.addEventListener('tried', () => {
      test.picks[id] = progress.q[id].c;
      save();
      refreshBar();
    });
  }

  function draw() {
    const { at } = test;
    const question = questions![at];
    box.innerHTML = screenHtml(test, questions!);
    const card = $('.q', box);
    restoreCard(card);
    if (test.exam) connectExamCard(card, question.id);
    else connectQuizCard(card, question);
    $('#back').onclick = () => goTo(at - 1);
    $('#next').onclick = () => (at === questions!.length - 1 ? askToFinish() : goTo(at + 1));
    $('#quit').onclick = askToFinish;
    tick();
  }

  function tick() {
    if (!test.exam) return;
    const seconds = Math.max(0, Math.round((test.end - Date.now()) / 1000));
    const face = maybe('#clock');
    if (face) {
      face.textContent = `${clockText(seconds)} left`;
      face.classList.toggle('no', seconds < LAST_MINUTES);
    }
    if (seconds) return;
    toast('Time is up.');
    finish();
  }

  if (test.exam) clock = window.setInterval(tick, 1000);
  draw();
}
