// Formula sheets: hide the formulas and test yourself. A tap shows one of them.
import { $, $$, closest, maybe, setPressed } from './dom.ts';

export function setUpFormulaTest() {
  const button = maybe('#cover');
  if (!button) return;
  const sheet = $('.fsheet');
  button.onclick = () => {
    const isCovered = sheet.classList.toggle('covered');
    setPressed(button, isCovered);
    button.textContent = isCovered ? 'Show all formulas' : 'Hide the formulas and test me';
    for (const formula of $$('.fx.seen')) formula.classList.remove('seen');
  };
  sheet.addEventListener('click', (event) => {
    if (sheet.classList.contains('covered'))
      closest(event, 'dd')?.querySelector('.fx')!.classList.toggle('seen');
  });
}
