// Puts everything of a topic together: lesson, questions, past papers and links.
import { inline, markdown, withoutQuestionMark } from '../lib/markdown.ts';
import { exists, read, readJson } from './files.ts';
import { pastQuestions } from './papers.ts';
import { practiceFor } from './questions.ts';
import { explain } from './symbols.ts';
import { unitLabel, units } from './syllabus.ts';
import type { Lesson, LessonPart, StudyLink, SyllabusTopic, Topic, Unit } from './types.ts';
import { markWords } from './words.ts';

const links = readJson<Record<string, StudyLink[]>>('links.json');
const WORDS_PER_MINUTE = 160;

const withoutTags = (html: string) => html.replace(/<[^>]+>/g, '');

/** One screen for each heading, and one last screen for exam notes, mistakes and the recap. */
function splitIntoParts(html: string): LessonPart[] {
  const withRecap = html.replace(
    /<section class="note (?:exam|mistake|summary)">/,
    '<h2 id="recap">Recap</h2>$&',
  );
  return withRecap
    .split(/(?=<h2 id=")/)
    .filter((part) => part.trim())
    .map((part) => {
      const heading = part.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1] ?? '';
      const plain = heading.replace(
        /<annotation[\s\S]*?<\/annotation>|<span class="katex-html"[\s\S]*$/g,
        '',
      );
      return { id: part.match(/<h2 id="([^"]*)"/)?.[1] ?? '', name: withoutTags(plain).trim(), html: part };
    });
}

const explainIn = (slug: string) => (tex: string) => explain(tex, slug).found;

/** The lesson as it was written. */
export const lessonSource = (slug: string) =>
  exists('lessons', `${slug}.md`) ? read('lessons', `${slug}.md`) : '';

function loadLesson(slug: string): Lesson | null {
  if (!exists('lessons', `${slug}.md`)) return null;
  const html = markWords(
    withoutQuestionMark(markdown(read('lessons', `${slug}.md`), explainIn(slug)), explainIn(slug)),
    slug,
  );
  return { html, parts: splitIntoParts(html) };
}

/** The "Shortcuts for the exam" box of a lesson. */
const shortcutsOf = (lesson: Lesson) =>
  lesson.html.match(/<section class="note shortcut"><h3>[\s\S]*?<\/h3>([\s\S]*?)<\/section>/)?.[1] ?? '';

/** The "One-minute revision" box of a lesson. */
export const summaryOf = (lesson: Lesson) =>
  lesson.html.match(/<section class="note summary"><h3>[\s\S]*?<\/h3>([\s\S]*?)<\/section>/)?.[1] ?? '';

function readingMinutes(lesson: Lesson | null): number {
  if (!lesson) return 1;
  const text = lesson.html.replace(/<annotation[\s\S]*?<\/annotation>|<svg[\s\S]*?<\/svg>|<[^>]+>/g, ' ');
  return Math.max(1, Math.round(text.split(/\s+/).length / WORDS_PER_MINUTE));
}

function buildTopic(topic: SyllabusTopic, unit: Unit): Topic {
  const lesson = loadLesson(topic.slug);
  const notes = topic.notes.map(inline);
  return {
    ...topic,
    notes,
    unit: unit.id,
    unitNo: unit.no,
    unitTitle: unit.title,
    unitLabel: unitLabel(unit),
    paper: unit.paper,
    lesson,
    minutes: readingMinutes(lesson),
    shortcuts: lesson ? shortcutsOf(lesson) : '',
    recap: lesson ? summaryOf(lesson) : `<ul>${notes.map((note) => `<li>${note}</li>`).join('')}</ul>`,
    practice: practiceFor(topic.slug),
    past: pastQuestions.filter((question) => question.topic === topic.slug && !question.old),
    links: links[topic.slug] ?? [],
  };
}

/** Every topic, in the order of the lessons. */
export const topics: Topic[] = units.flatMap((unit) => unit.topics.map((topic) => buildTopic(topic, unit)));
export const topicBySlug: Record<string, Topic> = Object.fromEntries(
  topics.map((topic) => [topic.slug, topic]),
);
/** Topics with a written lesson. */
export const topicsWithLesson = topics.filter((topic) => topic.lesson);

/** How a result page groups questions: by unit in Paper 2, by topic in Paper 1. */
export const areaOf = (topic: Topic) =>
  topic.paper === 1 ? topic.title : `${topic.unitLabel}: ${topic.unitTitle}`;
