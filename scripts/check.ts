// Runs before every build and stops it when the content has a mistake:
// broken maths, a wrong question format, double ids, unknown topics, or too few questions in a lesson.
import {
  explain,
  lessonSource,
  notedProblems,
  officialSyllabus,
  pastQuestions,
  solvedIds,
  topicBySlug,
  topics,
  topicsWithLesson,
  type Question,
} from '../src/data/index.ts';
import { MOCK_COUNT, mockQuestions, mocks } from '../src/data/mocks/index.ts';

const MIN_PRACTICE = 30;
/** Lessons about learning. They have no questions of their own. */
const GUIDES = ['how-to-solve', 'paper1-start'];
const problems: string[] = [];
const report = (isWrong: boolean, message: string) => {
  if (isWrong) problems.push(message);
};
const hasFourOptions = ({ options }: Question) => options.length === 4 && new Set(options).size === 4;
const hasAnswer = ({ answer }: Question) => answer >= 0 && answer < 4;

function checkQuestions() {
  const ids = new Set<string>();
  const groups = new Set<string>();
  for (const question of topics.flatMap((topic) => [...topic.practice, ...topic.past])) {
    const { id, q, options, sol } = question;
    report(ids.has(id), `Double id ${id}`);
    ids.add(id);
    if (question.group) groups.add(question.group);
    report(!hasFourOptions(question), `Options repeat in ${id}: ${options}`);
    report(!hasAnswer(question), `No answer in ${id}`);
    report(/NaN|undefined/.test(`${q}${options}${sol}`), `Bad number in ${id}: ${q}`);
  }
  for (const group of notedProblems) report(!groups.has(group), `Note for unknown problem ${group}`);
}

function checkPastPapers() {
  const ids = new Set(pastQuestions.map((question) => question.id));
  for (const { id, topic } of pastQuestions) report(!topicBySlug[topic], `Unknown topic ${topic} in ${id}`);
  for (const id of solvedIds) report(!ids.has(id), `Solution for unknown question ${id}`);
  const withoutSteps = [...ids].filter((id) => !solvedIds.includes(id)).length;
  if (withoutSteps) console.log(`${withoutSteps} past questions still have a short solution`);
}

function checkLessons() {
  for (const { slug, practice } of topicsWithLesson)
    report(
      practice.length < MIN_PRACTICE && !GUIDES.includes(slug),
      `${slug} has only ${practice.length} practice questions (${MIN_PRACTICE} needed)`,
    );
  const covered = new Set(officialSyllabus.flatMap((unit) => unit.lines.flatMap((line) => line.slugs)));
  for (const slug of covered) report(!topicBySlug[slug], `Syllabus line points to unknown topic ${slug}`);
  for (const { slug, unit } of topics)
    report(unit !== 'u0' && !covered.has(slug), `${slug} is not on the syllabus page`);
}

/** 50 + 100 questions in each mock exam, ten from every unit, and no question twice. */
function checkMocks(): number {
  const seen = new Set<string>();
  report(mocks.length !== MOCK_COUNT, `${mocks.length} mock exams`);
  for (const { no, paper1, paper2 } of mocks) {
    report(
      paper1.length !== 50 || paper2.length !== 100,
      `Mock ${no}: ${paper1.length} + ${paper2.length} questions`,
    );
    for (const question of [...paper1, ...paper2]) {
      const { id, options, sol } = question;
      report(seen.has(id), `Mock ${no} repeats ${id}`);
      seen.add(id);
      const isBroken =
        !hasFourOptions(question) ||
        !hasAnswer(question) ||
        !sol.length ||
        /NaN|undefined(?!<)/.test(options.join());
      report(isBroken, `Mock question ${id} is broken: ${options}`);
    }
    const perUnit: Record<string, number> = {};
    for (const { topic } of paper2) {
      const { unit } = topicBySlug[topic];
      perUnit[unit] = (perUnit[unit] || 0) + 1;
    }
    const isBalanced = Object.values(perUnit).every((count) => count === 10);
    report(!isBalanced, `Mock ${no} is not balanced: ${JSON.stringify(perUnit)}`);
  }
  return seen.size;
}

/** Every letter in the formulas of a lesson needs a meaning in symbols.txt. */
function checkSymbols() {
  for (const { slug, unit } of topics) {
    if (unit === 'p1') continue;
    const unknown = new Set<string>();
    for (const [, block, inLine] of lessonSource(slug).matchAll(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g))
      for (const symbol of explain(block ?? inLine, slug).unknown) unknown.add(symbol);
    if (unknown.size) console.log(`No meaning in symbols.txt, ${slug}: ${[...unknown].join(' ')}`);
  }
}

checkQuestions();
checkPastPapers();
checkSymbols();
checkLessons();
const mockTotal = checkMocks();

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
const practiceTotal = topicsWithLesson.reduce((total, topic) => total + topic.practice.length, 0);
console.log(
  `Content OK: ${topicsWithLesson.length} full lessons of ${topics.length} topics, ${practiceTotal} practice and ${pastQuestions.length} past questions.`,
);
console.log(
  `Mock exams OK: ${mocks.length} exams, ${mockTotal} questions, ${mockQuestions.length} of them new.`,
);
