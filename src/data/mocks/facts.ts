// Reads the hand-written facts for the mock exams: content/<subject>/mock/<number>-<name>.txt
import { blocks, list, read } from '../files.ts';
import { topicBySlug } from '../topics.ts';

/** How often something was used, so that every fact gets its turn. */
export interface Used {
  uses: number;
  lastExam?: number;
}
export interface Statement extends Used {
  text: string;
  correct: boolean;
  /** For a wrong statement: what is right. */
  correction?: string;
}
export interface Matching extends Used {
  title: string;
  pairs: [left: string, right: string][];
}
export interface Ordering extends Used {
  title: string;
  items: string[];
  /** How to remember it. */
  note: string;
}
export interface TopicFacts {
  right: Statement[];
  wrong: Statement[];
  matching: Matching[];
  ordering: Ordering[];
}
export interface Passage {
  title: string;
  text: string;
  /** The right option stands first. */
  questions: { q: string; options: string[]; explanation: string }[];
}

function readStatement(text: string, correct: boolean): Statement {
  if (correct) return { text, correct, uses: 0 };
  const [wrong, correction] = text.split(' :: ');
  if (!correction) throw new Error(`No correction: ${text}`);
  return { text: wrong, correction, correct, uses: 0 };
}

function readMatching(text: string): Matching {
  const [title, ...rest] = text.split(' | ');
  const pairs = rest.map((pair) => pair.split(' ~ ')) as Matching['pairs'];
  const rightSides = new Set(pairs.map(([, right]) => right));
  if (pairs.length < 4 || pairs.some((pair) => pair.length !== 2) || rightSides.size !== pairs.length)
    throw new Error(`Bad match: ${text}`);
  return { title, pairs, uses: 0 };
}

function readOrdering(text: string): Ordering {
  const [main, note] = text.split(' :: ');
  const bar = main.lastIndexOf(' | ');
  const items = main.slice(bar + 3).split(' > ');
  if (items.length < 3 || !note) throw new Error(`Bad order: ${text}`);
  return { title: main.slice(0, bar), items, note, uses: 0 };
}

/**
 * The format:
 *   @topic
 *   + a true statement
 *   - a false statement :: what is right
 *   = Match title | left ~ right | left ~ right | ...
 *   > Arrange title | first > second > ... :: how to remember it
 */
function readFacts(): Record<string, TopicFacts> {
  const facts: Record<string, TopicFacts> = {};
  for (const file of list('mock').filter((name) => /^\d.*\.txt$/.test(name))) {
    let topic!: TopicFacts;
    for (const line of read('mock', file).split('\n')) {
      const rest = line.slice(2);
      if (line.startsWith('@')) {
        const slug = line.slice(1).trim();
        if (!topicBySlug[slug]) throw new Error(`Unknown topic ${line} in ${file}`);
        topic = facts[slug] ??= { right: [], wrong: [], matching: [], ordering: [] };
      } else if (line.startsWith('+ ')) topic.right.push(readStatement(rest, true));
      else if (line.startsWith('- ')) topic.wrong.push(readStatement(rest, false));
      else if (line.startsWith('= ')) topic.matching.push(readMatching(rest));
      else if (line.startsWith('> ')) topic.ordering.push(readOrdering(rest));
      else if (line.trim()) throw new Error(`Bad line in ${file}: ${line}`);
    }
  }
  return facts;
}

/** passages.txt: "# title", the text, then "? question", four options and "= explanation" */
function readPassages(): Passage[] {
  if (!list('mock').includes('passages.txt')) return [];
  return blocks(read('mock', 'passages.txt'), '# ').map((block) => {
    const [top, ...questions] = block.split(/^\? /m);
    const [title, ...text] = top.trim().split('\n');
    return {
      title,
      text: text.join(' '),
      questions: questions.map((question) => {
        const [q, ...lines] = question.trim().split('\n');
        return { q, options: lines.slice(0, 4).map((line) => line.slice(2)), explanation: lines[4].slice(2) };
      }),
    };
  });
}

export const hasMocks = list('mock').length > 0;
export const facts = readFacts();
export const passages = readPassages();
