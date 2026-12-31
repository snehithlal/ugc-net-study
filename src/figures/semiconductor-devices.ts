import { figure, text, MIDDLE, path, resistor, dot, source, curve, type Figures, type Point } from './kit.ts';

export const figures: Figures = {};

// Ultraviolet, visible, infrared
{
  const bar = (x: number, width: number, fill: string) =>
    `<rect x="${x}" y="46" width="${width}" height="34" fill="${fill}"/>`;
  const colours = [
    ['0', '#7a3fd1'],
    ['0.2', '#2f6bff'],
    ['0.43', '#1fae4b'],
    ['0.6', '#e8c400'],
    ['0.72', '#f08a00'],
    ['0.85', '#e02a2a'],
    ['1', '#a81414'],
  ];
  const stops = colours
    .map(([offset, colour]) => `<stop offset="${offset}" stop-color="${colour}"/>`)
    .join('');
  const b =
    `<defs><linearGradient id="seen">${stops}</linearGradient></defs>` +
    bar(14, 90, '#8a7bb8') +
    bar(104, 172, 'url(#seen)') +
    bar(276, 90, '#b5654a') +
    text(59, 34, 'ultraviolet', MIDDLE) +
    text(190, 34, 'visible', MIDDLE) +
    text(321, 34, 'infrared', MIDDLE) +
    path('M104 80v10M276 80v10') +
    text(104, 106, '400 nm', MIDDLE) +
    text(276, 106, '700 nm', MIDDLE) +
    text(59, 134, 'GaN 365 nm', MIDDLE) +
    text(190, 134, 'GaP 550 nm', MIDDLE) +
    text(321, 134, 'GaAs 870 nm', MIDDLE);
  figures['light-ranges'] = figure(
    380,
    146,
    b,
    'Below 400 nm: ultraviolet. From 400 to 700 nm: visible. Above 700 nm: infrared.',
  );
}

// PN junction
{
  let b =
    '<rect class="pside" x="20" y="40" width="130" height="90"/><rect class="dep1" x="150" y="40" width="40" height="90"/><rect class="dep2" x="190" y="40" width="40" height="90"/><rect class="nside" x="230" y="40" width="130" height="90"/>';
  for (const x of [42, 76, 110, 134])
    for (const y of [62, 88, 114]) b += `<circle class="hole" cx="${x}" cy="${y}" r="5"/>`;
  for (const x of [246, 270, 304, 338])
    for (const y of [62, 88, 114]) b += `<circle class="elec" cx="${x}" cy="${y}" r="5"/>`;
  for (const y of [66, 92, 118]) b += text(170, y, '−', MIDDLE) + text(210, y, '+', MIDDLE);
  b +=
    text(85, 30, 'P side (holes)', MIDDLE) +
    text(295, 30, 'N side (electrons)', MIDDLE) +
    text(190, 30, 'depletion', MIDDLE) +
    path('M228 146H156M165 140L156 146L165 152', 'arrow') +
    text(190, 166, 'built-in field, N to P', MIDDLE);
  figures['pn-structure'] = figure(
    380,
    176,
    b,
    'Near the junction the moving charges are gone. Only fixed ions stay behind, and their field stops more carriers from crossing.',
  );
}

// Diode curve
{
  const m = (x: number, y: number): Point => [190 + x * 150, 120 - y * 9];
  const b =
    path('M20 120H360M190 16V214') +
    path(
      curve((v) => Math.min(11, 2e-6 * (Math.exp(v / 0.05) - 1)), 0, 0.775, m),
      'c1',
    ) +
    path('M190 122H62Q50 123 49 212', 'c2') +
    text(352, 138, 'V', MIDDLE) +
    text(178, 26, 'I') +
    text(302, 138, '0.7 V', MIDDLE) +
    text(262, 60, 'forward', 'text-anchor="end"') +
    text(120, 112, 'tiny leakage', MIDDLE) +
    text(60, 200, 'breakdown');
  figures['diode-iv'] = figure(
    380,
    224,
    b,
    'Silicon diode curve (not to scale): almost nothing, then a sharp rise near 0.7 V. In reverse, only leakage flows until breakdown.',
  );
}

// Energy bands of three materials
{
  const col = (x: number, name: string, vy: number, cy: number, note: string) =>
    `<rect class="nside" x="${x}" y="20" width="84" height="${cy - 20}"/><rect class="pside" x="${x}" y="${vy}" width="84" height="${170 - vy}"/>` +
    text(x + 42, 188, name, MIDDLE) +
    text(x + 42, 204, note, MIDDLE + ' class="sm"');
  let b =
    col(20, 'conductor', 90, 90, 'bands meet') +
    col(138, 'semiconductor', 112, 78, 'small gap') +
    col(256, 'insulator', 134, 50, 'large gap');
  b +=
    text(180, 99, 'gap', MIDDLE) +
    text(298, 96, 'gap', MIDDLE) +
    text(298, 38, 'conduction', MIDDLE) +
    text(298, 156, 'valence', MIDDLE);
  figures['bands'] = figure(
    360,
    210,
    b,
    'Upper band: conduction. Lower band: valence. The gap decides how easily electrons can jump.',
  );
}

// Position of the Fermi level
{
  const col = (x: number, name: string, y: number) =>
    path(`M${x} 30h84`, 'c1') +
    path(`M${x} 150h84`, 'c1') +
    path(`M${x} 90h84`, 'dash') +
    path(`M${x} ${y}h84`, 'c2') +
    text(x + 42, 172, name, MIDDLE) +
    text(x + 42, y - 6, 'E<tspan dy="3" font-size="9">F</tspan>', MIDDLE);
  figures['fermi-pos'] = figure(
    360,
    180,
    col(30, 'p-type', 132) +
      col(140, 'intrinsic', 90) +
      col(250, 'n-type', 48) +
      text(26, 34, 'Ec', 'text-anchor="end" class="sm"') +
      text(26, 154, 'Ev', 'text-anchor="end" class="sm"'),
    'The Fermi level (orange) moves towards the band that has more carriers.',
  );
}

// Zener regulator
{
  let b =
    source(40, 100, 'V_in') +
    path('M40 84V40H80M130 40H320M40 116V160H320M200 40V76M200 112V160M290 40V78M290 122V160') +
    resistor(80, 40, 'R_S') +
    resistor(290, 78, 'R_L', 1) +
    dot(200, 40) +
    dot(200, 160);
  b += '<path class="part" d="M186 110h28l-14-24z"/>' + path('M182 90l4-4h28l4-4') + text(222, 102, 'V_Z');
  figures['zener-reg'] = figure(
    350,
    176,
    b,
    'The Zener is reversed and parallel with the load, so the load always gets the Zener voltage.',
  );
}

// Tunnel diode curve
{
  const F = (v: number) =>
    9.5 * (v / 0.07) * Math.exp(1 - v / 0.07) +
    0.55 +
    2e-7 * Math.exp(v / 0.028) -
    0.55 * Math.exp(-v / 0.03);
  const map = (x: number, y: number): Point => [40 + x * 560, 160 - y * 12.5];
  let b =
    path('M40 15V160H345') +
    path(curve(F, 0, 0.5, map), 'c2') +
    dot(...map(0.075, F(0.075))) +
    dot(...map(0.36, F(0.36)));
  b +=
    text(88, 26, 'peak') +
    text(236, 142, 'valley', MIDDLE) +
    text(168, 78, 'current falls') +
    text(300, 178, 'voltage', MIDDLE) +
    text(46, 14, 'current');
  figures['tunnel-iv'] = figure(
    360,
    184,
    b,
    'Between the peak and the valley, more voltage gives less current: negative resistance.',
  );
}

// Schottky band diagram
{
  let b =
    '<rect class="nside" x="20" y="96" width="120" height="70"/>' +
    path('M20 96H140') +
    path('M140 46C175 72 200 78 330 78', 'c1') +
    path('M140 128C175 154 200 160 330 160', 'c1') +
    path('M140 96H330', 'dash') +
    path('M140 46V166');
  b +=
    text(80, 88, 'metal', MIDDLE) +
    text(270, 70, 'conduction band', MIDDLE) +
    text(270, 176, 'valence band', MIDDLE) +
    text(300, 92, 'E<tspan dy="3" font-size="9">F</tspan>') +
    text(132, 70, 'barrier', 'text-anchor="end"') +
    path('M136 50V94', 'arrow');
  figures['schottky'] = figure(
    350,
    184,
    b,
    'Metal on n-type material with a larger metal work function: the bands bend up and make a barrier.',
  );
}

// JFET drain curves
{
  const map = (x: number, y: number): Point => [40 + x * 27, 160 - y * 15];
  let b = path('M40 15V160H345');
  for (const [vg, i] of [
    [0, 8],
    [-1, 4.5],
    [-2, 2],
    [-3, 0.5],
  ]) {
    const vs = vg + 4,
      F = (v: number) => (v < vs ? i * (1 - (1 - v / vs) ** 2) : i * (1 + (v - vs) * 0.004));
    b +=
      path(curve(F, 0, 10.5, map), 'c1') +
      text(322, map(0, i)[1] - 6, `${vg} V`.replace('-', '−'), 'text-anchor="end"');
  }
  b +=
    text(75, 30, 'ohmic', MIDDLE) +
    text(210, 30, 'saturation', MIDDLE) +
    text(300, 178, 'V<tspan dy="3" font-size="9">DS</tspan>', MIDDLE) +
    text(46, 14, 'I<tspan dy="3" font-size="9">D</tspan>');
  figures['jfet-curve'] = figure(
    360,
    184,
    b,
    'Each curve is one gate voltage. More negative gate voltage gives less current.',
  );
}

// MOSFET output curves
{
  const map = (x: number, y: number): Point => [40 + x * 44, 160 - y * 14];
  let b = path('M40 15V160H345');
  for (const o of [1, 2, 3, 4]) {
    const F = (v: number) => 1.1 * (v < o ? o * v - (v * v) / 2 : ((o * o) / 2) * (1 + (v - o) * 0.02));
    b +=
      path(curve(F, 0, 6.6, map), 'c1') +
      text(
        338,
        map(0, F(6.6))[1] - 5,
        `V<tspan dy="3" font-size="9">ov</tspan><tspan dy="-3"> = ${o} V</tspan>`,
        'text-anchor="end"',
      );
  }
  b +=
    path(
      curve((v) => (1.1 * v * v) / 2, 0, 4.15, map),
      'dash',
    ) +
    text(66, 34, 'triode') +
    text(190, 178, 'V<tspan dy="3" font-size="9">DS</tspan>', MIDDLE) +
    text(46, 14, 'I<tspan dy="3" font-size="9">D</tspan>');
  figures['mos-curve'] = figure(
    360,
    184,
    b,
    'The dashed line joins the points where triode ends and saturation begins.',
  );
}

// Density of states
{
  const box = (x: number, name: string, d: (x: number) => string) =>
    path(`M${x} 20V130h76`) + path(d(x), 'c1') + text(x + 38, 148, name, MIDDLE);
  const b =
    box(10, 'bulk (3D)', (x: number) =>
      curve(
        (e) => Math.sqrt(e),
        0,
        1,
        (e, y) => [x + e * 74, 130 - y * 95],
      ),
    ) +
    box(98, 'well (2D)', (x: number) => `M${x} 130h12v-30h22v-30h22v-30h18`) +
    box(186, 'wire (1D)', (x: number) =>
      [10, 34, 58]
        .map((o) => `M${x + o} 130V34C${x + o + 3} 100 ${x + o + 10} 112 ${x + o + 18} 116`)
        .join(''),
    ) +
    box(274, 'dot (0D)', (x: number) => [14, 38, 62].map((o) => `M${x + o} 130V34`).join(''));
  figures['dos'] = figure(
    360,
    158,
    b,
    'Density of states against energy. Each lost direction makes the picture sharper.',
  );
}

// Solar cell curve
{
  const F = (v: number) => 3.5 * (1 - (Math.exp(v / 0.04) - 1) / (Math.exp(0.6 / 0.04) - 1)),
    map = (x: number, y: number): Point => [44 + x * 420, 160 - y * 34],
    m = map(0.505, F(0.505));
  const b =
    path('M44 15V160H345') +
    path(curve(F, 0, 0.6, map), 'c1') +
    `<rect class="part" style="opacity:.55" x="44" y="${m[1]}" width="${m[0] - 44}" height="${160 - m[1]}"/>` +
    dot(...m) +
    text(m[0] + 8, m[1] - 8, 'best point') +
    text(50, 34, 'I<tspan dy="3" font-size="9">sc</tspan>') +
    text(296, 176, 'V<tspan dy="3" font-size="9">oc</tspan>', MIDDLE) +
    text(150, 110, 'largest power box', MIDDLE);
  figures['solar-iv'] = figure(
    360,
    184,
    b,
    'The shaded box is the maximum power. Fill factor compares it with the full box.',
  );
}

// Twisted nematic LCD
{
  const plate = (x: number, n: string, v: number) =>
    `<rect class="part" x="${x}" y="24" width="12" height="90"/>` +
    (v ? [36, 52, 68, 84, 100] : [30])
      .map((y) => (v ? path(`M${x + 2} ${y}h8`) : path(`M${x + 6} 30v78`)))
      .join('') +
    text(x + 6, 130, n, MIDDLE + ' class="sm"');
  const mol = (x: number, y: number, w: number, h: number) =>
    `<ellipse class="nside" cx="${x}" cy="${y}" rx="${w}" ry="${h}"/>`;
  let b =
    text(80, 14, 'no voltage: bright', MIDDLE) +
    plate(14, 'polariser', 0) +
    plate(134, 'polariser', 1) +
    [
      [44, 2.5, 13],
      [62, 6, 11],
      [80, 9, 9],
      [98, 11, 6],
      [116, 13, 2.5],
    ]
      .map(([x, w, h]) => mol(x, 69, w / 1.5, h))
      .join('') +
    path('M0 69h12M148 69h22', 'arrow');
  b +=
    text(280, 14, 'voltage on: dark', MIDDLE) +
    plate(204, 'polariser', 0) +
    plate(324, 'polariser', 1) +
    [234, 252, 270, 288, 306].map((x) => mol(x, 69, 8, 2.5)).join('') +
    path('M190 69h12', 'arrow');
  figures['lcd'] = figure(
    360,
    140,
    b,
    'Without voltage the molecules twist the light by 90° and it passes. With voltage they stop twisting it, and it is blocked.',
  );
}
