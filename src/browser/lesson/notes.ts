// The notes box beside a lesson. On a laptop, selected text can go into it with one click.
import { $ } from '../dom.ts';
import { progress, save } from '../store.ts';

/** The selected text of the lesson. Formulas are taken as plain text. */
function selectedText(): string {
  const selection = getSelection();
  if (!selection?.rangeCount) return '';
  const range = selection.getRangeAt(0);
  const node = range.commonAncestorContainer;
  const element = node instanceof Element ? node : node.parentElement;
  if (!element?.closest('.prose, .sol, .theory')) return '';

  const copy = range.cloneContents();
  copy.querySelectorAll('.katex-html').forEach((drawn) => drawn.remove());
  copy.querySelectorAll('.katex-mathml').forEach((maths) => {
    maths.textContent = maths.querySelector('annotation')?.textContent || maths.textContent;
  });
  return copy
    .textContent!.replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n+/g, '\n')
    .trim();
}

export function setUpNotes(slug: string, wideScreen: MediaQueryList) {
  const field = $<HTMLTextAreaElement>('#note');
  const saveNote = () => {
    if (field.value) progress.notes[slug] = field.value;
    else delete progress.notes[slug];
    save();
  };
  field.value = progress.notes[slug] || '';
  field.oninput = saveNote;

  const addButton = document.createElement('button');
  addButton.type = 'button';
  addButton.className = 'pick';
  addButton.textContent = 'Add to my notes';
  addButton.hidden = true;
  document.body.append(addButton);

  document.addEventListener('mouseup', (event) => {
    if (!wideScreen.matches || event.target === addButton) return;
    // Wait until the browser has updated the selection
    setTimeout(() => {
      addButton.hidden = selectedText().length < 3;
      if (addButton.hidden) return;
      const place = getSelection()!.getRangeAt(0).getBoundingClientRect();
      addButton.style.left = `${place.left + place.width / 2 + scrollX}px`;
      addButton.style.top = `${place.top + scrollY - 46}px`;
    }, 0);
  });
  addButton.onmousedown = (event) => event.preventDefault(); // keeps the text selected
  addButton.onclick = () => {
    const text = selectedText();
    if (text) {
      const before = field.value ? `${field.value.trimEnd()}\n` : '';
      field.value = `${before}- ${text}\n`;
      saveNote();
      field.scrollTop = field.scrollHeight;
    }
    addButton.hidden = true;
    getSelection()!.removeAllRanges();
  };
}
