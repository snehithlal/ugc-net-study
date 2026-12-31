// Reading colours and text size, in the header of every page.
import { $, toast } from './dom.ts';
import { progress, save } from './store.ts';

const THEMES: Record<string, { name: string; colour: string }> = {
  day: { name: 'Day', colour: '#ffffff' },
  paper: { name: 'Paper', colour: '#fff8e8' },
  night: { name: 'Night', colour: '#0d1630' },
};
const SIZES: Record<string, string> = {
  m: 'Normal text',
  l: 'Large text',
  xl: 'Extra large text',
  s: 'Small text',
};

const settings = document.documentElement.dataset;
const nextKey = (choices: object, current = '') => {
  const keys = Object.keys(choices);
  return keys[(keys.indexOf(current) + 1) % keys.length];
};

function describeTheme() {
  const theme = THEMES[settings.theme!] ?? THEMES.day;
  $('#theme').setAttribute('aria-label', `Reading colours: ${theme.name}. Tap to change`);
  $<HTMLMetaElement>('meta[name=theme-color]').content = theme.colour;
}

export function setUpTheme() {
  $('#theme').onclick = () => {
    progress.theme = settings.theme = nextKey(THEMES, settings.theme);
    save();
    describeTheme();
    toast(`${THEMES[progress.theme].name} colours`);
  };
  $('#size').onclick = () => {
    progress.size = settings.size = nextKey(SIZES, settings.size);
    save();
    toast(SIZES[progress.size]);
  };
  describeTheme();
}
