// Gives words of the word list a dotted line. A tap shows the meaning, see src/browser/meanings.ts.
// Used for the lessons while the site is built, and for questions in the browser.

export interface Word {
  word: string;
  /** All spellings that are marked. */
  forms: string[];
  meaning: string;
  /** The lesson that explains it. */
  slug: string;
  /** Units where it may be marked, for example "u4 u9". "!slug" means: not in that lesson. Empty: everywhere. */
  scope: string[];
}

const escapeAttribute = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const escapeRegExp = (text: string) => text.replace(/[-.*+?^${}()|[\]\\/]/g, '\\$&');

/** In HTML an apostrophe can be written in three ways. */
const APOSTROPHE = "(?:'|’|&#39;)";
const plain = (text: string) => text.replace(/&#39;|’/g, "'");

/** Words are never marked inside links, headings, code, drawings, tables heads or maths. */
const isClosedTo = (tag: string) =>
  /^<(a|h[1-6]|code|pre|svg|figure|summary|button|th|annotation)\b/.test(tag) ||
  /class="(katex|eqs|wd)/.test(tag);
const hasNoEnd = (tag: string) => /\/>$|^<(br|hr|img|input|wbr)\b|^<!/.test(tag);
/** "SEM", "GaAs", "SiO₂" and "Si" must be written exactly like this. */
const isShortForm = (form: string) => /[A-Z].*[A-Z\d₀-₉]|^[A-Z][a-z]$/.test(form);

interface Finder {
  byForm: Map<string, { word: Word; form: string }[]>;
  anyWord: RegExp;
}

export function makeWordMarker(words: Word[], unitIds: Record<string, string>) {
  const finders = new Map<string, Finder>();

  function mayMark(word: Word, slug: string): boolean {
    const unit = unitIds[slug];
    const allowed = word.scope.filter((name) => !name.startsWith('!') && name !== '*');
    return (
      (unitIds[word.slug] === 'p1') === (unit === 'p1') &&
      !word.scope.includes('!' + slug) &&
      (!allowed.length || allowed.includes(unit))
    );
  }

  function finderFor(slug: string): Finder {
    const byForm: Finder['byForm'] = new Map();
    for (const word of words.filter((entry) => mayMark(entry, slug)))
      for (const form of word.forms) {
        const key = plain(form).toLowerCase();
        byForm.set(key, [...(byForm.get(key) ?? []), { word, form }]);
      }
    const longestFirst = [...byForm.keys()]
      .sort((a, b) => b.length - a.length)
      .map((form) => escapeRegExp(form).replace(/'/g, APOSTROPHE));
    return { byForm, anyWord: new RegExp(`(?<![\\w₀-₉-])(${longestFirst.join('|')})(?![\\w₀-₉-])`, 'gi') };
  }

  /** Marks the first use of each word on each screen. A heading starts a new screen. */
  return function markWords(html: string, slug: string): string {
    if (!finders.has(slug)) finders.set(slug, finderFor(slug));
    const { byForm, anyWord } = finders.get(slug)!;
    if (!byForm.size) return html;
    const marked = new Set<Word>();
    const openTags: boolean[] = []; // for each open tag: are we in a closed area?

    return html.replace(/<[^>]+>|[^<]+/g, (piece) => {
      const closed = openTags.at(-1) === true;
      if (piece[0] === '<') {
        if (/^<h2\b/.test(piece)) marked.clear();
        if (piece[1] === '/') openTags.pop();
        else if (!hasNoEnd(piece)) openTags.push(isClosedTo(piece) || closed);
        return piece;
      }
      if (closed) return piece;
      return piece.replace(anyWord, (found) => {
        const fits = byForm
          .get(plain(found).toLowerCase())!
          .find(({ form }) => !isShortForm(form) || plain(found) === form);
        if (!fits || marked.has(fits.word)) return found;
        const { word } = fits;
        marked.add(word);
        const data = `data-m="${escapeAttribute(word.meaning)}" data-w="${escapeAttribute(word.word)}" data-l="${word.slug}"`;
        return `<span class="wd" role="button" tabindex="0" ${data}>${found}</span>`;
      });
    });
  };
}
