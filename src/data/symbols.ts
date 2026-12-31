// The meaning of each letter in the formulas: symbols.txt
import katex from 'katex';
import { explainFormula, tidySymbol, type SymbolTable } from '../lib/symbols.ts';
import { inline } from '../lib/markdown.ts';
import { readIfThere } from './files.ts';
import { unitOfTopic, units } from './syllabus.ts';

/** symbols.txt: "# all", "# unit" or "@lesson", then "symbol same-symbol | meaning" */
function readSymbols(): SymbolTable {
  const table: SymbolTable = {};
  let part = '';
  for (const line of readIfThere('symbols.txt').split('\n')) {
    if (!line.trim()) continue;
    if (line.startsWith('@') || /^# \w+$/.test(line)) {
      part = line.replace(/^[@#]\s*/, '').trim();
      const isKnown = part === 'all' || unitOfTopic[part] || units.some((unit) => unit.id === part);
      if (!isKnown) throw new Error(`Unknown part in symbols.txt: ${line}`);
      table[part] ??= {};
      continue;
    }
    if (line.startsWith('#')) continue;
    const [names, meaning] = line.split(' | ');
    if (!meaning) throw new Error(`Bad symbol line: ${line}`);
    for (const name of names.split(' ')) table[part][tidySymbol(name.replaceAll('~', ' '))] = meaning.trim();
  }
  return table;
}
export const symbolTable = readSymbols();

/** The tables for one lesson, the nearest first. */
export const symbolScopes = (slug: string) => [
  symbolTable[slug],
  symbolTable[unitOfTopic[slug]?.id],
  symbolTable.all,
];
export const explain = (tex: string, slug: string) => explainFormula(tex, symbolScopes(slug));

/** Symbols that cannot be drawn alone. */
const DRAWN_AS: Record<string, string> = {
  'e^': 'e',
  '^*': 'x^*',
  '^T': 'A^T',
  '\\times\\vec': '\\times',
  '\\bar': '\\bar A',
  '\\overline': '\\overline{A}',
  '\\dot': '\\dot x',
};

/** What the browser needs: the meanings, and each symbol already drawn. */
export function symbolsForBrowser() {
  const names = new Set(Object.values(symbolTable).flatMap((part) => Object.keys(part)));
  const drawn: Record<string, string> = {};
  for (const name of names)
    drawn[name] = katex.renderToString(DRAWN_AS[name] ?? name, { output: 'html', throwOnError: true });
  const meanings = Object.fromEntries(
    Object.entries(symbolTable).map(([part, symbols]) => [
      part,
      Object.fromEntries(Object.entries(symbols).map(([name, meaning]) => [name, inline(meaning)])),
    ]),
  );
  return { meanings, drawn };
}
