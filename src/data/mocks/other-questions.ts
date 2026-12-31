// Number problems, direct questions from the lessons, and reading passages for the mock exams.
import { hash, pickFrom, randomFrom, shuffledValues, shuffleOptions } from '../../lib/random.ts';
import type { Problem } from '../../../content/electronic-science/generators/kit.ts';
import { generators, mockProblems, toHtml, wrongOptions } from '../questions.ts';
import { topicBySlug, topics } from '../topics.ts';
import type { Question } from '../types.ts';
import { addQuestion, leastUsedFirst, newQuestions } from './collection.ts';
import { passages, type Used } from './facts.ts';

interface ProblemInTurn extends Used {
  problem: Problem;
  key: string;
}
const inTurn = (problems: Problem[] | undefined, prefix: string): ProblemInTurn[] =>
  (problems ?? []).map((problem, i) => ({ problem, key: `${prefix}${i}`, uses: 0 }));

const problemsOf: Record<string, ProblemInTurn[]> = Object.fromEntries(
  topics.map(({ slug }) => [slug, [...inTurn(generators[slug], 'g'), ...inTurn(mockProblems[slug], 'm')]]),
);
export const hasProblems = (topic: string) => problemsOf[topic].length > 0;

const easyLast = (level: string) => Number(level === 'E');
const withoutTexSource = (html: string) => html.replace(/<annotation[\s\S]*?<\/annotation>/g, '');
const seen = new Set(topics.flatMap((topic) => topic.practice.map((question) => question.q)));

/** A number problem with values that no lesson and no other mock exam has. */
export function numberProblem(topic: string, seed: string): Question | null {
  const candidates = leastUsedFirst(problemsOf[topic], seed).sort(
    (a, b) => a.uses - b.uses || easyLast(a.problem.level) - easyLast(b.problem.level),
  );
  for (const candidate of candidates) {
    for (let attempt = 0; attempt < 60; attempt++) {
      const id = `${seed}-${candidate.key}-${attempt}`;
      const made = candidate.problem.make(pickFrom(randomFrom(id)));
      if (!made) continue;
      const wrong = wrongOptions(made.wrong, made.ans);
      const ready = toHtml({ q: made.q, options: [String(made.ans), ...wrong], sol: made.sol });
      if (wrong.length < 3 || new Set(ready.options).size < 4 || seen.has(ready.q)) continue;
      seen.add(ready.q);
      candidate.uses++;
      const question: Question = {
        id: `mock-${hash(topic + withoutTexSource(ready.q))}`,
        topic,
        level: candidate.problem.level,
        q: ready.q,
        ...shuffleOptions(ready.options, id),
        sol: ready.sol,
        hint: 'Write what is given, then choose the formula. Keep the units the same.',
      };
      newQuestions.push(question);
      return question;
    }
  }
  return null;
}

const usedFromLessons = new Set<string>();

/** A direct question from the lesson practice, harder ones first. Each is used in one exam only. */
export function lessonQuestion(topic: string, seed: string): Question | null {
  const free = topicBySlug[topic].practice.filter((q) => !q.group && !usedFromLessons.has(q.id));
  const [question] = shuffledValues(free, seed).sort((a, b) => easyLast(a.level) - easyLast(b.level));
  if (!question) return null;
  usedFromLessons.add(question.id);
  return question;
}

/** Five questions about one text. */
export function passageQuestions(index: number): Question[] {
  const passage = passages[index];
  const text = `<div class="passage"><b>Read the passage.</b> ${passage.text}</div>`;
  return passage.questions.map((question, i) =>
    addQuestion({
      topic: 'comprehension',
      q: text + question.q,
      ...shuffleOptions(question.options, passage.title + i),
      solution: [question.explanation],
      hint: 'Go back to the passage and find the sentence. The answer must stand there, not only in your head.',
    }),
  );
}
