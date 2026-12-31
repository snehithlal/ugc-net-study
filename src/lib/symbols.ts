// Finds out what the letters of a formula mean. Used by the build check and, after a tap, in the browser.

/** For "all", each unit and each lesson: symbol (in TeX) to meaning. */
export type SymbolTable = Record<string, Record<string, string>>;
export interface Explained {
  symbols: string[];
  meaning: string;
}

const FUNCTIONS =
  /^\\(sin|cos|tan|cot|sec|sinh|cosh|tanh|sqrt|frac|dfrac|tfrac|left|right|cdot|times)(?![a-z])/i;
const UNIT =
  '(?:\\\\mu\\s*m?|\\\\text\\{[^}]*\\}|k?\\\\Omega|per|minute|hours?|years?|steps?|billion|erlang|Mbaud|Hg|' +
  '[kMGTmunpµ]?(?:Hz|eV|bits?|rad|rpm|dBm?|cm|km|mm|nm|ms|ns|ps|[mVAWFHJCKSsgTNB]))(?![a-zA-Z_])';

const BEHIND_NUMBER = new RegExp(
  `(\\d\\}*)\\s*(?:\\\\[ ,;]|~)\\s*(?:${UNIT}(?:\\^\\{?-?\\d\\}?)?(?:[/·\\s]|\\\\cdot|\\\\[ ,])*)+`,
  'g',
);

/** "T _ {1}" and "T_1" are the same symbol. */
export const tidySymbol = (tex: string) =>
  tex
    .replace(/\s*([_^])\s*/g, '$1')
    .replace(/_\{(\w)\}/g, '_$1')
    .replace(/\\(mathbf|displaystyle)(?![a-z])/g, '')
    .replace(/\\[dt]frac/g, '\\frac')
    .trim();

/** Only the parts of a formula that can hold a symbol: no text and no units behind a number. */
function tidyFormula(tex: string): string {
  return tidySymbol(
    tex
      .replace(/\\\\\[\d+pt\]/g, ' ')
      .replace(/\\(text|mathrm|operatorname)\s*\{[^{}]*\}/g, ' ')
      .replace(/\\(begin|end)\{\w+\}(\{[^}]*\})?/g, ' ')
      .replace(/\((\\mu\s*)?(m|cm|eV|torr)\)/g, '')
      .replace(BEHIND_NUMBER, '$1 '),
  );
}

/** A symbol ends where no letter of a command and no index follows. */
function endsAt(tex: string, key: string, end: number): boolean {
  const next = tex[end] ?? '';
  if (/^\\(int|oint|sum|prod|lim)$/.test(key)) return !/[a-z]/i.test(next);
  if (/\\[a-z]+$/i.test(key) && /[a-z]/i.test(next)) return false;
  return !(next === '_' && !/[\^]$/.test(key));
}

export function explainFormula(tex: string, scopes: (Record<string, string> | undefined)[]) {
  const source = tidyFormula(tex);
  const meanings: Record<string, string> = Object.assign({}, ...scopes.filter(Boolean).toReversed());
  const keys = Object.keys(meanings).sort((a, b) => b.length - a.length);
  const found: Explained[] = [];
  const unknown: string[] = [];
  const add = (symbol: string, meaning: string) => {
    const same = found.find((entry) => entry.meaning === meaning);
    if (!same) found.push({ symbols: [symbol], meaning });
    else if (!same.symbols.includes(symbol)) same.symbols.push(symbol);
  };

  let at = 0;
  while (at < source.length) {
    const rest = source.slice(at);

    // dt, dx, d²x: a very small change
    const before = source[at - 1] ?? '{';
    if (rest[0] === 'd' && !/[a-zA-Z]/.test(before) && !meanings[rest.slice(0, 2)]) {
      const next = rest.slice(1).replace(/^\^\{?\d\}?/, '');
      const isChange =
        /^\s*([a-zA-Z(]|\\[a-z]+)/i.test(next) && !FUNCTIONS.test(next) && !/^\s*\\[^a-z]/i.test(next);
      if (isChange || (before === '{' && /^\}\{d/.test(next))) {
        add('d', 'a very small change of what comes after it. dv/dt means: how fast v changes');
        at += 1;
        continue;
      }
    }

    // An index of its own, for example the "in" of (S/N)_{in} or the limits of a sum
    const limits = rest.match(/^_(\{(?:[^{}]|\{[^{}]*\})*\}|\\[a-z]+|\w)/i);
    if (limits) {
      at += limits[0].length;
      continue;
    }

    const key = keys.find((name) => rest.startsWith(name) && endsAt(source, name, at + name.length));
    const isPlainSum =
      (key === '+' || key === '\\cdot') && /\d/.test(before) && /^(\+|\\cdot)\s*\d/.test(rest);
    if (key) {
      if (!isPlainSum) add(key.replace(/^e\^$/, 'e'), meanings[key]);
      at += key.length;
      continue;
    }

    // R_1 or V_{2}: a numbered R or V
    const symbol = rest.match(/^(\\[a-z]+|[a-z])(_(?:\{(?:[^{}]|\{[^{}]*\})*\}|\\[a-z]+|\w))?/i);
    if (!symbol) {
      at += rest[0] === '\\' ? 2 : 1;
      continue;
    }
    const [whole, letter, index = ''] = symbol;
    const isNumbered = /^_\{?[\d,]+\}?$/.test(index);
    if (isNumbered && meanings[letter]) add(whole, meanings[letter]);
    else if (letter.length === 1 || index) unknown.push(whole);
    at += whole.length;
  }
  return { found, unknown };
}
