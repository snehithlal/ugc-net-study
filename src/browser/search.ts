// Search over lessons, questions and words. The index is made by src/pages/search.json.ts.
import { $, base, escapeHtml, plural } from './dom.ts';

export interface SearchEntry {
  /** Address inside the site. */
  url: string;
  title: string;
  section: string;
  text: string;
  /** The entry of a whole lesson: it comes first. */
  top?: 1;
}

const MAX_SHOWN = 40;
let index: SearchEntry[] | undefined;

/** Every word must be found. A hit in a title counts more than one in the text. 0: does not fit. */
function score(entry: SearchEntry, words: string[]): number {
  const title = entry.title.toLowerCase();
  const section = entry.section.toLowerCase();
  const text = entry.text.toLowerCase();
  let total = 0;
  for (const word of words) {
    const points =
      (title.includes(word) ? (entry.top ? 12 : 3) : 0) +
      (section.includes(word) ? 6 : 0) +
      (text.includes(word) ? 1 : 0);
    if (!points) return 0;
    total += points;
  }
  return total;
}

function resultHtml(entry: SearchEntry, firstWord: string): string {
  const from = Math.max(0, entry.text.toLowerCase().indexOf(firstWord) - 50);
  const excerpt = `${from ? '… ' : ''}${escapeHtml(entry.text.slice(from, from + 140))}`;
  return `<li><a href="${base}${entry.url}"><b>${escapeHtml(entry.title)}</b><small>${escapeHtml(entry.section)}</small><span>${excerpt}</span></a></li>`;
}

export function setUpSearch() {
  const field = $<HTMLInputElement>('#q');
  const list = $('#results');
  const count = $('#hits');

  async function search() {
    const words = field.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const address = words.length ? `?q=${encodeURIComponent(field.value)}` : location.pathname;
    history.replaceState(null, '', address);
    if (!words.length) {
      list.innerHTML = '';
      count.textContent = '';
      return;
    }
    try {
      index ??= (await fetch(`${base}search.json`).then((response) => response.json())) as SearchEntry[];
    } catch {
      count.textContent = 'Search did not load. Check your connection, then try again.';
      return;
    }
    const found = index
      .map((entry) => ({ entry, points: score(entry, words) }))
      .filter(({ points }) => points > 0)
      .sort((a, b) => b.points - a.points);
    const limited = found.length > MAX_SHOWN ? `, best ${MAX_SHOWN} shown` : '';
    count.textContent = found.length
      ? plural(found.length, 'result') + limited
      : 'Nothing found. Try a shorter or simpler word.';
    list.innerHTML = found
      .slice(0, MAX_SHOWN)
      .map(({ entry }) => resultHtml(entry, words[0]))
      .join('');
  }

  let waiting: number;
  field.oninput = () => {
    clearTimeout(waiting);
    waiting = window.setTimeout(search, 120);
  };
  field.value = new URLSearchParams(location.search).get('q') || '';
  search();
  field.focus();
}
