// The question files. They are large, so each one is loaded only when a page needs it.
import type { CardQuestion } from '../lib/question-card.ts';
import type { Word } from '../lib/mark-words.ts';
import type { SymbolTable } from '../lib/symbols.ts';
import { base } from './dom.ts';

export interface BankQuestion extends CardQuestion {
  /** The title of the lesson. */
  name: string;
  unit?: string;
  /** How results are grouped, for example "Unit 3: Network analysis". */
  area: string;
  paper: 1 | 2;
  /** 1 for a question from a past paper. */
  past?: 0 | 1;
  full?: boolean;
  /** Number questions of one kind. */
  group?: string;
}
export interface MockData {
  sets: { p1: string[]; p2: string[] }[];
  q: BankQuestion[];
}
export interface MeaningData {
  words: Word[];
  /** The unit of each lesson. */
  units: Record<string, string>;
  /** What each symbol means, for all lessons, one unit or one lesson. */
  meanings: SymbolTable;
  /** The HTML of each symbol. */
  drawn: Record<string, string>;
}
type Recaps = Record<string, [title: string, theory: string, shortcuts: string]>;

/** Loads a file once. After an error the next call tries again. */
function loadOnce<T>(file: string) {
  let loading: Promise<T> | null = null;
  return () =>
    (loading ??= fetch(base + file)
      .then((response) => {
        if (!response.ok) throw new Error(`${file}: ${response.status}`);
        return response.json() as Promise<T>;
      })
      .catch((error) => {
        loading = null;
        throw error;
      }));
}

/** All questions of the lessons and past papers. */
export const loadBank = loadOnce<BankQuestion[]>('bank.json');
/** The mock exams, and the questions that only they have. */
export const loadMocks = loadOnce<MockData>('mocks.json');
/** The short theory and the exam shortcuts of each lesson. */
export const loadRecaps = loadOnce<Recaps>('recap.json');

/** The word list and the symbols of the formulas. */
export const loadMeanings = loadOnce<MeaningData>('words.json');

/** Questions by id. Those of the mock exams are loaded only when one of them is asked for. */
export async function questionsById(ids: string[]): Promise<Map<string, BankQuestion>> {
  const questions = [...(await loadBank())];
  if (ids.some((id) => id.startsWith('mock-'))) questions.push(...(await loadMocks()).q);
  return new Map(questions.map((question) => [question.id, question]));
}

/** The questions with these ids, in this order. An id that no longer exists is left out. */
export async function questionsWithIds(ids: string[]): Promise<BankQuestion[]> {
  const byId = await questionsById(ids);
  return ids.flatMap((id) => byId.get(id) ?? []);
}
