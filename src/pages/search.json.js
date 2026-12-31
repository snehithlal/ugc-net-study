import { topics, words } from '../lib/content.mjs';
const plain = (h) => h.replace(/<annotation[\s\S]*?<\/annotation>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
export const GET = () => new Response(JSON.stringify([...words.map((w) => ({ u: 'words/#w-' + w.word.toLowerCase().replace(/[^a-z0-9]+/g, '-'), t: w.word[0].toUpperCase() + w.word.slice(1), s: 'Word', x: w.m })), ...topics.flatMap((t) => {
  const parts = t.lesson ? t.lesson.html.split(/<h2 id="/).slice(1).map((s) => { const id = s.slice(0, s.indexOf('"')); return { u: `learn/${t.slug}/#${id}`, t: t.title, s: plain(s.slice(s.indexOf('>') + 1, s.indexOf('</h2>'))), x: plain(s.slice(s.indexOf('</h2>'))) }; }) : [];
  return [{ u: `learn/${t.slug}/`, t: t.title, s: t.lesson ? 'Full lesson' : 'Quick notes', x: plain(t.notes.join(' ')), top: 1 }, ...parts,
    ...[...t.past, ...t.practice.filter((q) => !q.group)].map((q) => ({ u: `learn/${t.slug}/#${q.id}`, t: t.title, s: q.source ? 'Past question' : 'Practice question', x: plain(q.q) }))];
})]));
