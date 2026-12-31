// Tap a word with a dotted line: its meaning opens near it, or at the bottom on a phone.
// The words are marked while the site is built, see src/data/words.ts.
import { $, $$, closest, escapeHtml, lessonUrl, maybe } from './dom.ts';

const PHONE = 640; // px
const GAP = 8;

export function setUpWordMeanings() {
  if (!maybe('.wd')) return;
  const box = document.createElement('div');
  box.id = 'wordbox';
  box.hidden = true;
  box.setAttribute('role', 'status');
  document.body.append(box);
  let openWord: HTMLElement | null = null;

  function close() {
    box.hidden = true;
    openWord?.classList.remove('on');
    openWord = null;
  }

  function placeNear(word: HTMLElement) {
    const isPhone = innerWidth < PHONE;
    box.classList.toggle('sheetbox', isPhone);
    if (isPhone) {
      box.style.cssText = '';
      return;
    }
    const line = word.getClientRects()[0]; // a word can be broken over two lines
    const furthestRight = document.documentElement.clientWidth - box.offsetWidth - 12;
    const left = Math.min(Math.max(12, line.left - 12), furthestRight);
    const needsRoomAbove = line.bottom + box.offsetHeight + 90 > innerHeight;
    const top = needsRoomAbove ? line.top - box.offsetHeight - GAP : line.bottom + GAP;
    box.style.left = `${left + scrollX}px`;
    box.style.top = `${top + scrollY}px`;
  }

  function toggle(word: HTMLElement) {
    if (openWord === word) return close();
    close();
    openWord = word;
    word.classList.add('on');
    const { w: name, m: meaning, l: lesson } = word.dataset as Record<string, string>;
    box.innerHTML =
      `<button type="button" aria-label="Close">×</button><b>${escapeHtml(name[0].toUpperCase() + name.slice(1))}</b>` +
      `<p>${escapeHtml(meaning)}</p><a href="${lessonUrl(lesson)}">Read the lesson about it</a>`;
    box.hidden = false;
    placeNear(word);
  }

  document.addEventListener('click', (event) => {
    const word = closest(event, '.wd');
    const isSelecting = getSelection()!.toString().length >= 2;
    if (word) {
      if (!isSelecting) toggle(word);
    } else if (!closest(event, '#wordbox') || closest(event, '#wordbox button')) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
    const word = closest(event, '.wd');
    if (!word || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    toggle(word);
  });
}

/** The search field of the word list page. */
export function setUpWordFilter() {
  const field = maybe<HTMLInputElement>('#wfilter');
  if (!field) return;
  const rows = $$('.words > div');
  field.oninput = () => {
    const text = field.value.toLowerCase().trim();
    for (const row of rows) row.hidden = !row.dataset.find!.includes(text);
    $('#nofind').hidden = rows.some((row) => !row.hidden);
  };
}
