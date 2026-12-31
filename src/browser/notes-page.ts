// All her notes on one page: those beside the lessons, and those under questions.
import { questionsById } from './data.ts';
import { $, escapeHtml, lessonUrl, pageData } from './dom.ts';
import { progress } from './store.ts';

type LessonTitle = [slug: string, title: string, unit: string];

function showTools() {
  $('#nonotes').hidden = true;
  $('#notetools').hidden = false;
}

function showLessonNotes(lessons: LessonTitle[]) {
  const withNotes = lessons.filter(([slug]) => progress.notes[slug]?.trim());
  if (!withNotes.length) return;
  showTools();
  $('#notelist').innerHTML = withNotes
    .map(
      ([slug, title, unit]) =>
        `<section class="mynote"><h2><small>${escapeHtml(unit)}</small>${escapeHtml(title)}</h2><p>${escapeHtml(progress.notes[slug].trim())}</p><a href="${lessonUrl(slug)}">Open the lesson</a></section>`,
    )
    .join('');
}

async function showQuestionNotes(lessons: LessonTitle[]) {
  const notes = Object.entries(progress.qn);
  if (!notes.length) return;
  showTools();
  const titles = new Map(lessons.map(([slug, title]) => [slug, title]));
  const questions = await questionsById(notes.map(([id]) => id)).catch(() => null);
  if (!questions) return;
  $('#qnotes').hidden = false;
  $('#qnotelist').innerHTML = notes
    .map(([id, note]) => {
      const question = questions.get(id);
      if (!question) return '';
      const details =
        `<details><summary>${escapeHtml(note.t.trim())}</summary><div class="ask">${question.q}</div>` +
        `<p class="ans"><b>Answer:</b> ${question.options[question.answer]}</p></details>`;
      return `<li>${details}<a href="${lessonUrl(note.s)}">${escapeHtml(titles.get(note.s) || '')}</a></li>`;
    })
    .join('');
}

export function setUpNotesPage() {
  const lessons = pageData<LessonTitle[]>('titles');
  showQuestionNotes(lessons);
  showLessonNotes(lessons);
}
