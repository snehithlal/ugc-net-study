// Solved past papers, and how often each topic is asked.
import { blocks, readIfThere, readJson } from './files.ts';
import { toHtml } from './questions.ts';
import { layoutStatements } from './statements.ts';
import { unitOfTopic } from './syllabus.ts';
import type { Level, Paper, PastQuestion } from './types.ts';

export const papers = readJson<Paper[]>('papers.json');

/** solutions.txt: "@id", then "~ hint", then one step on each line */
const solutions: Record<string, { hint?: string; sol: string }> = Object.fromEntries(
  blocks(readIfThere('solutions.txt'), '@').map((block) => {
    const [id, ...lines] = block.split('\n');
    const hint = lines[0].startsWith('~ ') ? lines.shift()!.slice(2) : undefined;
    return [id.trim(), { hint, sol: lines.join('\n') }];
  }),
);
/** The questions that have a full solution. */
export const solvedIds = Object.keys(solutions);

/**
 * The format of a paper file. An empty line stands between two questions.
 *   Q4 | topic-slug | M          add " | old" when it is outside the syllabus of 2019
 *   question
 *   1) option ... 4) option
 *   = 3 short explanation        (the number is the right option)
 */
const PAST_QUESTION =
  /^Q(\d+) \| ([\w-]+) \| ([EMH])( \| old)?\n([\s\S]*?)\n1\) (.*)\n2\) (.*)\n3\) (.*)\n4\) (.*)\n= ([1-4]) ([\s\S]*)$/;

function parsePaper(paper: Paper): PastQuestion[] {
  const text = readIfThere('papers', `${paper.id}.txt`).trim();
  if (!text) return [];
  return text.split(/\n\s*\n/).map((block) => {
    const match = block.match(PAST_QUESTION);
    if (!match) throw new Error(`Bad question in paper ${paper.id}: ${block.slice(0, 90)}`);
    const [, no, topic, level, old, question, a, b, c, d, right, explanation] = match;
    const id = `${paper.id}-q${no}`;
    const ready = toHtml({
      id,
      no: Number(no),
      paper: paper.id,
      source: `${paper.title}, Q${no}`,
      topic,
      level: level as Level,
      old: Boolean(old),
      q: question,
      options: [a, b, c, d],
      answer: Number(right) - 1,
      ...(solutions[id] ?? { sol: explanation.trim() }),
    });
    return { ...ready, q: layoutStatements(ready.q) };
  });
}

export const pastQuestions = papers.flatMap(parsePaper);
export const questionsOfPaper = (id: string) => pastQuestions.filter((question) => question.paper === id);

/* How often a topic is asked. Only papers since December 2020 count, because the syllabus changed in 2019. */
const recentPapers = papers
  .map((paper) => paper.id)
  .filter((id) => Number(id.slice(0, 4)) >= 2020 && questionsOfPaper(id).length);
const kindOf = (topic: string) => unitOfTopic[topic]?.paper;

export interface Frequency {
  questions: number;
  /** In how many papers it was asked ... */
  papers: number;
  /** ... out of how many. */
  of: number;
  level: 'high' | 'mid' | 'low';
  label: string;
}

export function frequency(slug: string): Frequency {
  // Of some sessions we have only Paper 1 or only Paper 2
  const comparable = recentPapers.filter((id) =>
    questionsOfPaper(id).some((q) => kindOf(q.topic) === kindOf(slug)),
  );
  const asked = pastQuestions.filter((q) => q.topic === slug && recentPapers.includes(q.paper));
  const count = asked.length;
  const level = count >= 12 ? 'high' : count >= 6 ? 'mid' : 'low';
  const label = {
    high: 'Asked very often',
    mid: 'Asked often',
    low: count ? 'Asked sometimes' : 'Rarely asked',
  }[level];
  return {
    questions: count,
    papers: new Set(asked.map((q) => q.paper)).size,
    of: comparable.length,
    level,
    label,
  };
}
