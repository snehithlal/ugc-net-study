// The practice questions of a lesson: ten at a time, with filters.
import { $, $$, pressOnly } from '../dom.ts';

const STEP = 10;
const roundUp = (count: number) => Math.ceil(count / STEP) * STEP;

export function setUpPractice(topic: HTMLElement) {
  const cards = $$('#pset .q');
  if (!cards.length) return;
  const filterButtons = $$('.chips button', $('#practice'));
  const moreButton = $('#more');

  let filter = 'all'; // all, E, M, H, wrong or new
  const lastTried = cards.findLastIndex((card) => card.dataset.state !== 'new');
  let limit = Math.max(STEP, roundUp(lastTried + 2));

  const fits = ({ dataset }: HTMLElement) =>
    filter === 'all' || dataset.level === filter || dataset.state === filter;

  function showScore() {
    const tried = cards.filter((card) => card.dataset.state !== 'new');
    const correct = tried.filter((card) => card.dataset.state === 'ok');
    $('#score').textContent = tried.length
      ? `${tried.length} of ${cards.length} tried, ${correct.length} correct.`
      : `${cards.length} questions. Tap an option to try. The hint has the theory and the solution shows each step.`;
  }

  function draw() {
    const matching = cards.filter(fits);
    const shown = new Set(matching.slice(0, limit));
    for (const card of cards) card.hidden = !shown.has(card);
    moreButton.hidden = matching.length <= limit;
    moreButton.textContent = `Show ${Math.min(STEP, matching.length - limit)} more`;
    $('#nomatch').hidden = matching.length > 0;
    showScore();
  }

  for (const button of filterButtons)
    button.onclick = () => {
      filter = button.dataset.show!;
      limit = STEP;
      pressOnly(filterButtons, button);
      draw();
    };
  moreButton.onclick = () => {
    const firstNew = cards.filter(fits)[limit];
    limit += STEP;
    draw();
    firstNew?.scrollIntoView({ block: 'start' });
  };
  topic.addEventListener('tried', showScore);

  // A link can point to one question
  const wanted = cards.findIndex((card) => card.id === decodeURIComponent(location.hash.slice(1)));
  if (wanted >= limit) limit = roundUp(wanted + 1);
  draw();
  if (wanted >= 0) {
    cards[wanted].hidden = false;
    cards[wanted].scrollIntoView();
  }
}
