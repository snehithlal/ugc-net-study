// Small helpers for the page.

type Root = ParentNode;

/** The first element that fits. Use it when the page surely has it. */
export const $ = <T extends HTMLElement = HTMLElement>(selector: string, root: Root = document) =>
  root.querySelector(selector) as T;
/** The first element that fits, or null. */
export const maybe = <T extends HTMLElement = HTMLElement>(selector: string, root: Root = document) =>
  root.querySelector<T>(selector);
export const $$ = <T extends HTMLElement = HTMLElement>(selector: string, root: Root = document) => [
  ...root.querySelectorAll<T>(selector),
];

/** The element that was clicked, or one around it, that fits the selector. */
export const closest = <T extends HTMLElement = HTMLElement>(event: Event, selector: string) =>
  (event.target as Element | null)?.closest?.<T>(selector) ?? null;

/** Where the site starts, for example "/" */
export const base = document.body.dataset.base!;
/** The name of this page: home, learn, practice, papers, revise ... */
export const page = document.body.dataset.page;

export const lessonUrl = (slug: string) => `${base}learn/${slug}/`;

/** Data that the build wrote into the page: <script type="application/json" id="..."> */
export const pageData = <T>(id: string) => JSON.parse($(`#${id}`).textContent!) as T;

const ENTITIES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
/** Makes a text safe to put into HTML. Needed for everything the reader typed. */
export const escapeHtml = (text: unknown) =>
  String(text).replace(/[&<>"]/g, (character) => ENTITIES[character]);

export const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`;

export const setPressed = (element: Element, pressed: boolean) =>
  element.setAttribute('aria-pressed', String(pressed));
/** Marks one button of a group as chosen. */
export const pressOnly = (buttons: Element[], chosen: Element) =>
  buttons.forEach((button) => setPressed(button, button === chosen));

let toastTimer: number;
/** A short message at the bottom of the screen. */
export function toast(message: string) {
  const box = $('#toast');
  box.textContent = message;
  box.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => box.classList.remove('on'), 2600);
}
export const hideToast = () => $('#toast').classList.remove('on');

/** For actions that cannot be undone: true only when it is called again within 4 seconds. */
export function secondTap() {
  let lastTap = 0;
  return () => {
    const isSecond = Date.now() - lastTap <= 4000;
    lastTap = Date.now();
    return isSecond;
  };
}

export const FAILED = 'Check your connection, then reload this page.';
