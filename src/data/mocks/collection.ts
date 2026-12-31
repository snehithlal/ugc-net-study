// Collects the questions that exist only in the mock exams.
import { hash } from '../../lib/random.ts';
import { shuffledValues } from '../../lib/random.ts';
import { toHtml } from '../questions.ts';
import { layoutStatements } from '../statements.ts';
import type { Question } from '../types.ts';
import type { Used } from './facts.ts';

export const LETTERS = ['A', 'B', 'C', 'D', 'E'];
export const ROMAN = ['I', 'II', 'III', 'IV'];

export const newQuestions: Question[] = [];

interface Draft {
  topic: string;
  q: string;
  options: string[];
  answer: number;
  /** One step in each item. */
  solution: string[];
  hint: string;
}

/** The id comes from the text, so the same question always has the same id. */
export function addQuestion({ topic, q, options, answer, solution, hint }: Draft): Question {
  const id = `mock-${hash(topic + q + options.join('|'))}`;
  const known = newQuestions.find((question) => question.id === id);
  if (known) return known;
  const ready = toHtml({
    id,
    topic,
    level: 'M' as const,
    q,
    options,
    answer,
    sol: solution.join('\n'),
    hint,
  });
  const question = { ...ready, q: layoutStatements(ready.q) };
  newQuestions.push(question);
  return question;
}

/* Facts take turns: first those that this exam has not used yet, then those that were used least. */
let currentExam = 0;
export const startExam = (no: number) => {
  currentExam = no;
};
export const use = (fact: Used) => {
  fact.uses++;
  fact.lastExam = currentExam;
};
const usedNow = (fact: Used) => Number(fact.lastExam === currentExam);
export const leastUsedFirst = <T extends Used>(facts: T[], seed: string): T[] =>
  shuffledValues(facts, seed).sort((a, b) => usedNow(a) - usedNow(b) || a.uses - b.uses);
