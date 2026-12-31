// Builds the ten full mock exams.
// The mix of question kinds copies the last three real papers. Paper 2 has about 14 "arrange", 15 "match",
// 20 "which statements", 27 number and 24 direct questions, and always ten from each unit.
// The same content files always give the same exams, so that scores can be compared.
import { shuffledValues } from '../../lib/random.ts';
import { units } from '../syllabus.ts';
import { topics } from '../topics.ts';
import type { Question } from '../types.ts';
import { newQuestions, startExam } from './collection.ts';
import {
  arrange,
  match,
  twoStatements,
  whichAreCorrect,
  whichIsWrong,
  type QuestionMaker,
} from './fact-questions.ts';
import { hasMocks } from './facts.ts';
import { hasProblems, lessonQuestion, numberProblem, passageQuestions } from './other-questions.ts';
import { tableQuestions } from './table-questions.ts';

export const MOCK_COUNT = 10;

export interface MockExam {
  no: number;
  paper1: Question[];
  paper2: Question[];
}

// How many questions of each kind a unit gives. The exams go through these lists in turn.
const ARRANGE = [1, 1, 2, 1, 2, 1, 2, 1, 2, 1];
const MATCH = [2, 1, 1, 2, 1, 2, 1, 2, 1, 2];
const NUMBERS = [2, 3, 3, 3, 3, 3, 2, 3, 2, 3];
const PER_UNIT = 10;
const STATEMENTS = 2;

type Counts = Record<string, number>;
const usedOverall: Counts = {}; // over all exams

/** Takes questions from the topics that had the fewest so far. */
function draw(
  slugs: string[],
  make: QuestionMaker,
  count: number,
  seed: string,
  usedHere: Counts,
  isPossible: (slug: string) => boolean = () => true,
): Question[] {
  const questions: Question[] = [];
  for (let attempt = 0; questions.length < count && attempt < 60; attempt++) {
    const [slug] = shuffledValues(slugs.filter(isPossible), `${seed}${attempt}`).sort(
      (a, b) => (usedHere[a] || 0) - (usedHere[b] || 0) || (usedOverall[a] || 0) - (usedOverall[b] || 0),
    );
    const question = make(slug, `${seed}-${attempt}-${slug}`);
    usedHere[slug] = (usedHere[slug] || 0) + (question ? 1 : 0.5);
    if (question && !questions.includes(question)) {
      questions.push(question);
      usedOverall[slug] = (usedOverall[slug] || 0) + 1;
    }
  }
  return questions;
}

function buildPaper2(index: number, seed: string): Question[] {
  const direct: Question[] = [];
  const statements: Question[] = [];
  const matching: Question[] = [];
  const ordering: Question[] = [];

  const paper2Units = units.filter((unit) => unit.paper === 2 && unit.no > 0);
  paper2Units.forEach((unit, i) => {
    const slugs = topics.filter((topic) => topic.unit === unit.id).map((topic) => topic.slug);
    const turn = (i + index * 3) % 10;
    const used: Counts = {};
    const take = (make: QuestionMaker, count: number, mark: string, isPossible?: (slug: string) => boolean) =>
      draw(slugs, make, count, `${seed}${unit.id}${mark}`, used, isPossible);

    ordering.push(...take(arrange, ARRANGE[turn], 'o'));
    matching.push(...take(match, MATCH[turn], 'm'));
    statements.push(...take(whichAreCorrect, STATEMENTS, 's'));
    const numbers = take(numberProblem, NUMBERS[turn], 'n', hasProblems);
    const left = PER_UNIT - ARRANGE[turn] - MATCH[turn] - STATEMENTS - numbers.length;
    direct.push(...numbers, ...take(whichIsWrong, 1, 'x'), ...take(lessonQuestion, left - 1, 'b'));
  });

  return [
    ...shuffledValues(direct, seed + 'z'),
    ...shuffledValues(statements, seed + 'y'),
    ...shuffledValues(matching, seed + 'x'),
    ...shuffledValues(ordering, seed + 'w'),
  ];
}

function buildPaper1(index: number, seed: string): Question[] {
  const numbers = (topic: string, count: number) =>
    draw([topic], numberProblem, count, `${seed}${topic}`, {});

  /** Five questions about a topic without calculation. The kind of the last one changes from exam to exam. */
  const mixedFive = (topic: string, shift: number) => {
    const id = seed + topic;
    const questions = [
      arrange(topic, `${id}o`),
      match(topic, `${id}m`),
      whichAreCorrect(topic, `${id}s`),
      whichAreCorrect(topic, `${id}s2`),
    ];
    const lastKind = [lessonQuestion, whichIsWrong, twoStatements][(index + shift) % 3];
    questions.push(lastKind(topic, `${id}b`) ?? whichIsWrong(topic, `${id}x`));
    return shuffledValues(questions, id);
  };

  const logic = 'logical-reasoning';
  const logicQuestions = () => [
    ...numbers(logic, 2),
    whichAreCorrect(logic, `${seed}l`),
    index % 3 ? match(logic, `${seed}lm`) : arrange(logic, `${seed}lo`),
    lessonQuestion(logic, `${seed}lb`)!,
  ];

  return [
    ...tableQuestions(index),
    ...mixedFive('teaching-aptitude', 0),
    ...mixedFive('research-aptitude', 1),
    ...mixedFive('communication-skills', 2),
    ...numbers('maths-reasoning', 5),
    ...shuffledValues(logicQuestions(), seed + logic),
    ...mixedFive('ict', 0),
    ...mixedFive('environment', 1),
    ...mixedFive('higher-education', 2),
    ...passageQuestions(index),
  ];
}

function buildExam(index: number): MockExam {
  const no = index + 1;
  const seed = `exam${no}`;
  startExam(no);
  const paper2 = buildPaper2(index, seed); // first, because it decides which facts are left
  return { no, paper1: buildPaper1(index, seed), paper2 };
}

export const mocks: MockExam[] = hasMocks
  ? Array.from({ length: MOCK_COUNT }, (_, index) => buildExam(index))
  : [];

const inAnExam = new Set(mocks.flatMap((mock) => [...mock.paper1, ...mock.paper2]));
/** The questions that are not in the lessons, so the browser needs them as well. */
export const mockQuestions = newQuestions.filter((question) => inAnExam.has(question));
