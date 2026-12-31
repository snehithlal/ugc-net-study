// The shapes of everything the pages use. Start here when you want to know what a topic or a question holds.

export type Level = 'E' | 'M' | 'H'; // easy, medium, hard

/** A question as it stands in a content file, before its text becomes HTML. */
export interface RawQuestion {
  id: string;
  /** The lesson it belongs to. */
  topic: string;
  level: Level;
  q: string;
  options: string[];
  /** The place of the right option: 0 to 3. */
  answer: number;
  hint?: string;
  /** The solution, one step on each line. */
  sol: string;
  /** Number questions of the same kind share a group, so that a quiz does not take too many of them. */
  group?: string;
}

/** A question that is ready to show. All texts are HTML. */
export interface Question extends Omit<RawQuestion, 'sol'> {
  sol: string[];
  /** The quick way, shown below the answer. In the content files: a line "! ..." at the end of the solution. */
  tip?: string;
}

export interface PastQuestion extends Question {
  /** Its number in the paper. */
  no: number;
  paper: string;
  /** "June 2026, Q12" */
  source: string;
  /** Outside the syllabus of 2019. Shown only on the page of its paper. */
  old: boolean;
}

export interface Paper {
  id: string;
  title: string;
  date: string;
  url: string;
  host: string;
}

export interface SyllabusTopic {
  slug: string;
  title: string;
  /** Short notes from syllabus.txt. */
  notes: string[];
}

export interface Unit {
  /** u0 to u10, or p1 for Paper 1. */
  id: string;
  no: number;
  /** Paper 1 or 2. */
  paper: number;
  title: string;
  topics: SyllabusTopic[];
}

/** One screen of a lesson. */
export interface LessonPart {
  id: string;
  name: string;
  html: string;
}

export interface Lesson {
  html: string;
  parts: LessonPart[];
}

export interface StudyLink {
  type: 'video' | 'article' | 'course';
  title: string;
  url: string;
}

/** A topic with everything that belongs to it. */
export interface Topic extends SyllabusTopic {
  /** The id of its unit. */
  unit: string;
  unitNo: number;
  unitTitle: string;
  /** "Unit 3", "Paper 1" or "Start here" */
  unitLabel: string;
  paper: number;
  lesson: Lesson | null;
  minutes: number;
  /** The short theory behind the Hint button. */
  recap: string;
  /** The box "Shortcuts for the exam" of the lesson. */
  shortcuts: string;
  practice: Question[];
  past: PastQuestion[];
  links: StudyLink[];
}
