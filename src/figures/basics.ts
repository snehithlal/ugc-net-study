import { figure, text, MIDDLE, path, dot, curve, type Figures, type Point } from './kit.ts';

export const figures: Figures = {};

// Capacitor charging
{
  const map = (x: number, y: number): Point => [40 + x * 58, 160 - y * 1.25],
    T = [1, 2, 3, 4, 5],
    v = (x: number) => 100 * (1 - Math.exp(-x));
  let b = path('M40 20V160H345') + path('M40 35H340', 'dash') + path(curve(v, 0, 5.1, map), 'c1');
  for (const x of T) b += dot(...map(x, v(x))) + text(40 + x * 58, 176, `${x}τ`, MIDDLE);
  b +=
    text(103, 74, '63%') +
    text(162, 45, '86%') +
    text(46, 28, 'full voltage') +
    text(300, 196, 'time', MIDDLE);
  figures['rc-charge'] = figure(
    360,
    200,
    b,
    'A capacitor filling through a resistor. It gets 63% of the way in each time constant.',
  );
}

// Assertion and reason tree
{
  const bx = (x: number, y: number, w: number, a: string, c: string) =>
    `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="26" rx="4"/>` +
    text(x + w / 2, y + 17, a, MIDDLE);
  const b =
    bx(120, 8, 100, 'Is A true?', 'nside') +
    path('M120 34L70 54M220 34L240 54') +
    text(76, 42, 'no', MIDDLE) +
    text(246, 44, 'yes', MIDDLE) +
    bx(14, 56, 110, 'A false. Is R true?', 'part') +
    bx(190, 56, 100, 'Is R true?', 'nside') +
    path('M206 82L176 102M270 82L282 102') +
    text(176, 92, 'no', MIDDLE) +
    text(296, 92, 'yes', MIDDLE) +
    bx(116, 104, 106, 'A true, R false', 'part') +
    bx(234, 104, 106, '"A because R"?', 'nside') +
    path('M256 130L222 150M306 130V150') +
    text(224, 140, 'no', MIDDLE) +
    text(322, 144, 'yes', MIDDLE) +
    bx(120, 152, 126, 'R does not explain A', 'part') +
    bx(256, 152, 86, 'R explains A', 'pside');
  figures['ar'] = figure(350, 186, b, 'Three small questions, always in the same order.');
}
