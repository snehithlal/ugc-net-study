// The search index: words, lessons with all their headings, and questions. Used by src/browser/search.ts.
import { topics, wordId, words, wordTitle, type Topic } from '../data/index.ts';
import type { SearchEntry } from '../browser/search.ts';

const plain = (html: string) =>
  html
    .replace(/<annotation[\s\S]*?<\/annotation>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

const wordEntries = (): SearchEntry[] =>
  words.map((word) => ({
    url: `words/#${wordId(word)}`,
    title: wordTitle(word),
    section: 'Word',
    text: word.meaning,
  }));

/** One entry for each heading of the lesson. */
function headingEntries({ slug, title, lesson }: Topic): SearchEntry[] {
  const parts = lesson?.html.split(/<h2 id="/).slice(1) ?? [];
  return parts.map((part) => {
    const id = part.slice(0, part.indexOf('"'));
    const end = part.indexOf('</h2>');
    const heading = part.slice(part.indexOf('>') + 1, end);
    return { url: `learn/${slug}/#${id}`, title, section: plain(heading), text: plain(part.slice(end)) };
  });
}

function questionEntries({ slug, title, past, practice }: Topic): SearchEntry[] {
  const written = practice.filter((question) => !question.group);
  const entry = (section: string) => (question: { id: string; q: string }) => ({
    url: `learn/${slug}/#${question.id}`,
    title,
    section,
    text: plain(question.q),
  });
  return [...past.map(entry('Past question')), ...written.map(entry('Practice question'))];
}

const topicEntries = (topic: Topic): SearchEntry[] => [
  {
    url: `learn/${topic.slug}/`,
    title: topic.title,
    section: topic.lesson ? 'Full lesson' : 'Quick notes',
    text: plain(topic.notes.join(' ')),
    top: 1,
  },
  ...headingEntries(topic),
  ...questionEntries(topic),
];

export const GET = () => Response.json([...wordEntries(), ...topics.flatMap(topicEntries)]);
