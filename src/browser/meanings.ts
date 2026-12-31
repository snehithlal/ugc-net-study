// Tap a word with a dotted line, or a formula: the meaning opens near it, or at the bottom on a phone.
// The words of a lesson are marked while the site is built. The symbols come from symbols.txt.
import { makeWordMarker } from '../lib/mark-words.ts';
import { explainFormula } from '../lib/symbols.ts';
import { loadMeanings } from './data.ts';
import { $, $$, closest, escapeHtml, lessonUrl, maybe } from './dom.ts';

const PHONE = 640; // px
const GAP = 8;
const MOST_LETTERS = 9;

/** The TeX that a drawn formula was made from. */
const texOf = (formula: HTMLElement) =>
  $$('annotation', formula)
    .map((element) => element.textContent)
    .join(' , ');
/** The lesson that a word or formula belongs to. It decides what a letter means. */
const lessonOf = (element: HTMLElement) =>
  element.closest<HTMLElement>('[data-topic-of]')?.dataset.topicOf ??
  element.closest<HTMLElement>('[data-slug]')?.dataset.slug ??
  '';

function wordHtml(word: HTMLElement): string {
  const { w: name, m: meaning, l: lesson } = word.dataset as Record<string, string>;
  const isHere = maybe('.topic')?.dataset.slug === lesson;
  const link = isHere ? '' : `<a href="${lessonUrl(lesson)}">Read the lesson about it</a>`;
  return `<b>${escapeHtml(name[0].toUpperCase() + name.slice(1))}</b><p>${escapeHtml(meaning)}</p>${link}`;
}

/** One row for each letter of the formulas, for example "R: resistance, in ohms". */
async function letterRows(tex: string, slug: string, limit = Infinity): Promise<string> {
  const { units, meanings, drawn } = await loadMeanings();
  const { found } = explainFormula(tex, [meanings[slug], meanings[units[slug]], meanings.all]);
  return found
    .slice(0, limit)
    .map(({ symbols, meaning }) => {
      const signs = symbols.map((symbol) => drawn[symbol] ?? numbered(symbol, drawn)).join(', ');
      return `<div><dt>${signs}</dt><dd>${meaning}</dd></div>`;
    })
    .join('');
}

async function formulaHtml(formula: HTMLElement): Promise<string> {
  const rows = await letterRows(texOf(formula), lessonOf(formula));
  return rows && `<b>What the letters mean</b><dl class="symbols">${rows}</dl>`;
}

/** Below the steps of a solution: the letters of its formulas. */
async function listLettersIn(card: HTMLElement) {
  const tex = $$('.sol ol, .sol > p:not(.tip)', card).map(texOf).filter(Boolean).join(' , ');
  const rows = /[=\\]/.test(tex) ? await letterRows(tex, card.dataset.topicOf!, MOST_LETTERS) : '';
  if (rows)
    (maybe('.sol .tip', card) ?? $('.ans', card)).insertAdjacentHTML(
      'afterend',
      `<div class="letters"><b>What the letters mean</b><dl>${rows}</dl></div>`,
    );
}

/** R_12 has no drawing of its own: draw R and write the number below. */
function numbered(symbol: string, drawn: Record<string, string>): string {
  const [letter, number = ''] = symbol.split('_');
  return `${drawn[letter] ?? escapeHtml(letter)}<sub>${escapeHtml(number.replace(/[{}]/g, ''))}</sub>`;
}

/** In a question, words are marked only when she asks for help. */
export async function markWordsIn(card: HTMLElement) {
  if (card.dataset.marked) return;
  card.dataset.marked = '1';
  try {
    const { words, units } = await loadMeanings();
    markWords ??= makeWordMarker(words, units);
    for (const text of $$('.ask, .idea, .sol ol, .sol > p:not(.fine):not(.tip)', card))
      text.innerHTML = markWords(text.innerHTML, card.dataset.topicOf!);
    await listLettersIn(card);
  } catch {
    delete card.dataset.marked; // no connection: try again with the next tap
  }
}
let markWords: ReturnType<typeof makeWordMarker> | undefined;

export function setUpMeanings() {
  const box = document.createElement('div');
  box.id = 'wordbox';
  box.hidden = true;
  box.setAttribute('role', 'status');
  document.body.append(box);
  let opened: HTMLElement | null = null;

  function close() {
    box.hidden = true;
    opened?.classList.remove('on');
    opened = null;
  }

  function placeNear(element: HTMLElement) {
    const isPhone = innerWidth < PHONE;
    box.classList.toggle('sheetbox', isPhone);
    if (isPhone) {
      box.style.cssText = '';
      return;
    }
    const line = element.getClientRects()[0]; // a word can be broken over two lines
    const { bottom } = element.getBoundingClientRect();
    const furthestRight = document.documentElement.clientWidth - box.offsetWidth - 12;
    const left = Math.min(Math.max(12, line.left - 12), furthestRight);
    const needsRoomAbove = bottom + box.offsetHeight + 90 > innerHeight && line.top > box.offsetHeight + GAP;
    const top = needsRoomAbove ? line.top - box.offsetHeight - GAP : bottom + GAP;
    box.style.left = `${left + scrollX}px`;
    box.style.top = `${top + scrollY}px`;
  }

  async function toggle(element: HTMLElement) {
    if (opened === element) return close();
    close();
    opened = element;
    const isWord = element.classList.contains('wd');
    const html = isWord
      ? wordHtml(element)
      : await formulaHtml(element).catch(() => '<p>The meanings did not load. Check your connection.</p>');
    if (opened !== element || !html) return;
    element.classList.add('on');
    box.innerHTML = `<button type="button" aria-label="Close">×</button>${html}`;
    box.hidden = false;
    box.scrollTop = 0;
    placeNear(element);
  }

  /** The word or formula under the finger. Formulas on buttons and hidden formulas do not count. */
  function target(event: Event): HTMLElement | null {
    const word = closest(event, '.wd');
    if (word) return word;
    const formula = closest(event, '.katex-display') ?? closest(event, '.katex');
    return formula?.closest('button, summary, a, #wordbox, .covered, .plain') ? null : formula;
  }

  document.addEventListener('click', (event) => {
    const element = target(event);
    const isSelecting = getSelection()!.toString().length >= 2;
    if (element) {
      if (!isSelecting) toggle(element);
    } else if (!closest(event, '#wordbox') || closest(event, '#wordbox button')) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
    const element = closest(event, '.wd, .katex-display');
    if (!element || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    toggle(element);
  });
  for (const formula of $$('.prose .katex-display:not(.plain)')) {
    formula.tabIndex = 0;
    formula.setAttribute('role', 'button');
  }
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
