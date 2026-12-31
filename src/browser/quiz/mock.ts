// The ten mock exams: start one, or open an old result.
import { loadMocks, questionsWithIds, type MockData } from '../data.ts';
import { progress, type MockPart } from '../store.ts';
import { showReport } from './report.ts';
import { showLoadError, startTest } from './start.ts';

const PARTS: Record<MockPart, { suffix: string; minutes: number }> = {
  full: { suffix: '', minutes: 180 },
  1: { suffix: ', Paper 1', minutes: 60 },
  2: { suffix: ', Paper 2', minutes: 120 },
};
const nameOf = (no: number, part: MockPart) => `Mock exam ${no}${PARTS[part].suffix}`;

const idsOf = ({ p1, p2 }: MockData['sets'][number], part: MockPart) =>
  ({ full: [...p1, ...p2], 1: p1, 2: p2 })[part];

export async function startMock(no: number, part: MockPart) {
  const data = await loadMocks().catch(() => null);
  if (!data) return showLoadError();
  const set = data.sets[no - 1];
  if (!set) return;
  await startTest({
    name: nameOf(no, part),
    pick: () => idsOf(set, part),
    exam: true,
    minutes: PARTS[part].minutes,
    extra: { mock: no, part },
  });
}

/** Marks and explanations of an exam she took before. */
export async function showOldMockResult(no: number, part: MockPart) {
  const result = progress.mock[no]?.[part];
  if (!result) return;
  try {
    const set = (await loadMocks()).sets[no - 1];
    const questions = await questionsWithIds(idsOf(set, part));
    const picks: Record<string, number> = {};
    questions.forEach(({ id }, i) => {
      if (result.p[i] !== '-') picks[id] = Number(result.p[i]);
    });
    showReport({ name: nameOf(no, part), picks, exam: true, mock: no }, questions, result.m);
  } catch {
    showLoadError();
  }
}
