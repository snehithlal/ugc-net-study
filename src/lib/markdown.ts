// Markdown to HTML, with three additions:
//   maths      $...$ inside a line, $$...$$ on its own line
//   figures    {{fig:name}}, drawn in src/figures
//   blocks     ::: kind Title ... :::   (the kinds are listed below)
import { marked } from 'marked';
import katex from 'katex';
import { figures } from '../figures/index.ts';

const BLOCK_TITLES: Record<string, string> = {
  story: 'The story',
  exam: 'What the exam asks',
  check: 'Quick check',
  idea: 'In plain words',
  recall: 'Forgot this?',
  example: 'Worked example',
  try: 'Try this',
  mistake: 'Common mistakes',
  summary: 'One-minute revision',
};

const parse = (text: string) => marked.parse(text) as string;
const parseInline = (text: string) => marked.parseInline(text) as string;
const formula = (tex: string, displayMode: boolean) =>
  katex.renderToString(tex.trim(), { displayMode, throwOnError: true, strict: false });

/** "Ohm's law & power" becomes "ohm-s-law-power". Used for links to a heading. */
function headingId(html: string): string {
  return html
    .toLowerCase()
    .replace(/<[^>]+>|\$[^$]*\$/g, '')
    .replace(/&#?\w+;/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Takes the maths out before Markdown runs, because Markdown would change its signs, and puts it back after. */
function withMaths(source: string, convert: (text: string) => string): string {
  const held: string[] = [];
  const hold = (html: string) => `\u0001${held.push(html) - 1}\u0002`;
  const text = source
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex: string) => {
      // Several formulas in one line may go below each other on a phone
      const parts = /\\begin/.test(tex) ? [tex] : tex.split('\\qquad');
      if (parts.length === 1) return hold(formula(tex, true));
      return hold(`<span class="eqs">${parts.map((part) => formula(part, true)).join('')}</span>`);
    })
    .replace(/\$([^$\n]+?)\$/g, (_, tex: string) => hold(formula(tex, false)));
  return convert(text).replace(/\u0001(\d+)\u0002/g, (_, index) => held[Number(index)]);
}

function block(kind: string, title: string, body: string): string {
  if (!BLOCK_TITLES[kind]) throw new Error(`Unknown block: ${kind}`);
  if (kind === 'try') return exampleWithHiddenSteps(title, body);

  const inner = parse(body);
  const heading = title ? (kind === 'example' ? `Example: ${title}` : title) : BLOCK_TITLES[kind];
  const label = parseInline(heading);
  if (kind === 'check')
    return `<details class="note check"><summary><small>Quick check</small> ${label}</summary>${inner}</details>\n`;
  if (kind === 'recall') {
    const about = title ? parseInline(title) : '';
    return `<details class="note recall"><summary>Forgot this? ${about}</summary>${inner}</details>\n`;
  }
  return `<section class="note ${kind}"><h3>${label}</h3>${inner}</section>\n`;
}

/** ::: try Title, the question, a line with ---, then the steps */
function exampleWithHiddenSteps(title: string, body: string): string {
  const line = body.indexOf('\n---\n');
  if (line < 0) throw new Error(`No --- in try block: ${title}`);
  const question = parse(body.slice(0, line));
  const steps = parse(body.slice(line + 5));
  return (
    `<section class="note example try"><h3>Example: ${parseInline(title)}</h3>${question}` +
    `<details><summary><span>Show the steps</span><span>Hide the steps</span></summary>${steps}</details></section>\n`
  );
}

function drawing(name: string): string {
  if (!figures[name]) throw new Error(`Unknown figure: ${name}`);
  return figures[name].replace(/\n\s*/g, ' ') + '\n';
}

/** One line of text, for example a question or an option. */
export const inline = (text: string) => withMaths(String(text), parseInline);

/** A whole lesson. */
export function markdown(source: string): string {
  const html = withMaths(source, (text) =>
    parse(
      text
        .replace(/^::: (\w+)[ \t]*(.*)\n([\s\S]*?)\n:::[ \t]*$/gm, (_, kind, title, body) =>
          block(kind, title, body),
        )
        .replace(/^\{\{fig:([\w-]+)\}\}$/gm, (_, name) => drawing(name)),
    ),
  );
  return html
    .replace(/<h2>([\s\S]*?)<\/h2>/g, (_, heading) => `<h2 id="${headingId(heading)}">${heading}</h2>`)
    .replace(/<table>/g, '<div class="scroll"><table>')
    .replace(/<\/table>/g, '</table></div>');
}
