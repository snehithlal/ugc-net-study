// Markdown -> HTML with maths ($...$, $$...$$), figures ({{fig:name}}) and
// "::: try" is an example whose steps stay hidden: question, a line with ---, steps.
// callout blocks (::: story | check | exam | idea | recall | example | mistake | summary).
import { marked } from 'marked';
import katex from 'katex';
import { figures } from './figures.mjs';

const tex = (s, displayMode) => katex.renderToString(s.trim(), { displayMode, throwOnError: true, strict: false });
const NAMES = { story: 'The story', exam: 'What the exam asks', check: 'Quick check', idea: 'In plain words', recall: 'Forgot this?', example: 'Worked example', try: 'Try this', mistake: 'Common mistakes', summary: 'One-minute revision' };

export function slugify(s) {
  return s.toLowerCase().replace(/<[^>]+>|\$[^$]*\$/g, '').replace(/&#?\w+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function withMath(src, fn) {
  const held = [];
  const hold = (h) => `\u0001${held.push(h) - 1}\u0002`;
  src = src.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => { const parts = /\\begin/.test(m) ? [m] : m.split('\\qquad'); return hold(parts.length > 1 ? `<span class="eqs">${parts.map((x) => tex(x, true)).join('')}</span>` : tex(m, true)); })
           .replace(/\$([^$\n]+?)\$/g, (_, m) => hold(tex(m, false)));
  return fn(src).replace(/\u0001(\d+)\u0002/g, (_, i) => held[+i]);
}

export const inline = (s) => withMath(String(s), (t) => marked.parseInline(t));

export function markdown(src) {
  const headings = [];
  const html = withMath(src, (t) => {
    t = t.replace(/^::: (\w+)[ \t]*(.*)\n([\s\S]*?)\n:::[ \t]*$/gm, (_, kind, title, body) => {
      if (!NAMES[kind]) throw new Error('Unknown block: ' + kind);
      const head = title ? (kind === 'example' ? `Example: ${title}` : title) : NAMES[kind];
      if (kind === 'try') { const i = body.indexOf('\n---\n'); if (i < 0) throw new Error('No --- in try block: ' + title); return `<section class="note example try"><h3>Example: ${marked.parseInline(title)}</h3>${marked.parse(body.slice(0, i))}<details><summary><span>Show the steps</span><span>Hide the steps</span></summary>${marked.parse(body.slice(i + 5))}</details></section>\n`; }
      const inner = marked.parse(body);
      const label = marked.parseInline(head);
      if (kind === 'check') return `<details class="note check"><summary><small>Quick check</small> ${label}</summary>${inner}</details>\n`;
      return kind === 'recall'
        ? `<details class="note recall"><summary>Forgot this? ${title ? marked.parseInline(title) : ''}</summary>${inner}</details>\n`
        : `<section class="note ${kind}"><h3>${label}</h3>${inner}</section>\n`;
    });
    t = t.replace(/^\{\{fig:([\w-]+)\}\}$/gm, (_, n) => {
      if (!figures[n]) throw new Error('Unknown figure: ' + n);
      return figures[n].replace(/\n\s*/g, ' ') + '\n';
    });
    return marked.parse(t);
  }).replace(/<h2>([\s\S]*?)<\/h2>/g, (_, h) => {
    const id = slugify(h);
    headings.push({ id, text: h.replace(/<annotation[\s\S]*?<\/annotation>/g, '').replace(/<[^>]+>/g, '') });
    return `<h2 id="${id}">${h}</h2>`;
  }).replace(/<table>/g, '<div class="scroll"><table>').replace(/<\/table>/g, '</table></div>');
  return { html, headings };
}
