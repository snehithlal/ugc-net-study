// The last screen of a lesson: "I have finished this lesson".
import { $, maybe } from '../dom.ts';
import { progress, save } from '../store.ts';

export function setUpFinish(slug: string, onChange: () => void) {
  const button = $('#done');

  function draw() {
    const finished = Boolean(progress.done[slug]);
    button.classList.toggle('quiet', finished);
    button.textContent = finished ? 'Undo' : 'I have finished this lesson';
    $('#finishhead').textContent = finished ? 'Lesson finished' : 'Ready to finish this lesson?';
    $('#finishtext').textContent = finished
      ? 'It comes back for a short revision in 2 days.'
      : 'Mark it finished when the recap makes sense and most practice questions feel easy. It comes back for a short revision in 2 days.';
    const nextLesson = maybe('#nextstep');
    if (nextLesson) nextLesson.hidden = !finished;
    onChange();
  }

  button.onclick = () => {
    if (progress.done[slug]) delete progress.done[slug];
    else progress.done[slug] = { t: Date.now(), r: 0 };
    save();
    draw();
  };
  draw();
}
