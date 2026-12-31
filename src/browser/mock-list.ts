// The page with the ten mock exams: marks so far, and links to old answers.
import { $, $$, base, plural } from './dom.ts';
import { progress, type MockPart, type MockResult } from './store.ts';

const PART_NAMES: Record<MockPart, string> = { full: 'Full exam', 1: 'Paper 1', 2: 'Paper 2' };

function showExam(card: HTMLElement) {
  const no = Number(card.dataset.mock);
  const open = progress.test?.mock === no ? progress.test : undefined;
  const state = $('.state', card);
  if (open) {
    state.textContent = 'You are in the middle of this one';
    card.classList.add('open');
    $(`a[href$="part=${open.part}"]`, card).firstChild!.textContent = 'Continue';
  }

  const results = Object.entries(progress.mock[no] || {}) as [MockPart, MockResult][];
  if (!results.length) return;
  card.classList.add('taken');
  if (!open)
    state.textContent = results
      .map(([part, result]) => `${PART_NAMES[part]}: ${result.ok * 2} of ${result.of * 2} marks`)
      .join('. ');
  const links = $('.see', card);
  links.hidden = false;
  links.innerHTML = results
    .map(([part]) => {
      const name = part === 'full' ? 'the full exam' : PART_NAMES[part];
      return `<a href="${base}practice/#see=${no}&part=${part}">Answers of ${name}</a>`;
    })
    .join('');
}

export function setUpMockList() {
  $$('[data-mock]').forEach(showExam);
  const fullExams = Object.values(progress.mock).flatMap((exam) => exam.full ?? []);
  if (!fullExams.length) return;
  const best = Math.max(...fullExams.map((result) => result.ok * 2));
  $('#mocksum').hidden = false;
  $('#mocksum').textContent = `${plural(fullExams.length, 'full exam')} taken. Best: ${best} of 300 marks.`;
}
