// Ticks and bars for finished lessons. They appear on several pages.
import { $$, maybe } from './dom.ts';
import { progress } from './store.ts';

/** <meter data-topics="slug slug ..."> shows how many of these lessons are finished. */
function fillMeters() {
  for (const meter of $$<HTMLMeterElement>('meter[data-topics]')) {
    const finished = meter.dataset.topics!.split(' ').filter((slug) => progress.done[slug]).length;
    meter.value = finished;
    meter.setAttribute('aria-label', `${finished} of ${meter.max} finished`);
    const count = maybe('.n', meter.parentElement!);
    if (count) count.textContent = `${finished} of ${meter.max}`;
  }
}

/** Links to a lesson carry data-topic="slug". */
function tickLinks() {
  for (const link of $$('[data-topic]')) {
    if (!progress.done[link.dataset.topic!]) continue;
    link.classList.add('finished');
    link.insertAdjacentHTML('beforeend', '<span class="sr"> (finished)</span>');
  }
}

/** "You are here" in the list of lessons. */
function markCurrentLesson() {
  if (!maybe('.topics')) return;
  const open = progress.last && !progress.done[progress.last.slug] ? progress.last.slug : null;
  const selector = open ? `.topics [data-topic="${open}"]` : '.topics [data-topic]:not(.finished)';
  maybe(selector)?.classList.add('here');
}

function showTotals() {
  const box = maybe('#stats');
  const answers = Object.values(progress.q);
  if (!box || !answers.length) return;
  const correct = answers.filter((answer) => answer.ok).length;
  const lessons = Object.keys(progress.done).length;
  box.hidden = false;
  box.innerHTML =
    `<p><b>${answers.length}</b> questions tried</p>` +
    `<p><b>${Math.round((correct / answers.length) * 100)}%</b> correct</p>` +
    `<p><b>${lessons}</b> ${lessons === 1 ? 'lesson' : 'lessons'} finished</p>`;
}

export function showFinishedMarks() {
  fillMeters();
  tickLinks();
  markCurrentLesson();
  showTotals();
}

/** The subject cards, on the first visit and on the subject page. */
export function setUpSubjectChoice(saveSubject: (id: string) => void) {
  for (const card of $$('[data-subject]'))
    card.addEventListener('click', () => saveSubject(card.dataset.subject!));
}
