// The practice page: every way to begin a quiz or an exam.
//   start.ts    chooses the questions and opens a test
//   run.ts      shows one question after the other
//   report.ts   the result, with every explanation
import { loadBank, type BankQuestion } from '../data.ts';
import { $, escapeHtml, maybe, pageData, plural } from '../dom.ts';
import { DAILY_NAME } from '../home.ts';
import { progress, type MockPart } from '../store.ts';
import { showOldMockResult, startMock } from './mock.ts';
import { runTest } from './run.ts';
import { startTest } from './start.ts';

const startDailyQuiz = () =>
  startTest({ name: DAILY_NAME, choose: { fits: (question) => Boolean(question.full), count: 5 } });

/* Make your own quiz */
const form = () => $<HTMLFormElement>('#custom');

function readForm() {
  const wish = Object.fromEntries(new FormData(form())) as Record<string, string>;
  const fitsTopic = (question: BankQuestion) =>
    wish.topic === '1' || wish.topic === '2'
      ? question.paper === Number(wish.topic) && question.unit !== 'u0'
      : question.topic === wish.topic || question.unit === wish.topic;
  const wasWrong = (question: BankQuestion) => progress.q[question.id] && !progress.q[question.id].ok;
  const fits = (question: BankQuestion) =>
    fitsTopic(question) &&
    (wish.level === 'any' || question.level === wish.level) &&
    (wish.from === 'all' || Boolean(question.past) === (wish.from === 'past')) &&
    (wish.state === 'any' || Boolean(wasWrong(question)));
  return { wish, fits };
}

/** Says how many questions fit, before she starts. */
async function countFitting() {
  const { wish, fits } = readForm();
  const bank = await loadBank().catch(() => null);
  if (!bank) return;
  const count = bank.filter(fits).length;
  const text = $('#fits');
  if (count) {
    const fewer = count < Number(wish.count) ? ` The quiz will have ${count}.` : '';
    text.textContent = `${plural(count, 'question')} fit${count === 1 ? 's' : ''}.${fewer}`;
  } else if (wish.state === 'wrong')
    text.textContent = 'You have no wrong answers here. Choose "New ones first".';
  else text.textContent = 'Nothing fits. Try another level.';
  $<HTMLButtonElement>('.btn', form()).disabled = !count;
}

function setUpForm() {
  form().onchange = countFitting;
  if (!progress.test) countFitting();
  form().onsubmit = (event) => {
    event.preventDefault();
    const { wish, fits } = readForm();
    const topic = form().elements.namedItem('topic') as HTMLSelectElement;
    startTest({
      name: topic.selectedOptions[0].textContent!,
      choose: { fits, count: Number(wish.count) },
      exam: wish.show === 'end',
    });
  };
}

function showLastTests() {
  if (!progress.tests.length) return;
  const day = (time: number) =>
    new Date(time).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
  $('#history').hidden = false;
  $('.past-tests').innerHTML = progress.tests
    .slice(0, 8)
    .map(
      (test) =>
        `<li><span>${escapeHtml(test.name)}</span><b>${test.ok} of ${test.of}</b><small>${day(test.t)}</small></li>`,
    )
    .join('');
}

/** "Continue: Mock exam 1, question 12" above the choices */
function offerToContinue() {
  const test = progress.test!;
  const minutes = Math.max(1, Math.round((test.end - Date.now()) / 60_000));
  const button = document.createElement('p');
  button.className = 'resume';
  button.innerHTML = `<button type="button">Continue: ${escapeHtml(test.name)}, question ${test.at + 1}${test.exam ? `, ${minutes} minutes left` : ''}</button>`;
  button.onclick = runTest;
  $('.modes').before(button);
}

const clearAddress = () => history.replaceState(null, '', location.pathname);

/** Links from other pages: #daily, #paper=2026-06, #mock=1&part=full, #see=1&part=2 */
function openFromAddress() {
  const mock = /^#(mock|see)=(\d+)&part=(full|1|2)$/.exec(location.hash);
  const paper = /^#paper=([\w-]+)$/.exec(location.hash)?.[1];
  if (location.hash === '#daily' && !progress.test) startDailyQuiz();
  if (mock) {
    clearAddress();
    const no = Number(mock[2]);
    const part = mock[3] as MockPart;
    if (mock[1] === 'see') showOldMockResult(no, part);
    else if (progress.test?.mock === no && progress.test.part === part) runTest();
    else startMock(no, part);
  }
  if (paper && progress.test?.paper !== paper) {
    clearAddress();
    startPaper(paper);
  }
}

async function startPaper(id: string) {
  const name = maybe('#papernames') && pageData<Record<string, string>>('papernames')[id];
  if (!name) return;
  const number = (question: BankQuestion) => Number(question.id.split('-q')[1]);
  const pick = (bank: BankQuestion[]) =>
    bank
      .filter((question) => question.id.startsWith(`${id}-q`))
      .sort((a, b) => number(a) - number(b))
      .map((question) => question.id);
  await startTest({ name, pick, exam: true, extra: { paper: id } });
}

export function setUpQuizPage() {
  $('[data-mode=daily]').onclick = startDailyQuiz;
  setUpForm();
  showLastTests();
  const test = progress.test;
  if (test?.exam && test.end < Date.now())
    runTest(); // the time ran out while she was away
  else if (test) offerToContinue();
  openFromAddress();
}
