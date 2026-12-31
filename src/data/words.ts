// The word list. The first use of a word in a lesson gets a dotted line, and a tap shows its meaning.
import { readIfThere } from './files.ts';
import { unitOfTopic } from './syllabus.ts';

export interface Word {
  word: string;
  /** All spellings that are marked in the lessons. */
  forms: string[];
  meaning: string;
  /** The lesson that explains it. */
  slug: string;
  /** Units where it may be marked, for example "u4 u9". "!slug" means: not in that lesson. Empty: everywhere. */
  scope: string[];
}

/** words.txt: "word, other form | meaning | lesson | scope" */
export const words: Word[] = readIfThere('words.txt')
  .split('\n')
  .filter((line) => line.trim() && !line.startsWith('#'))
  .map((line) => {
    const [names, meaning, slug, scope = ''] = line.split(' | ').map((part) => part.trim());
    if (!meaning || !slug) throw new Error(`Bad word: ${line}`);
    const forms = names.split(',').map((form) => form.trim());
    return { word: forms[0], forms, meaning, slug, scope: scope.split(' ').filter(Boolean) };
  });

/** The place of a word on the word list page. */
export const wordId = (word: Word) => 'w-' + word.word.toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const wordTitle = (word: Word) => word.word[0].toUpperCase() + word.word.slice(1);

const escapeAttribute = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const unitId = (slug: string) => unitOfTopic[slug]?.id;

function mayMark(word: Word, slug: string): boolean {
  const unit = unitId(slug);
  const allowed = word.scope.filter((name) => !name.startsWith('!'));
  return (
    word.slug !== slug &&
    (unitId(word.slug) === 'p1') === (unit === 'p1') &&
    !word.scope.includes('!' + slug) &&
    (!allowed.length || allowed.includes(unit))
  );
}

/** Words are never marked inside links, headings, code, drawings, tables heads or maths. */
const isClosedTo = (tag: string) =>
  /^<(a|h[1-6]|code|pre|svg|figure|summary|button|th|annotation)\b/.test(tag) ||
  /class="(katex|eqs)/.test(tag);
const hasNoEnd = (tag: string) => /\/>$|^<(br|hr|img|input|wbr)\b|^<!/.test(tag);

export function markWords(html: string, slug: string): string {
  const fitting = words.filter((word) => mayMark(word, slug));
  if (!fitting.length) return html;

  const byForm = new Map(
    fitting.flatMap((word) => word.forms.map((form) => [form.toLowerCase(), { word, form }] as const)),
  );
  const longestFirst = [...byForm.keys()]
    .sort((a, b) => b.length - a.length)
    .map((form) => form.replace(/[-]/g, '\\-'));
  const anyWord = new RegExp(`(?<![\\w-])(${longestFirst.join('|')})(?![\\w-])`, 'gi');
  const marked = new Set<string>();
  const openTags: boolean[] = []; // for each open tag: are we in a closed area?

  return html.replace(/<[^>]+>|[^<]+/g, (piece) => {
    const closed = openTags.at(-1) === true;
    if (piece[0] === '<') {
      if (piece[1] === '/') openTags.pop();
      else if (!hasNoEnd(piece)) openTags.push(isClosedTo(piece) || closed);
      return piece;
    }
    if (closed) return piece;
    return piece.replace(anyWord, (found) => {
      const { word, form } = byForm.get(found.toLowerCase())!;
      const isAbbreviation = /[A-Z]{2}/.test(form);
      if (marked.has(word.word) || (isAbbreviation && found !== form)) return found;
      marked.add(word.word);
      const data = `data-m="${escapeAttribute(word.meaning)}" data-w="${escapeAttribute(word.word)}" data-l="${word.slug}"`;
      return `<span class="wd" role="button" tabindex="0" ${data}>${found}</span>`;
    });
  });
}
