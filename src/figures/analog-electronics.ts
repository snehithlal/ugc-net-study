import {
  figure,
  text,
  MIDDLE,
  path,
  resistor,
  dot,
  ground,
  curve,
  opAmp,
  type Figures,
  type Point,
} from './kit.ts';

export const figures: Figures = {};

// Op-amp circuits
{
  const inv =
    path('M30 82H60M110 82H200M160 82V30H190M240 30H300V97H266M300 97H330M200 112H180V130') +
    resistor(60, 82, 'R1') +
    resistor(190, 30, 'Rf') +
    opAmp(200, 97) +
    dot(160, 82) +
    dot(300, 97) +
    ground(180, 130) +
    text(26, 86, 'V_in', 'text-anchor="end"') +
    text(336, 101, 'V_out') +
    text(118, 104, 'virtual ground');
  figures['opamp-inverting'] = figure(
    380,
    154,
    `<g transform="translate(20 0)">${inv}</g>`,
    'Inverting amplifier: gain is −Rf/R1. The − input sits at 0 V although it is not wired to ground.',
  );
  const non =
    path('M200 66H130M150 66V30H190M240 30H300V81H266M300 81H330M80 66H60V80M110 96H200') +
    resistor(80, 66, 'R1') +
    resistor(190, 30, 'Rf') +
    opAmp(200, 81) +
    dot(150, 66) +
    dot(300, 81) +
    ground(60, 80) +
    text(104, 100, 'V_in', 'text-anchor="end"') +
    text(336, 85, 'V_out');
  figures['opamp-noninverting'] = figure(
    380,
    130,
    non,
    'Non-inverting amplifier: gain is 1 + Rf/R1. The signal goes straight into the + input.',
  );
}

// Power supply chain
{
  const w = (x: number, f0: ((u: number) => number) | (() => number), n: string) =>
    path(
      curve(f0, 0, 1, (u, y) => [x + u * 58, 50 - y * 24], 160),
      'c1',
    ) +
    path(`M${x} 50h58`, 'dash') +
    text(x + 29, 96, n, MIDDLE);
  const s = (u: number) => Math.sin(u * 4 * Math.PI);
  let b =
    w(8, s, 'mains') +
    w(98, (u: number) => Math.abs(s(u)), 'rectified') +
    w(
      188,
      (u: number) => {
        const p = (u * 4 + 0.5) % 1;
        return p > 0.8 ? 0.72 + (p - 0.8) * 1.4 : 1 - p * 0.35;
      },
      'filtered',
    ) +
    w(278, () => 0.8, 'regulated');
  for (const x of [74, 164, 254]) b += path(`M${x} 50h14m-6 -5l6 5-6 5`, 'arrow');
  figures['psu-chain'] = figure(
    345,
    104,
    b,
    'From mains to clean DC. Each block makes the line a little calmer.',
  );
}

// Load line
{
  const map = (x: number, y: number): Point => [40 + x * 23, 160 - y * 21];
  let b = path('M40 12V160H345');
  [1.2, 2.4, 3.6, 4.8].forEach((i, k) => {
    b +=
      path(
        curve((v) => i * (1 - Math.exp(-v / 0.25)) * (1 + v * 0.006), 0, 12.6, map),
        'w',
      ) + text(334, map(0, i)[1] - 7, `I<tspan dy="3" font-size="9">B${k + 1}</tspan>`, 'text-anchor="end"');
  });
  const q = map(6, 3);
  b +=
    path(`M${map(0, 6).join(' ')}L${map(12, 0).join(' ')}`, 'c2') +
    dot(...q) +
    text(q[0] + 8, q[1] - 6, 'Q') +
    text(
      48,
      34,
      'V<tspan dy="3" font-size="9">CC</tspan><tspan dy="-3">/R</tspan><tspan dy="3" font-size="9">C</tspan>',
    ) +
    text(316, 176, 'V<tspan dy="3" font-size="9">CC</tspan>', MIDDLE) +
    text(170, 176, 'V<tspan dy="3" font-size="9">CE</tspan>', MIDDLE);
  figures['load-line'] = figure(
    360,
    184,
    b,
    'The load line joins cut-off and saturation. Rest at Q near its middle, so the signal can swing both ways.',
  );
}

// Amplifier frequency response
{
  const F = (d: number) =>
      -10 * Math.log10(1 + 10 ** (2 * (1.6 - d))) - 10 * Math.log10(1 + 10 ** (2 * (d - 5))),
    map = (d: number, y: number) => [40 + d * 46, 34 - y * 4];
  const b =
    path('M40 14V160H345') +
    path(curve(F, 0.2, 6.4, map), 'c1') +
    path(`M${map(1.6, 0)[0]} 46V160M${map(5, 0)[0]} 46V160`, 'dash') +
    text(map(1.6, 0)[0], 176, 'f<tspan dy="3" font-size="9">L</tspan>', MIDDLE) +
    text(map(5, 0)[0], 176, 'f<tspan dy="3" font-size="9">H</tspan>', MIDDLE) +
    text(192, 24, 'mid band: steady gain', MIDDLE) +
    text(192, 104, 'bandwidth', MIDDLE) +
    path('M124 110H262M130 105l-6 5 6 5M256 105l6 5-6 5') +
    text(44, 50, 'coupling') +
    text(44, 64, 'capacitors', 'class="sm"') +
    text(300, 50, 'internal') +
    text(300, 64, 'capacitance', 'class="sm"');
  figures['amp-response'] = figure(
    360,
    184,
    b,
    'Gain against frequency (log scale). At the two cut-off points the gain is 3 dB lower.',
  );
}

// Feedback loop
{
  const b =
    '<circle class="part" cx="90" cy="50" r="13"/><rect class="part" x="150" y="30" width="70" height="40"/><rect class="part" x="150" y="105" width="70" height="36"/>' +
    text(185, 55, 'A', MIDDLE + ' class="big"') +
    text(185, 128, 'β', MIDDLE + ' class="big"') +
    path('M20 50H77M103 50H150M220 50H330M280 50V123H220M150 123H90V63') +
    path('M66 45l10 5-10 5M139 45l10 5-10 5M85 74l5-10 5 10') +
    text(72, 40, '+') +
    text(98, 78, '−') +
    text(20, 42, 'input') +
    text(330, 42, 'output', 'text-anchor="end"') +
    dot(280, 50);
  figures['feedback-loop'] = figure(
    350,
    150,
    b,
    'A part β of the output returns and is subtracted from the input.',
  );
}

// Oscillator loop with growing wave
{
  let b =
    '<rect class="part" x="40" y="26" width="86" height="40"/><rect class="part" x="40" y="104" width="86" height="40"/>' +
    text(83, 50, 'amplifier A', MIDDLE) +
    text(83, 122, 'frequency', MIDDLE) +
    text(83, 135, 'network β', MIDDLE) +
    path('M126 46H150V124H126M40 124H16V46H40M34 41l6 5-6 5M132 119l-6 5 6 5') +
    path('M150 84H178M172 79l6 5-6 5');
  b +=
    path(
      curve(
        (x) => Math.sin(x * 34) * Math.min(1, 0.03 * Math.exp(x * 7)),
        0,
        1,
        (x, y) => [190 + x * 160, 84 - y * 34],
        420,
      ),
      'c1',
    ) +
    text(222, 136, 'noise grows') +
    text(302, 136, 'steady');
  figures['osc-loop'] = figure(
    360,
    152,
    b,
    'No input is needed. Noise goes round the loop, grows, and settles when the loop gain is 1.',
  );
}

// Schmitt trigger circuit and loop
{
  let b =
    opAmp(70, 62) +
    path('M20 47H70M136 62H170M170 62V130H140M90 130H46V77H70') +
    resistor(90, 130, 'R_2') +
    path('M46 130V136') +
    `<rect class="part" x="37" y="136" width="18" height="34"/>` +
    text(30, 156, 'R<tspan dy="3" font-size="9">1</tspan>', 'text-anchor="end"') +
    ground(46, 170) +
    text(14, 42, 'input') +
    text(160, 54, 'output') +
    dot(46, 130) +
    dot(170, 62);
  b +=
    path('M210 100H345M278 30V170') +
    path('M222 50H318V150H338', 'c1') +
    path('M334 150H238V50', 'c1') +
    path('M313 96l5 8 5-8M233 108l5-8 5 8', 'c1') +
    text(326, 114, 'V<tspan dy="3" font-size="9">UT</tspan>') +
    text(230, 114, 'V<tspan dy="3" font-size="9">LT</tspan>', 'text-anchor="end"') +
    text(286, 28, 'output') +
    text(345, 92, 'in', 'text-anchor="end"');
  figures['schmitt'] = figure(
    360,
    194,
    b,
    'Two switching levels make a loop. Between them, the output keeps its old value.',
  );
}

// Instrumentation amplifier
{
  const A = (x: number, y: number, up?: number) =>
    `<path class="part" d="M${x} ${y - 24}V${y + 24}L${x + 42} ${y}Z"/>` +
    text(x + 5, y - 9, up ? '+' : '−') +
    text(x + 5, y + 16, up ? '−' : '+');
  const R = (x: number, y: number, n: string, v?: number) =>
    v
      ? `<rect class="part" x="${x - 7}" y="${y}" width="14" height="30"/>${text(x + 12, y + 19, n)}`
      : `<rect class="part" x="${x}" y="${y - 7}" width="36" height="14"/>${text(x + 18, y - 11, n, MIDDLE)}`;
  let b =
    A(50, 34, 1) +
    A(50, 180) +
    path('M14 25H50M14 189H50M50 43H40V68H104V34H92M104 34H150M50 171H40V146H104V180H92M104 180H150') +
    path('M40 92V68M40 122V146') +
    R(40, 92, 'R_G', 1).replace(/[_]/g, '');
  b =
    A(50, 34, 1) +
    A(50, 180) +
    path(
      'M14 25H50M14 189H50M92 34H150M92 180H150M112 34V40M112 70V92M112 122V144M112 174V180M50 43H40V81H112M50 171H40V133H112',
    ) +
    `<rect class="part" x="105" y="40" width="14" height="30"/><rect class="part" x="105" y="92" width="14" height="30"/><rect class="part" x="105" y="144" width="14" height="30"/>` +
    text(124, 59, 'R') +
    text(124, 111, 'R<tspan dy="3" font-size="9">G</tspan>') +
    text(124, 163, 'R') +
    [
      [112, 34],
      [112, 81],
      [112, 133],
      [112, 180],
    ]
      .map(([x, y]) => dot(x, y))
      .join('');
  b +=
    R(150, 34, 'R_2') +
    R(150, 180, 'R_2') +
    path('M186 34H200V98H230M186 180H200V116H230') +
    A(230, 107) +
    path('M200 34H218M254 34H300V107H272M300 107H340M200 180H218M254 180H270') +
    R(218, 34, 'R_3') +
    R(218, 180, 'R_3') +
    ground(270, 180) +
    dot(200, 34) +
    dot(200, 180) +
    dot(300, 107) +
    text(14, 18, 'V<tspan dy="3" font-size="9">1</tspan>') +
    text(14, 204, 'V<tspan dy="3" font-size="9">2</tspan>') +
    text(340, 100, 'V<tspan dy="3" font-size="9">o</tspan>', 'text-anchor="end"');
  figures['in-amp'] = figure(
    350,
    212,
    b,
    'Two buffers take the weak signals. The third op-amp keeps only their difference.',
  );
}

// 555 capacitor and output waveforms
{
  const X = (u: number) => 60 + u * 280;
  let d1 = `M${X(0)} 90`,
    d2 = `M${X(0)} 160`;
  const N = 3,
    on = 0.6;
  for (let k = 0; k < N; k++)
    for (let i = 0; i <= 40; i++) {
      const u = i / 40,
        x = X((k + u) / N),
        v =
          u < on
            ? 1 - (2 / 3) * Math.exp((-u / on) * Math.LN2)
            : (2 / 3) * Math.exp((-(u - on) / (1 - on)) * Math.LN2);
      d1 += `L${x.toFixed(1)} ${(110 - v * 90).toFixed(1)}`;
      d2 += `L${x.toFixed(1)} ${u < on ? 134 : 160}`;
    }
  const b =
    path('M60 14V110H345M60 124V166H345') +
    path(`M60 80H345M60 50H345`, 'dash') +
    path(d1.replace('M60 90', `M${X(0)} 80`), 'c1') +
    path(d2, 'c2') +
    text(54, 54, '⅔ Vcc', 'text-anchor="end"') +
    text(54, 84, '⅓ Vcc', 'text-anchor="end"') +
    text(54, 150, 'output', 'text-anchor="end"') +
    text(54, 24, 'capacitor', 'text-anchor="end"');
  figures['timer-555'] = figure(
    360,
    174,
    b,
    'Astable 555. The capacitor moves between one third and two thirds of the supply. Rising: output high. Falling: output low.',
  );
}

// PLL loop
{
  const B = (x: number, y: number, a: string, c?: string) =>
    `<rect class="part" x="${x}" y="${y}" width="76" height="42"/>` +
    text(x + 38, y + (c ? 18 : 25), a, MIDDLE) +
    (c ? text(x + 38, y + 32, c, MIDDLE) : '');
  const b =
    B(60, 24, 'phase', 'detector') +
    B(170, 24, 'low-pass', 'filter') +
    B(170, 104, 'VCO') +
    B(60, 104, '÷ N', '(optional)') +
    path('M10 45H60M136 45H170M246 45H300V125H246M170 125H136M98 104V66M300 125H345') +
    path('M54 40l6 5-6 5M164 40l6 5-6 5M252 120l-6 5 6 5M142 120l-6 5 6 5M93 72l5-6 5 6') +
    dot(300, 125) +
    text(10, 38, 'input') +
    text(306, 40, 'error') +
    text(306, 53, 'voltage') +
    text(345, 118, 'output', 'text-anchor="end"');
  figures['pll-loop'] = figure(
    360,
    156,
    b,
    'The loop moves the VCO until its phase follows the input. With a divider N, the output is N times the input.',
  );
}

// Filter shapes
{
  const map = (x: number, y: number): Point => [40 + x * 122, 150 - y * 118],
    T = (n: number, x: number) =>
      Math.abs(x) <= 1 ? Math.cos(n * Math.acos(x)) : Math.cosh(n * Math.acosh(x));
  const b =
    path('M40 14V150H345') +
    path(
      curve((x) => 1 / Math.sqrt(1 + x ** 8), 0, 2.4, map),
      'c1',
    ) +
    path(
      curve((x) => 1 / Math.sqrt(1 + 0.35 * T(4, x) ** 2), 0, 2.4, map, 500),
      'c2',
    ) +
    path(
      curve((x) => Math.exp(-0.347 * x * x), 0, 2.4, map),
      'dash',
    ) +
    path('M162 40V150', 'dash') +
    text(162, 166, 'f<tspan dy="3" font-size="9">c</tspan>', MIDDLE) +
    text(200, 34, 'blue: Butterworth') +
    text(200, 50, 'orange: Chebyshev') +
    text(200, 66, 'dashed: Bessel');
  figures['filter-shapes'] = figure(
    360,
    174,
    b,
    'Fourth-order low-pass shapes. Chebyshev cuts sharper but has ripple. Bessel is gentle but keeps pulse shapes.',
  );
}

// V/F and back
{
  const B = (x: number, a: string, c: string) =>
    `<rect class="part" x="${x}" y="30" width="66" height="42"/>` +
    text(x + 33, 48, a, MIDDLE) +
    text(x + 33, 62, c, MIDDLE);
  const p = (x: number, n: number, w: number, gap: number) => {
    let d = `M${x} 116`;
    for (let i = 0; i < n; i++) d += `h${gap}v-20h${w}v20`;
    return d + 'h6';
  };
  const b =
    B(40, 'V/F', 'converter') +
    B(148, 'long', 'cable') +
    B(256, 'F/V', 'converter') +
    path('M8 51H40M106 51H148M214 51H256M322 51H352M34 46l6 5-6 5M142 46l6 5-6 5M250 46l6 5-6 5') +
    path(p(30, 5, 4, 14), 'c1') +
    path(p(200, 11, 4, 7), 'c2') +
    text(76, 136, 'low voltage: few pulses', MIDDLE) +
    text(266, 136, 'high voltage: many pulses', MIDDLE) +
    text(8, 42, 'volts') +
    text(352, 42, 'volts', 'text-anchor="end"');
  figures['vf-chain'] = figure(
    360,
    146,
    b,
    'The information is in the number of pulses, not in their height.',
  );
}
