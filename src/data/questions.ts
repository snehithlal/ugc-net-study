// Practice questions: written ones from questions/<topic>.txt and number problems from generators/.
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import type { ProblemSet } from '../../content/electronic-science/generators/kit.ts';
import { inline, solutionStep } from '../lib/markdown.ts';
import { hash, pickFrom, randomFrom, shuffleOptions } from '../lib/random.ts';
import { readIfThere, subjectFolder } from './files.ts';
import type { Level, Question, RawQuestion } from './types.ts';

const generatorFile = pathToFileURL(path.join(subjectFolder, 'generators', 'index.ts')).href;
export const { generators, mockProblems } = (await import(/* @vite-ignore */ generatorFile)) as {
  generators: ProblemSet;
  mockProblems: ProblemSet;
};

const EASY_FIRST: Record<Level, number> = { E: 0, M: 1, H: 2 };
const TRIES = 400;

/** Turns the texts of a question into HTML. */
export function toHtml<T extends { q: string; options: string[]; hint?: string; sol: string }>(raw: T) {
  const lines = raw.sol.split('\n').map((line) => line.trim());
  return {
    ...raw,
    // "a 8086" in a question becomes "an 8086"
    q: inline(raw.q.replace(/\b([Aa]) (?=(8|11|18|80)\b)/g, '$1n ')),
    options: raw.options.map(inline),
    hint: raw.hint && inline(raw.hint),
    sol: lines.filter(Boolean).map(solutionStep),
  };
}

/**
 * The format of a question file:
 *   ? E|M|H question      (easy, medium, hard)
 *   + right option
 *   - wrong option        (three of them)
 *   ~ hint                (may be left out: the idea to use)
 *   = solution            (one step on each line)
 */
const QUESTION = /^\? ([EMH]) ([\s\S]*?)\n\+ (.*)\n- (.*)\n- (.*)\n- (.*)\n(?:~ (.*)\n)?= ([\s\S]*)$/;

function parseQuestions(text: string, topic: string): RawQuestion[] {
  const parts = text.split(/^(?=\? )/m).filter((block) => block.startsWith('? '));
  return parts.map((block) => {
    const match = block.match(QUESTION);
    if (!match) throw new Error(`Bad question in ${topic}: ${block.slice(0, 90)}`);
    const [, level, question, right, wrong1, wrong2, wrong3, hint, solution] = match;
    const id = `${topic}-${hash(question)}`;
    return {
      id,
      topic,
      level: level as Level,
      q: question.trim(),
      ...shuffleOptions([right, wrong1, wrong2, wrong3], id),
      hint,
      sol: solution.trim(),
    };
  });
}

/** "P = V²/R = 100/5 = 20 W" in one line becomes three steps: formula, numbers, answer. */
function slowly(solution: string): string {
  return solution
    .split('\n')
    .map((line) => {
      const parts = line.split(' = ');
      const [left, formula, numbers, answer] = parts;
      const isOneCalculation = parts.length === 4 && !/[;:]|\. |, /.test(left + formula + numbers);
      if (!isOneCalculation || !/[a-zA-Zα-ωΑ-Ω]/.test(formula)) return line;
      return `Formula: ${left} = ${formula}.\nPut in the numbers: ${numbers}.\nSo ${left} = ${answer}`;
    })
    .join('\n');
}

/** The number problems of a topic: the same method, fresh values, and the answer computed by code. */
function makeProblems(topic: string): RawQuestion[] {
  const questions: RawQuestion[] = [];
  for (const [index, problem] of (generators[topic] ?? []).entries()) {
    const group = `${topic}-g${index}`;
    const seen = new Set<string>();
    for (let attempt = 1; seen.size < (problem.count || 5) && attempt <= TRIES; attempt++) {
      const id = `${group}-${attempt}`;
      const made = problem.make(pickFrom(randomFrom(id)));
      if (!made) continue;
      const wrong = wrongOptions(made.wrong, made.ans);
      if (wrong.length < 3 || seen.has(made.q)) continue;
      seen.add(made.q);
      const options = shuffleOptions([String(made.ans), ...wrong], id);
      questions.push({
        id,
        topic,
        level: problem.level,
        group,
        q: made.q,
        ...options,
        sol: slowly(made.sol),
      });
    }
  }
  return questions;
}

/** Three different wrong options, none of them equal to the right one. */
export const wrongOptions = (candidates: readonly (string | number)[], right: string | number) =>
  [...new Set(candidates.map(String))].filter((option) => option !== String(right)).slice(0, 3);

export const practiceFor = (topic: string): Question[] =>
  [...parseQuestions(readIfThere('questions', `${topic}.txt`), topic), ...makeProblems(topic)]
    .map(toHtml)
    .sort((a, b) => EASY_FIRST[a.level] - EASY_FIRST[b.level]);
