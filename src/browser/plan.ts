// The study plan: puts dates on the weeks.
import { $, $$, setPressed } from './dom.ts';
import { DAY, dateKey, progress, save } from './store.ts';

const addDays = (date: Date, days: number) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};
const shortDate = (date: Date) => date.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
const fullDate = (date: Date) =>
  date.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
const nextMonday = () => addDays(new Date(), (8 - new Date().getDay()) % 7);

export function setUpPlan() {
  const startField = $<HTMLInputElement>('#start');
  const paceButtons = $$('[data-pace]');

  function draw() {
    const pace = progress.pace || 'steady';
    for (const button of paceButtons) setPressed(button, button.dataset.pace === pace);
    for (const plan of $$('[data-plan]')) plan.hidden = plan.dataset.plan !== pace;

    const start = new Date(`${startField.value}T00:00`);
    if (Number.isNaN(start.getTime())) return;
    let end = start;
    for (const week of $$(`[data-plan=${pace}] [data-week]`)) {
      const monday = addDays(start, Number(week.dataset.week) * 7);
      end = addDays(monday, 6);
      const isNow = Date.now() >= monday.getTime() && Date.now() < end.getTime() + DAY;
      $('small', week).textContent = `${shortDate(monday)} to ${shortDate(end)}`;
      week.classList.toggle('now', isNow);
    }
    $('#ends').textContent = `This plan ends on ${fullDate(end)}.`;
  }

  for (const button of paceButtons)
    button.onclick = () => {
      progress.pace = button.dataset.pace;
      save();
      draw();
    };
  if (!progress.start) {
    progress.start = dateKey(nextMonday());
    save();
  }
  startField.value = progress.start;
  startField.onchange = () => {
    if (!startField.value) return;
    progress.start = startField.value;
    save();
    draw();
  };
  draw();
}
