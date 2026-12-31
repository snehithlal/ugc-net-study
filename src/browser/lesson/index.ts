// The page of a lesson: tabs, and the lesson one part at a time.
// Practice, notes and the finish button have their own files in this folder.
import { $, $$, closest, escapeHtml, maybe } from '../dom.ts';
import { progress, save } from '../store.ts';
import { setUpFinish } from './finish.ts';
import { setUpNotes } from './notes.ts';
import { setUpPractice } from './practice.ts';

type Tab = 'lesson' | 'past' | 'practice' | 'finish' | 'more-info';

const NEXT_BUTTON: Partial<Record<Tab, string>> = {
  past: 'Go to past questions',
  practice: 'Go to practice',
  finish: 'Finish this lesson',
};
const TAB_NAMES: Record<Tab, string> = {
  lesson: '',
  past: 'Past questions',
  practice: 'Practice',
  finish: 'Finish',
  'more-info': 'Notes',
};
/** From this width the parts stand on the left and the notes on the right. */
const wideScreen = matchMedia('(min-width: 70rem)');

export function setUpLessonPage(topic: HTMLElement) {
  const slug = topic.dataset.slug!;
  const title = topic.dataset.title!;
  const panels = $$('[data-panel]');
  const tabs = $$<HTMLAnchorElement>('.tabs a');
  const parts = $$('div.part');
  const order: Tab[] = panels.map((panel) => panel.id as Tab).filter((id) => id !== 'more-info');

  let tab: Tab = 'lesson';
  let part = 0;
  document.body.classList.add('playing');

  /* The strip of parts, and the Back and Continue buttons */
  const partStrip = document.createElement('div');
  partStrip.className = 'seg';
  partStrip.innerHTML = parts
    .map(({ dataset }, i) => {
      const name = escapeHtml(dataset.name);
      return `<button type="button" data-i="${i}" aria-label="Part ${i + 1}: ${name}"><span>${name}</span></button>`;
    })
    .join('');
  const buttonBar = document.createElement('div');
  buttonBar.className = 'bar';
  buttonBar.innerHTML =
    '<div><button class="btn quiet" type="button" id="prev">Back</button><button class="btn" type="button" id="fwd"></button></div>';

  /* On a laptop the strip and the notes move into columns beside the lesson */
  const leftColumn = document.createElement('aside');
  const rightColumn = document.createElement('aside');
  leftColumn.className = 'outline';
  rightColumn.className = 'beside';
  const notesBox = $('#mynotes');
  function placeColumns() {
    if (wideScreen.matches) {
      leftColumn.append(partStrip);
      rightColumn.append(notesBox);
      topic.append(leftColumn, rightColumn);
    } else {
      leftColumn.remove();
      rightColumn.remove();
      $('#lesson').prepend(partStrip);
      $('#more-info').prepend(notesBox);
    }
  }

  function addWholeLessonSwitch() {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'link mode2';
    const rename = () => {
      button.textContent = progress.whole ? 'Show one part at a time' : 'Show the whole lesson on one page';
    };
    button.onclick = () => {
      progress.whole = !progress.whole;
      save();
      rename();
      show('lesson', part);
    };
    rename();
    $('#lesson').append(button);
  }

  if (parts.length) {
    placeColumns();
    wideScreen.onchange = () => {
      placeColumns();
      show(tab, part, true);
    };
    addWholeLessonSwitch();
  }
  topic.append(buttonBar);

  const hasMoreParts = () => tab === 'lesson' && !progress.whole && part < parts.length - 1;

  function rememberPlace() {
    const current = parts[part];
    const isInside = tab === 'lesson' && part > 0;
    progress.last = {
      slug,
      title,
      sec: tab === 'lesson' ? (isInside ? current.dataset.id! : '') : tab,
      secName: tab === 'lesson' ? (isInside ? current.dataset.name! : '') : TAB_NAMES[tab],
      t: Date.now(),
    };
    if (tab === 'lesson' && part === parts.length - 1) progress.read[slug] ||= Date.now();
    save();
  }

  function updateStrip() {
    partStrip.hidden = Boolean(progress.whole) && !wideScreen.matches;
    partStrip.classList.toggle('off', tab !== 'lesson');
    $$('button', partStrip).forEach((button, i) => {
      button.className = i < part ? 'was' : '';
      if (i === part) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
  }

  function updateButtons() {
    const place = order.indexOf(tab);
    const atStart = place <= 0 && (part === 0 || progress.whole) && tab !== 'more-info';
    $('#fwd').textContent = hasMoreParts() ? 'Continue' : NEXT_BUTTON[order[place + 1]] || 'Go to the lesson';
    $<HTMLButtonElement>('#prev').disabled = Boolean(atStart);
    buttonBar.hidden = tab === 'finish';
  }

  /** Shows a tab, and in the lesson one part. Quiet: no animation and no scrolling. */
  function show(nextTab: Tab, nextPart = 0, quiet = false) {
    tab = nextTab;
    part = Math.max(0, Math.min(nextPart, parts.length - 1));
    for (const panel of panels) panel.hidden = panel.id !== tab;
    for (const link of tabs) {
      if (link.dataset.tab === tab) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    parts.forEach((element, i) => {
      element.hidden = !progress.whole && i !== part;
      element.classList.toggle('in', i === part && !quiet);
    });
    updateStrip();
    updateButtons();
    rememberPlace();
    updateTabs();
    if (quiet) return;
    const tabsTop = $('.tabs').getBoundingClientRect().top + scrollY - 70;
    scrollTo(0, tab === 'lesson' && !part ? 0 : tabsTop);
  }

  function goForward() {
    if (hasMoreParts()) show('lesson', part + 1);
    else show(order[order.indexOf(tab) + 1] || 'lesson');
  }
  function goBack() {
    if (tab === 'lesson') show('lesson', part - 1);
    else show(order[order.indexOf(tab) - 1] || 'lesson', parts.length - 1);
  }

  /** The small line in each tab: "Read", "3 of 26" */
  function updateTabs() {
    const update = (name: Tab, isDone: boolean, text: string) => {
      const link = maybe(`[data-tab=${name}]`);
      if (!link) return;
      link.classList.toggle('ok', isDone);
      if (text) $('small', link).textContent = text;
    };
    const isRead = Boolean(progress.read[slug]);
    update('lesson', isRead || Boolean(progress.done[slug]), isRead ? 'Read' : '');
    for (const [name, selector] of [
      ['past', '#past .q'],
      ['practice', '#pset .q'],
    ] as const) {
      const cards = $$(selector);
      const tried = cards.filter((card) => card.dataset.state !== 'new').length;
      update(name, cards.length > 0 && tried >= cards.length, `${tried} of ${cards.length}`);
    }
  }

  /** Opens what the address asks for: a tab, a part of the lesson or a question. */
  function openFromAddress(): boolean {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return false;
    if (panels.some((panel) => panel.id === id)) {
      show(id as Tab);
      return true;
    }
    const partIndex = parts.findIndex((element) => element.dataset.id === id);
    if (partIndex >= 0) {
      show('lesson', partIndex);
      if (progress.whole) document.getElementById(id)!.scrollIntoView();
      return true;
    }
    const element = document.getElementById(id);
    const panel = element?.closest('[data-panel]');
    if (!element || !panel) return false;
    show(panel.id as Tab);
    element.hidden = false;
    element.scrollIntoView();
    return true;
  }

  function openWhereSheStopped(section: string | undefined) {
    const partIndex = section ? parts.findIndex((element) => element.dataset.id === section) : -1;
    const isTab = section && section !== 'finish' && panels.some((panel) => panel.id === section);
    if (partIndex > 0) show('lesson', partIndex, true);
    else show(isTab ? (section as Tab) : 'lesson', 0, true);
  }

  $('#fwd').onclick = goForward;
  $('#prev').onclick = goBack;
  partStrip.onclick = (event) => {
    const button = closest(event, 'button');
    if (button) show('lesson', Number(button.dataset.i));
  };
  for (const link of tabs)
    link.onclick = (event) => {
      event.preventDefault();
      const name = link.dataset.tab as Tab;
      show(name, name === 'lesson' ? part : 0);
    };
  // On a computer the arrow keys turn the parts
  addEventListener('keydown', (event) => {
    if (closest(event, 'input,textarea,select') || event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === 'ArrowRight') $('#fwd').click();
    else if (event.key === 'ArrowLeft') $('#prev').click();
  });
  addEventListener('hashchange', openFromAddress);
  topic.addEventListener('tried', updateTabs);

  setUpNotes(slug, wideScreen);
  setUpFinish(slug, updateTabs);
  const stoppedAt = progress.last?.slug === slug ? progress.last.sec : undefined;
  if (!openFromAddress()) openWhereSheStopped(stoppedAt);
  setUpPractice(topic);
}
