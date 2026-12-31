// Her progress. Everything is kept in this browser, in localStorage, under one key.
// The names are short because backups and saved progress use them: do not rename them.
import { toast } from './dom.ts';

const KEY = 'esg:v1';
export const DAY = 24 * 60 * 60 * 1000;

export type MockPart = 'full' | '1' | '2';

/** The last answer to a question. */
export interface AnswerRecord {
  /** The option she chose. */
  c: number;
  ok: boolean;
  /** How often she tried it. */
  n: number;
  /** When. All times are in milliseconds. */
  t: number;
}

/** A quiz or an exam that is open now. */
export interface OpenTest {
  name: string;
  ids: string[];
  /** Chosen options by question id. */
  picks: Record<string, number>;
  /** Questions to look at again. */
  marks: Record<string, number>;
  /** The question on the screen. */
  at: number;
  exam: boolean;
  /** When the time is up. 0 without a clock. */
  end: number;
  began: number;
  mock?: number;
  part?: MockPart;
  paper?: string;
}

export interface MockResult {
  ok: number;
  of: number;
  t: number;
  /** Time used. */
  m: number;
  /** One sign for each question: the chosen option, or "-" */
  p: string;
}

export interface Progress {
  q: Record<string, AnswerRecord>;
  /** Saved questions. */
  saved: Record<string, number>;
  /** Finished lessons: when, and how often revised since. */
  done: Record<string, { t: number; r: number }>;
  /** Lessons read to the end. */
  read: Record<string, number>;
  /** Notes on lessons. */
  notes: Record<string, string>;
  /** Notes on questions, with the lesson they belong to. */
  qn: Record<string, { t: string; s: string }>;
  /** Mistakes she reported. */
  flags: Record<string, string>;
  tests: { name: string; ok: number; of: number; t: number }[];
  mock: Record<string, Partial<Record<MockPart, MockResult>>>;
  /** Questions answered on each day. */
  days: Record<string, number>;
  /** Where she stopped reading. */
  last?: { slug: string; title: string; sec: string; secName: string; t: number };
  test?: OpenTest;
  /** Shows whole lessons on one page. */
  whole?: boolean;
  theme?: string;
  size?: string;
  subject?: string;
  /** Study plan: speed and start date. */
  pace?: string;
  start?: string;
}

const emptyProgress = (): Progress => ({
  q: {},
  saved: {},
  done: {},
  read: {},
  notes: {},
  qn: {},
  flags: {},
  tests: [],
  mock: {},
  days: {},
});

function load(): Progress {
  try {
    return { ...emptyProgress(), ...JSON.parse(localStorage.getItem(KEY)!) };
  } catch {
    return emptyProgress(); // storage is blocked: the site still works, only without memory
  }
}

/** Change it, then call save(). */
export const progress = load();

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    toast('This browser is not letting the site save progress.');
  }
}

/** Replaces everything, for a backup or a fresh start. */
export function replaceProgress(next: Partial<Progress>) {
  for (const key of Object.keys(progress)) delete progress[key as keyof Progress];
  Object.assign(progress, emptyProgress(), next);
  save();
}

/** A date as 2026-12-31, in her own time zone. */
export function dateKey(date = new Date()) {
  const two = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
}

export function recordAnswer(id: string, choice: number, ok: boolean) {
  const tries = progress.q[id]?.n ?? 0;
  progress.q[id] = { c: choice, ok, n: tries + 1, t: Date.now() };
  const day = dateKey();
  progress.days[day] = (progress.days[day] || 0) + 1;
  save();
}

export function toggleSaved(id: string) {
  if (progress.saved[id]) delete progress.saved[id];
  else progress.saved[id] = Date.now();
  save();
}

export const wrongIds = () => Object.keys(progress.q).filter((id) => !progress.q[id].ok);

/* Finished lessons come back after 2, 7, 21 and 45 days. */
const REVISION_DAYS = [2, 7, 21, 45];
export const daysUntilNext = (timesRevised: number) => REVISION_DAYS[Math.min(timesRevised, 3)];

/** Finished lessons with the time that is left, the most urgent first. */
export const revisionList = () =>
  Object.entries(progress.done)
    .map(([slug, { t, r }]) => ({ slug, timeLeft: t + daysUntilNext(r) * DAY - Date.now() }))
    .sort((a, b) => a.timeLeft - b.timeLeft);
