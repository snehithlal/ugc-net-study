// The revision page: lessons that come back, and questions to try again.
import { questionCard } from '../lib/question-card.ts';
import { questionsById } from './data.ts';
import { $, $$, escapeHtml, FAILED, lessonUrl, maybe, pageData, plural, pressOnly, toast } from './dom.ts';
import { restoreCard } from './question-cards.ts';
import { DAY, daysUntilNext, progress, revisionList, save, wrongIds } from './store.ts';

function showLessons(titles: Record<string, string>) {
  const lessons = revisionList().map(({ slug, timeLeft }) => ({
    slug,
    title: escapeHtml(titles[slug] || slug),
    days: Math.ceil(timeLeft / DAY),
  }));
  const now = lessons.filter((lesson) => lesson.days <= 0);
  const later = lessons.filter((lesson) => lesson.days > 0);
  const nothing = lessons.length
    ? 'Nothing for today.'
    : 'Nothing yet. Finish a lesson and it will appear here.';

  $('#due').innerHTML =
    now
      .map(
        ({ slug, title }) =>
          `<li><a href="#sheet-${slug}">${title}</a><button class="btn quiet" type="button" data-s="${slug}">Revised</button></li>`,
      )
      .join('') || `<li class="empty">${nothing}</li>`;
  $('#laterbox').hidden = !later.length;
  $('#later').innerHTML = later
    .map(
      ({ slug, title, days }) =>
        `<li><a href="${lessonUrl(slug)}">${title}</a><small>In ${plural(days, 'day')}</small></li>`,
    )
    .join('');

  for (const button of $$('#due button'))
    button.onclick = () => {
      const lesson = progress.done[button.dataset.s!];
      lesson.r++;
      lesson.t = Date.now();
      save();
      toast(`Good. See it again in ${daysUntilNext(lesson.r)} days.`);
      showLessons(titles);
    };
}

/** Opens the one-minute sheet that the address asks for: #sheet-op-amps */
function openSheet() {
  if (!location.hash.startsWith('#sheet-')) return;
  const sheet = document.getElementById(location.hash.slice(1)) as HTMLDetailsElement | null;
  if (!sheet) return;
  sheet.closest<HTMLDetailsElement>('.group')!.open = true;
  sheet.open = true;
  sheet.scrollIntoView();
}

const STEP = 5;
let which = 'wrong'; // or 'saved'
let shown = STEP;

async function showQuestions() {
  const box = $('#again');
  const isWrong = which === 'wrong';
  const ids = isWrong ? wrongIds() : Object.keys(progress.saved);
  if (!ids.length) {
    const text = isWrong
      ? 'No wrong answers waiting. They will collect here as you practise.'
      : 'No saved questions. Tap the ribbon on any question to save it.';
    box.innerHTML = `<p class="empty">${text}</p>`;
    return;
  }
  const all = await questionsById(ids).catch(() => null);
  if (!all) {
    box.innerHTML = `<p class="empty">The questions did not load. ${FAILED}</p>`;
    return;
  }
  const wanted = new Set(ids);
  const questions = [...all.values()].filter((question) => wanted.has(question.id)); // in the order of the lessons
  const note = isWrong ? 'Answer one correctly and it leaves this list next time.' : '';
  const cards = questions.slice(0, shown).map((question, i) => questionCard(question, i + 1));
  const more = questions.length > shown;
  box.innerHTML =
    `<p class="fine">${plural(questions.length, 'question')}. ${note}</p>${cards.join('')}` +
    (more ? `<button class="btn quiet" type="button" id="moreagain">Show ${STEP} more</button>` : '');
  $$('.q', box).forEach(restoreCard);
  const moreButton = maybe('#moreagain');
  if (moreButton)
    moreButton.onclick = () => {
      shown += STEP;
      showQuestions();
    };
}

export function setUpRevision() {
  showLessons(pageData('titles'));
  openSheet();
  addEventListener('hashchange', openSheet);

  const buttons = $$('[data-set]');
  for (const button of buttons)
    button.onclick = () => {
      which = button.dataset.set!;
      shown = STEP;
      pressOnly(buttons, button);
      showQuestions();
    };
  showQuestions();
}
