// The word list. How words are marked in a text: src/lib/mark-words.ts
import { makeWordMarker, type Word } from '../lib/mark-words.ts';
import { readIfThere } from './files.ts';
import { unitOfTopic } from './syllabus.ts';

export type { Word };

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
export const wordId = (word: Word) =>
  `w-${word.word.toLowerCase().replace(/[^a-z0-9₀-₉]+/g, '-')}-${word.slug}`;
export const wordTitle = (word: Word) => word.word[0].toUpperCase() + word.word.slice(1);

/** The unit of each lesson, for the browser too. */
export const unitIds: Record<string, string> = Object.fromEntries(
  Object.entries(unitOfTopic).map(([slug, unit]) => [slug, unit.id]),
);
/** Marks the words of the list in a lesson. */
export const markWords = makeWordMarker(words, unitIds);
