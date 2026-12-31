// The units and topics of the site, and the official syllabus line by line.
import { blocks, read } from './files.ts';
import type { SyllabusTopic, Unit } from './types.ts';

/**
 * syllabus.txt
 *   # id | number | paper | title     starts a unit
 *   slug | title                      a topic
 *   - text                            a short note of the topic above
 */
export const units: Unit[] = blocks(read('syllabus.txt'), '# ').map((block) => {
  const [head, ...lines] = block.split('\n');
  const [id, no, paper, title] = head.split(' | ');
  const topics: SyllabusTopic[] = [];
  for (const line of lines) {
    if (line.startsWith('- ')) topics.at(-1)!.notes.push(line.slice(2));
    else if (line.trim()) {
      const [slug, topicTitle] = line.split(' | ');
      topics.push({ slug, title: topicTitle, notes: [] });
    }
  }
  return { id, no: Number(no), paper: Number(paper), title, topics };
});

export function unitLabel(unit: Unit): string {
  if (unit.paper === 1) return 'Paper 1';
  return unit.no ? `Unit ${unit.no}` : 'Start here';
}

/** The unit of each topic, by slug. */
export const unitOfTopic: Record<string, Unit> = Object.fromEntries(
  units.flatMap((unit) => unit.topics.map((topic) => [topic.slug, unit])),
);

export interface OfficialUnit {
  id: string;
  lines: { text: string; slugs: string[] }[];
}

/** syllabus-official.txt: "# unit", then "official line | lesson, lesson" */
export const officialSyllabus: OfficialUnit[] = blocks(read('syllabus-official.txt'), '# ').map((block) => {
  const [id, ...lines] = block.split('\n');
  return {
    id,
    lines: lines.map((line) => {
      const [text, slugs] = line.split(' | ');
      return { text, slugs: slugs.split(', ') };
    }),
  };
});
