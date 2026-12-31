// Drawing helpers. Diagrams are drawn by code, so they stay sharp, follow the reading colours and are easy to change.
// Every helper returns a piece of SVG as text. Join the pieces with + and give them to figure().
// The class names (part, dot, c1, c2, dash, arrow) get their colours in src/styles/figures.css.

/** Diagrams by name. */
export type Figures = Record<string, string>;
export type Point = [x: number, y: number];

export const MIDDLE = 'text-anchor="middle"';

/** The frame: size, drawing and the sentence below it. */
export function figure(width: number, height: number, body: string, caption: string): string {
  const label = caption.replace(/"/g, '');
  return (
    `<figure class="fig"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}">${body}</svg>` +
    `<figcaption>${caption}</figcaption></figure>`
  );
}

/** V_out is drawn with a small, low "out". */
export const subscripts = (words: string | number) =>
  String(words).replace(
    /([VR])_(\w+)/g,
    '$1<tspan dy="3" font-size="9">$2</tspan><tspan dy="-3">\u200b</tspan>',
  );

export const text = (x: number, y: number, words: string | number, attributes = '') =>
  `<text x="${x}" y="${y}" ${attributes}>${subscripts(words)}</text>`;

/** A line or wire. Default class: w (wire). */
export const path = (d: string, className = 'w') => `<path class="${className}" d="${d}"/>`;

export const dot = (x: number, y: number) => `<circle class="dot" cx="${x}" cy="${y}" r="3.2"/>`;

export function resistor(x: number, y: number, name: string, vertical?: boolean | number): string {
  return vertical
    ? `<rect class="part" x="${x - 9}" y="${y}" width="18" height="44"/>${text(x + 15, y + 27, name)}`
    : `<rect class="part" x="${x}" y="${y - 9}" width="50" height="18"/>${text(x + 25, y - 15, name, MIDDLE)}`;
}

export const ground = (x: number, y: number) =>
  path(`M${x} ${y}v8M${x - 9} ${y + 8}h18M${x - 6} ${y + 12}h12M${x - 3} ${y + 16}h6`);

/** A voltage source: a circle with + and −. */
export const source = (x: number, y: number, name: string) =>
  `<circle class="part" cx="${x}" cy="${y}" r="16"/>${text(x, y - 1, '+', MIDDLE)}${text(x, y + 12, '−', MIDDLE)}` +
  text(x - 22, y + 4, name, 'text-anchor="end"');

export const opAmp = (x: number, y: number) =>
  `<path class="part" d="M${x} ${y - 38}V${y + 38}L${x + 66} ${y}Z"/>${text(x + 7, y - 15, '−')}${text(x + 7, y + 24, '+')}`;

/** The path data of a function: f gives y for x, toPoint changes both into places on the drawing. */
export function curve(
  f: (x: number) => number,
  from: number,
  to: number,
  toPoint: (x: number, y: number) => number[],
  steps = 240,
): string {
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const x = from + ((to - from) * i) / steps;
    const [px, py] = toPoint(x, f(x));
    d += (i ? 'L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1);
  }
  return d;
}
