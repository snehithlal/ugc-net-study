// The list of all lessons: open the right unit, and find a topic by typing.
import { $, $$, maybe } from './dom.ts';

const units = () => $$<HTMLDetailsElement>('details.unit');
const unitInAddress = () => document.getElementById(location.hash.slice(1)) as HTMLDetailsElement | null;

function filterTopics(text: string) {
  const words = text.toLowerCase().trim().split(/\s+/);
  let found = 0;
  for (const unit of units()) {
    unit.open = Boolean(text.trim()) || unit.classList.contains('cur');
    let shown = 0;
    for (const item of $$('li', unit)) {
      item.hidden = !words.every((word) => item.dataset.find!.includes(word));
      if (!item.hidden) shown++;
    }
    unit.hidden = !shown;
    found += shown;
  }
  $('#nofind').hidden = found > 0;
}

export function setUpLessonList() {
  $<HTMLInputElement>('#filter').oninput = (event) => filterTopics((event.target as HTMLInputElement).value);

  const current =
    (location.hash && unitInAddress()) || maybe('.here')?.closest<HTMLDetailsElement>('.unit') || units()[0];
  current.open = true;
  current.classList.add('cur');
  if (current.id !== 'u0') current.scrollIntoView();

  addEventListener('hashchange', () => {
    const unit = unitInAddress();
    if (!unit) return;
    unit.open = true;
    unit.scrollIntoView();
  });
}
