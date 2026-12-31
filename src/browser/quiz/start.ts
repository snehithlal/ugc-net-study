// Chooses the questions and opens a new test.
import { loadBank, type BankQuestion } from '../data.ts';
import { $, $$, escapeHtml, FAILED, toast } from '../dom.ts';
import { progress, save, type OpenTest } from '../store.ts';
import { runTest } from './run.ts';

interface NewTest {
  name: string;
  /** Either a rule and a number ... */
  choose?: { fits: (question: BankQuestion) => boolean; count: number };
  /** ... or exact ids, in this order. */
  pick?: (bank: BankQuestion[]) => string[];
  /** With a clock, and answers only at the end. */
  exam?: boolean;
  minutes?: number;
  extra?: Partial<OpenTest>;
}

const MINUTES_PER_QUESTION = 1.2; // 180 minutes for 150 questions
const MAX_PER_GROUP = 2;

export function showQuizBox(html?: string): HTMLElement {
  const box = $('#quiz');
  $('#setup').hidden = true;
  box.hidden = false;
  if (html !== undefined) box.innerHTML = html;
  return box;
}
export const showLoadError = () =>
  void showQuizBox(`<p class="empty">The questions did not load. ${FAILED}</p>`);

function mix<T>(list: T[]): T[] {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

/** New questions first, then those that were wrong. At most two number questions of one kind while others remain. */
function chooseQuestions(questions: BankQuestion[], count: number): BankQuestion[] {
  const rank = ({ id }: BankQuestion) => (!progress.q[id] ? 0 : progress.q[id].ok ? 2 : 1);
  const perGroup: Record<string, number> = {};
  const chosen: BankQuestion[] = [];
  const spare: BankQuestion[] = [];
  for (const question of mix([...questions]).sort((a, b) => rank(a) - rank(b))) {
    const { group } = question;
    if (group && (perGroup[group] || 0) >= MAX_PER_GROUP) {
      spare.push(question);
      continue;
    }
    if (group) perGroup[group] = (perGroup[group] || 0) + 1;
    chosen.push(question);
  }
  return mix([...chosen, ...spare].slice(0, count));
}

/** Never throws away a half finished exam without asking. True: start the new one. */
async function mayReplaceOpenExam(newName: string): Promise<boolean> {
  const open = progress.test;
  if (!open?.exam || !Object.keys(open.picks).length) return true;
  const box = showQuizBox(
    `<h1 tabindex="-1">You have an unfinished test</h1><p class="lede">${escapeHtml(open.name)}: ${Object.keys(open.picks).length} of ${open.ids.length} answered. If you start a new one, these answers are lost.</p><p class="row"><button class="btn" type="button">Continue it</button><button class="btn quiet" type="button">Start "${escapeHtml(newName)}"</button></p>`,
  );
  $('h1', box).focus();
  const [keep, replace] = $$('.btn', box);
  return new Promise((answer) => {
    keep.onclick = () => answer(false);
    replace.onclick = () => answer(true);
  });
}

export async function startTest({ name, choose, pick, exam = false, minutes, extra = {} }: NewTest) {
  let ids: string[] = [];
  try {
    const bank = await loadBank();
    if (pick) ids = pick(bank);
    else if (choose)
      ids = chooseQuestions(bank.filter(choose.fits), choose.count).map((question) => question.id);
  } catch {
    return showLoadError();
  }
  if (!ids.length) return toast('No questions for this choice yet.');
  if (!(await mayReplaceOpenExam(name))) return runTest();

  const time = (minutes ?? Math.round(ids.length * MINUTES_PER_QUESTION)) * 60_000;
  progress.test = {
    name,
    ids,
    picks: {},
    marks: {},
    at: 0,
    exam,
    end: exam ? Date.now() + time : 0,
    began: Date.now(),
    ...extra,
  };
  save();
  await runTest();
}
