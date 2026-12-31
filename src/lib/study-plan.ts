// Spreads the lessons over the weeks of the study plan. The dates are added in the browser (src/browser/plan.ts).
import { units } from '../data/index.ts';
import type { SyllabusTopic } from '../data/types.ts';

export interface Speed {
  id: string;
  name: string;
  weeks: number;
  time: string;
}
export const speeds: Speed[] = [
  { id: 'quick', name: 'Quick', weeks: 24, time: 'about 90 minutes a day, 5 days a week' },
  { id: 'steady', name: 'Steady', weeks: 36, time: 'about 60 minutes a day, 5 days a week' },
  { id: 'calm', name: 'Calm', weeks: 52, time: 'about 40 minutes a day, 5 days a week' },
];

/** The last weeks of every plan: revision and mock exams. */
export const LAST_WEEKS = [
  'Revise units 1 to 5 from the one-minute sheets and the formula sheets. Mock exams 4 and 5.',
  'Revise units 6 to 10. Mock exams 6 and 7.',
  'Mock exams 8 and 9. Redo every question you got wrong.',
  'Mock exam 10 at the start of the week. Then light revision, formulas and rest.',
];
/** Mock exams 1, 2 and 3 come after this part of the lessons. */
const MOCK_AFTER = [0.5, 0.7, 0.9];

const paper1 = units.find((unit) => unit.paper === 1)!.topics;
const paper2 = units.filter((unit) => unit.paper === 2).flatMap((unit) => unit.topics);

export function makePlan({ id, weeks }: Speed) {
  const count = weeks - LAST_WEEKS.length;
  const lessonWeeks = Array.from({ length: count }, (_, week) => {
    const from = Math.round((week * paper2.length) / count);
    const to = Math.round(((week + 1) * paper2.length) / count);
    // Paper 1 lessons are spread evenly between the others
    const extra = paper1.filter((_, i) => Math.round(((i + 1) * count) / paper1.length) - 1 === week);
    const topics: SyllabusTopic[] = [...paper2.slice(from, to), ...extra];
    const mock = MOCK_AFTER.findIndex((share) => Math.round(share * count) - 1 === week) + 1;
    return { topics, mock };
  });
  return { id, lessonWeeks };
}
