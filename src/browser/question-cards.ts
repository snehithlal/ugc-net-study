// What a question card does: try an option, hint, solution, save, report and write a note.
// The HTML of a card comes from src/lib/question-card.ts.
import { loadRecaps } from './data.ts';
import { $, $$, closest, escapeHtml, lessonUrl, maybe, setPressed, toast } from './dom.ts';
import { markWordsIn } from './meanings.ts';
import { progress, recordAnswer, save, toggleSaved } from './store.ts';

export const optionsOf = (card: HTMLElement) => $$('.opts button', card);
const rightAnswer = (card: HTMLElement) => Number(card.dataset.a);

/** Opens or closes the solution. */
export function showSolution(card: HTMLElement, open: boolean) {
  $('.sol', card).hidden = !open;
  optionsOf(card).forEach((option, i) => option.classList.toggle('right', open && i === rightAnswer(card)));

  const slug = card.dataset.topicOf!;
  const lessonLink = $<HTMLAnchorElement>('.read', card);
  lessonLink.href = lessonUrl(slug);
  lessonLink.hidden = maybe('.topic')?.dataset.slug === slug; // we are in that lesson already
  if (open) markWordsIn(card);
  if (open)
    loadRecaps()
      .then((recaps) => {
        if (!recaps[slug]) return;
        const [title, , shortcuts] = recaps[slug];
        lessonLink.textContent = `Read the lesson: ${title}`;
        const more = $('.more', card);
        if (shortcuts && !more.innerHTML)
          more.innerHTML = `<details><summary>All shortcuts for this topic</summary>${shortcuts}</details>`;
      })
      .catch(() => {});

  const eye = maybe('.eye', card);
  if (!eye) return;
  eye.setAttribute('aria-expanded', String(open));
  $('span', eye).textContent = open ? 'Hide solution' : 'Show solution';
}

/** Opens or closes the hint, with the short theory of the topic. */
async function showHint(card: HTMLElement, open: boolean) {
  const button = $('.hint', card);
  const theory = $('.recap', card);
  $('.theory', card).hidden = !open;
  button.setAttribute('aria-expanded', String(open));
  $('span', button).textContent = open ? 'Hide hint' : 'Hint';
  if (open) markWordsIn(card);
  if (!open || theory.innerHTML) return;
  try {
    const [title, html] = (await loadRecaps())[card.dataset.topicOf!];
    const hasOwnHint = maybe('.idea', card);
    theory.innerHTML = `<details ${hasOwnHint ? '' : 'open'}><summary>Short theory: ${escapeHtml(title)}</summary>${html}</details>`;
  } catch {
    theory.innerHTML =
      '<p class="empty">The theory did not load. Check your connection, then tap Hint again.</p>';
  }
}

/** Colours the chosen option and says if it is right. */
export function markChoice(card: HTMLElement, choice: number, isFinal = false) {
  const correct = choice === rightAnswer(card);
  optionsOf(card).forEach((option, i) => {
    if (i === choice && !correct) option.classList.add('wrong');
    setPressed(option, i === choice);
  });
  const verdict = $('.verdict', card);
  verdict.className = `verdict ${correct ? 'ok' : 'no'}`;
  if (correct) verdict.textContent = 'Correct.';
  else if (isFinal) verdict.textContent = `You chose option ${choice + 1}.`;
  else verdict.textContent = 'Not this one. Open the hint, then try again.';
}

/** Her own words under a question. They are collected on the notes page. */
function openNote(card: HTMLElement, focus = false) {
  const box = $('.mine', card);
  const id = card.dataset.q!;
  if (maybe('textarea', box)) return;
  box.innerHTML = '<label>My note<textarea rows="2" placeholder="In your own words"></textarea></label>';
  const field = $<HTMLTextAreaElement>('textarea', box);
  field.value = progress.qn[id]?.t || '';
  field.oninput = () => {
    if (field.value.trim()) progress.qn[id] = { t: field.value, s: card.dataset.topicOf! };
    else delete progress.qn[id];
    save();
  };
  if (focus) field.focus();
}

/** Shows what we know about a question: tried, saved, note. */
export function restoreCard(card: HTMLElement) {
  const id = card.dataset.q!;
  const answer = progress.q[id];
  if (progress.qn[id]) openNote(card);
  setPressed($('.save', card), Boolean(progress.saved[id]));
  card.classList.toggle('did', Boolean(answer));
  card.dataset.state = answer ? (answer.ok ? 'ok' : 'wrong') : 'new';
}

function tryOption(card: HTMLElement, choice: number) {
  const correct = choice === rightAnswer(card);
  if (!card.dataset.tried) {
    // Only the first try counts
    card.dataset.tried = '1';
    recordAnswer(card.dataset.q!, choice, correct);
    restoreCard(card);
  }
  markChoice(card, choice);
  if (correct) showSolution(card, true);
  card.dispatchEvent(new CustomEvent('tried', { bubbles: true }));
}

function startAgain(card: HTMLElement) {
  $('.verdict', card).textContent = '';
  delete card.dataset.tried;
  for (const option of optionsOf(card)) {
    option.classList.remove('wrong');
    option.removeAttribute('aria-pressed');
  }
}

function onClick(event: MouseEvent) {
  const card = closest(event, '.q');
  if (!card || card.closest('#quiz .exam')) return; // an exam has its own rules, see quiz/run.ts
  const id = card.dataset.q!;
  const solutionIsOpen = !$('.sol', card).hidden;
  const option = closest(event, '.opts button');

  if (option && !solutionIsOpen) tryOption(card, Number(option.dataset.i));
  else if (closest(event, '.write')) openNote(card, true);
  else if (closest(event, '.hint')) showHint(card, Boolean($('.theory', card).hidden));
  else if (closest(event, '.eye')) {
    if (solutionIsOpen) startAgain(card);
    showSolution(card, !solutionIsOpen);
  } else if (closest(event, '.save')) {
    toggleSaved(id);
    restoreCard(card);
    toast(progress.saved[id] ? 'Saved. Find it under Revise.' : 'Removed from saved.');
  } else if (closest(event, '.flag')) {
    progress.flags[id] = $('.ask', card).textContent!.trim().slice(0, 120);
    save();
    toast('Noted. The list is on the My progress page.');
  }
}

export function setUpQuestionCards() {
  document.addEventListener('click', onClick);
  $$('.q').forEach(restoreCard);
}
