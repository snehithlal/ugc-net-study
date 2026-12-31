// The ten mock exams: the order of the questions, and the questions that are not in bank.json.
import { areaOf, topicBySlug, type Question } from '../data/index.ts';
import { mockQuestions, mocks } from '../data/mocks/index.ts';
import type { BankQuestion, MockData } from '../browser/data.ts';

const ids = (questions: Question[]) => questions.map((question) => question.id);

function forBrowser({ id, topic: slug, level, q, options, answer, hint, sol, tip }: Question): BankQuestion {
  const topic = topicBySlug[slug];
  const paper = topic.paper as 1 | 2;
  return {
    id,
    topic: slug,
    name: topic.title,
    area: areaOf(topic),
    paper,
    level,
    q,
    options,
    answer,
    hint,
    sol,
    tip,
  };
}

const data: MockData = {
  sets: mocks.map((mock) => ({ p1: ids(mock.paper1), p2: ids(mock.paper2) })),
  q: mockQuestions.map(forBrowser),
};
export const GET = () => Response.json(data);
