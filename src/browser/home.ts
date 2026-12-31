// The first page: three things to do today.
import { $, base, lessonUrl, pageData, plural } from './dom.ts';
import { dateKey, progress, revisionList, wrongIds } from './store.ts';

/** One lesson in the path, written into the page by src/pages/index.astro. */
interface PathStep {
  slug: string;
  title: string;
  unit: string;
  minutes: number;
  questions: number;
}
export const DAILY_NAME = 'Five mixed questions';

const finishedCount = () => Object.keys(progress.done).length;

/** Asks for the subject on the very first visit. */
function maybeAskSubject() {
  const hasBegun = progress.last || finishedCount() || Object.keys(progress.q).length;
  if (progress.subject || hasBegun) return;
  $('#choose').hidden = false;
  $('#today').hidden = true;
  document.body.classList.add('choosing');
}

function showNextLesson(path: PathStep[]) {
  const last = progress.last;
  const started =
    last && !progress.done[last.slug] ? path.find((step) => step.slug === last.slug) : undefined;
  const next = started ?? path.find((step) => !progress.done[step.slug]);

  const card = $<HTMLAnchorElement>('#go');
  const fill = (small: string, title: string, text: string, button: string) => {
    $('small', card).textContent = small;
    $('h2', card).textContent = title;
    $('p', card).textContent = text;
    $('.cta', card).textContent = button;
  };

  if (!next) {
    fill('All lessons', 'You finished every lesson', 'Take a full mock exam now.', 'Open the mock exams');
    card.href = `${base}mock/`;
    return;
  }
  fill(
    `Lesson ${path.indexOf(next) + 1} of ${path.length}. ${next.unit}`,
    next.title,
    started && last?.secName
      ? `You stopped at "${last.secName}".`
      : `${next.minutes} minutes to read, then ${plural(next.questions, 'question')}`,
    started ? 'Continue the lesson' : 'Start the lesson',
  );
  card.href = lessonUrl(next.slug) + (started && last?.sec ? `#${last.sec}` : '');
}

function showRevision() {
  const task = $('#torevise');
  const lessons = revisionList().filter((lesson) => lesson.timeLeft <= 0).length;
  const questions = wrongIds().length;
  if (!lessons && !questions) return task.classList.add('none');
  const waiting = [
    lessons && `${plural(lessons, 'lesson')} to look at again`,
    questions && `${plural(questions, 'question')} to try again`,
  ];
  $('small', task).textContent = waiting.filter(Boolean).join(', ');
  task.classList.add('wait');
}

function showDailyQuiz() {
  const today = dateKey();
  const isDone = progress.tests.some(
    (test) => test.name === DAILY_NAME && dateKey(new Date(test.t)) === today,
  );
  if (!isDone) return;
  $('#tofive').classList.add('finished');
  $('small', $('#tofive')).textContent = 'Done for today. You can take another five.';
}

export function setUpHome() {
  const path = pageData<PathStep[]>('path');
  maybeAskSubject();
  $('#hello').textContent = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  showNextLesson(path);
  showRevision();
  showDailyQuiz();
  const answered = progress.days[dateKey()] || 0;
  const todayText = answered ? ` Today you answered ${plural(answered, 'question')}.` : '';
  $('#sofar').textContent = `You have finished ${finishedCount()} of ${path.length} lessons.${todayText}`;
}
