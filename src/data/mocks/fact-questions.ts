// Makes exam questions from the facts: which statements, not correct, two statements, match and arrange.
import { randomFrom, randomIndex, shuffle, shuffledValues, shuffleOptions } from '../../lib/random.ts';
import { topicBySlug } from '../topics.ts';
import type { Question } from '../types.ts';
import { addQuestion, leastUsedFirst, LETTERS, ROMAN, use } from './collection.ts';
import { facts, type Statement } from './facts.ts';

/** Makes one question about a topic. The seed decides which one. Null: nothing is left. */
export type QuestionMaker = (topic: string, seed: string) => Question | null;

const andList = (items: string[]) =>
  items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`;

function swap<T>(list: T[], i: number, j: number) {
  [list[i], list[j]] = [list[j], list[i]];
}

const COMBINATIONS = ['AB', 'AC', 'AD', 'BC', 'BD', 'CD', 'ABC', 'ABD', 'ACD', 'BCD'];

/** Four statements. Which two or three are correct? */
export function whichAreCorrect(topic: string, seed: string): Question {
  const { right, wrong } = facts[topic];
  const rightCount = randomFrom(seed)() < 0.5 ? 2 : 3;
  const chosen = shuffledValues(
    [
      ...leastUsedFirst(right, seed).slice(0, rightCount),
      ...leastUsedFirst(wrong, seed + 'n').slice(0, 4 - rightCount),
    ],
    seed + 'm',
  );
  chosen.forEach(use);

  const answer = chosen.map((fact, i) => (fact.correct ? LETTERS[i] : '')).join('');
  const others = COMBINATIONS.filter((option) => option !== answer);
  const distance = (option: string) => Math.abs(option.length - answer.length);
  const near = shuffledValues(others, seed + 'o')
    .sort((a, b) => distance(a) - distance(b))
    .slice(0, 3);
  const options = [answer, ...near].sort((a, b) => a.length - b.length || (a < b ? -1 : 1));

  return addQuestion({
    topic,
    q: `Which statements are correct? ${chosen.map((fact, i) => `(${LETTERS[i]}) ${fact.text}`).join(' ')}`,
    options: options.map((option) => `${andList([...option])} only`),
    answer: options.indexOf(answer),
    solution: [
      ...chosen.map(
        (fact, i) => `(${LETTERS[i]}) is ${fact.correct ? 'correct.' : `wrong: ${fact.correction}.`}`,
      ),
      `So ${andList([...answer])}.`,
    ],
    hint: 'Judge each sentence alone. One sentence that you know for sure removes two options.',
  });
}

/** One wrong statement among three right ones. */
export function whichIsWrong(topic: string, seed: string): Question {
  const wrong = leastUsedFirst(facts[topic].wrong, seed)[0];
  const right = leastUsedFirst(facts[topic].right, seed).slice(0, 3);
  [wrong, ...right].forEach(use);
  return addQuestion({
    topic,
    q: `Which statement about "${topicBySlug[topic].title}" is NOT correct?`,
    ...shuffleOptions(
      [wrong, ...right].map((fact) => fact.text),
      seed,
    ),
    solution: [
      `This sentence is wrong: ${wrong.correction}.`,
      'The other three are correct. Read them once more, they are worth remembering.',
    ],
    hint: 'Look for the one wrong sentence. Three are true.',
  });
}

/** Statement I and statement II: which of them are correct? */
export function twoStatements(topic: string, seed: string): Question {
  const { right, wrong } = facts[topic];
  const random = randomFrom(seed);
  const side = () => (random() < 0.5 ? right : wrong);
  const first = leastUsedFirst(side(), seed)[0];
  use(first);
  const second = leastUsedFirst(side(), seed + '2').find((fact) => fact !== first)!;
  use(second);

  const answer = first.correct ? (second.correct ? 0 : 2) : second.correct ? 3 : 1;
  const verdict = (fact: Statement) => (fact.correct ? 'correct' : `wrong: ${fact.correction}`);
  return addQuestion({
    topic,
    q: `Statement I: ${first.text}.<br>Statement II: ${second.text}.`,
    options: [
      'Both statements are correct',
      'Both statements are wrong',
      'I is correct, II is wrong',
      'I is wrong, II is correct',
    ],
    answer,
    solution: [first, second].map((fact, i) => `Statement ${ROMAN[i]} is ${verdict(fact)}.`),
    hint: 'Judge the two sentences one after the other.',
  });
}

/** Four different options: the right one, and copies of it with some items changed round. */
function mixedUpOptions<T>(
  right: T[],
  show: (items: T[]) => string,
  seed: string,
  secondSwap: number,
): string[] {
  const options = new Set([show(right)]);
  const random = randomFrom(seed);
  const place = () => randomIndex(random, right.length);
  while (options.size < 4) {
    const copy = [...right];
    const i = place();
    const j = place();
    if (i === j) continue;
    swap(copy, i, j);
    if (secondSwap && random() < secondSwap) swap(copy, place(), place());
    options.add(show(copy));
  }
  return [...options];
}

export function match(topic: string, seed: string): Question {
  const fact = leastUsedFirst(facts[topic].matching, seed)[0];
  const pairs = shuffledValues(fact.pairs, `${fact.title}${fact.uses++}`).slice(0, 4);
  const rightSide = shuffle(
    pairs.map(([, right]) => right),
    seed,
  );
  const code = pairs.map((_, i) => rightSide.findIndex((item) => item.from === i));
  const show = (codes: number[]) => codes.map((place, i) => `${LETTERS[i]}-${ROMAN[place]}`).join(', ');

  const left = pairs.map(([text], i) => `(${LETTERS[i]}) ${text}`).join(' ');
  const right = rightSide.map((item, i) => `(${ROMAN[i]}) ${item.value}`).join(' ');
  return addQuestion({
    topic,
    q: `${fact.title}: ${left} with ${right}`,
    ...shuffleOptions(mixedUpOptions(code, show, seed + 'c', 0.6), seed + 'o'),
    solution: pairs.map(([a, b], i) => `${LETTERS[i]}-${ROMAN[code[i]]}: ${a} goes with ${b}.`),
    hint: 'Start with the pair that you know for sure. It often leaves only one or two options.',
  });
}

export function arrange(topic: string, seed: string): Question {
  const fact = leastUsedFirst(facts[topic].ordering, seed)[0];
  const kept = shuffle(fact.items, `${fact.title}${fact.uses++}`)
    .slice(0, 4)
    .sort((a, b) => a.from - b.from)
    .map((item) => item.value);
  const shown = shuffle(kept, seed);
  const right = kept.map((_, i) => LETTERS[shown.findIndex((item) => item.from === i)]);
  const show = (letters: string[]) => letters.join(', ');
  const options = mixedUpOptions(right, show, seed + 'c', kept.length > 3 ? 0.5 : 0);
  const fullList = kept.length === fact.items.length ? '' : `The full list is: ${fact.items.join(', ')}. `;

  return addQuestion({
    topic,
    q: `${fact.title}: ${shown.map((item, i) => `(${LETTERS[i]}) ${item.value}`).join(' ')}`,
    ...shuffleOptions(options, seed + 'o'),
    solution: [
      `The right order: ${right.map((letter, i) => `${letter} (${kept[i]})`).join(', ')}.`,
      `${fullList}Remember: ${fact.note}.`,
    ],
    hint: 'Find the first or the last one. That usually removes two options.',
  });
}
