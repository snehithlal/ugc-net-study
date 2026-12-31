// Every question of the lessons and past papers, for quizzes and revision. Loaded only by the pages that need it.
import { areaOf, topics, type PastQuestion, type Question, type Topic } from '../data/index.ts';
import type { BankQuestion } from '../browser/data.ts';

const forBrowser = (topic: Topic, question: Question & Partial<PastQuestion>): BankQuestion => ({
  id: question.id,
  topic: question.topic,
  name: topic.title,
  unit: topic.unit,
  area: areaOf(topic),
  paper: topic.paper as 1 | 2,
  past: question.paper ? 1 : 0,
  full: Boolean(topic.lesson),
  level: question.level,
  group: question.group,
  q: question.q,
  options: question.options,
  answer: question.answer,
  hint: question.hint,
  sol: question.sol,
  tip: question.tip,
  source: question.source,
});

export const GET = () =>
  Response.json(
    topics.flatMap((topic) =>
      [...topic.practice, ...topic.past].map((question) => forBrowser(topic, question)),
    ),
  );
