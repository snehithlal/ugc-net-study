import { figure, text, MIDDLE, path, curve, type Figures } from './kit.ts';

export const figures: Figures = {};

// Standing wave
{
  const m = (x: number, y: number) => [40 + x * 300, 150 - y * 60],
    W = 4 * Math.PI;
  const env = (g: number) => (x: number) => Math.sqrt(1 + g * g + 2 * g * Math.cos(W * (1 - x)));
  const b =
    path('M40 16V150H352') +
    path(curve(env(0), 0, 1, m), 'dash') +
    path(curve(env(0.5), 0, 1, m), 'c1') +
    path(curve(env(1), 0, 1, m), 'c2') +
    text(346, 168, 'load', MIDDLE) +
    text(40, 168, 'towards source') +
    text(34, 26, '|V|', 'text-anchor="end"') +
    text(60, 14, '') +
    path('M60 184h20', 'dash') +
    text(84, 188, 'matched') +
    path('M160 184h20', 'c1') +
    text(184, 188, 'VSWR 3') +
    path('M250 184h20', 'c2') +
    text(274, 188, 'open end');
  figures['standing-wave'] = figure(
    380,
    198,
    b,
    'Voltage along one wavelength of line. Matched: flat. Mismatched: hills and valleys that repeat every half wavelength.',
  );
}

// Field lines
{
  let b = '';
  for (let k = 0; k < 12; k++) {
    const a = (k * Math.PI) / 6,
      c = Math.cos(a),
      s = Math.sin(a),
      X = (r: number) => (70 + r * c).toFixed(1) + ' ' + (75 + r * s).toFixed(1);
    b += path(`M${X(15)}L${X(56)}`, 'c2');
  }
  b +=
    '<circle class="pside" cx="70" cy="75" r="14"/>' +
    text(70, 80, '+', MIDDLE) +
    `<circle cx="70" cy="75" r="36" class="dash"/>` +
    text(70, 148, 'point: 1/r²', MIDDLE);
  b +=
    '<rect class="pside" x="176" y="20" width="8" height="110"/>' +
    [36, 58, 80, 102, 118].map((y) => path(`M186 ${y}H222M174 ${y}H138`, 'c2')).join('') +
    text(180, 148, 'sheet: constant', MIDDLE);
  b +=
    '<rect class="pside" x="268" y="20" width="8" height="110"/><rect class="nside" x="330" y="20" width="8" height="110"/>' +
    [36, 58, 80, 102, 118].map((y) => path(`M278 ${y}H328M322 ${y - 4}l6 4-6 4`, 'c2')).join('') +
    text(303, 148, 'two plates: uniform', MIDDLE);
  figures['field-lines'] = figure(
    360,
    158,
    b,
    'Where lines spread out, the field becomes weaker. The dashed circle has the same potential everywhere.',
  );
}

// Field of a wire
{
  const b =
    [22, 42, 62].map((r) => `<circle cx="100" cy="78" r="${r}" class="c1"/>`).join('') +
    path('M118 65l4 9 5-8M138 60l4 9 5-8M157 55l4 9 6-8', 'c1') +
    '<circle class="part" cx="100" cy="78" r="9"/>' +
    '<circle class="dot" cx="100" cy="78" r="3"/>' +
    text(100, 158, 'current towards you', MIDDLE) +
    path('M210 20V140H345') +
    path(
      curve(
        (x) => 1 / x,
        0.42,
        4,
        (x, y) => [210 + x * 33, 140 - y * 46],
      ),
      'c2',
    ) +
    text(216, 18, 'H') +
    text(345, 156, 'distance', 'text-anchor="end"') +
    text(262, 80, 'H = I/2πr');
  figures['wire-field'] = figure(
    360,
    164,
    b,
    'Field lines are circles round the wire. They get further apart, because H falls as 1/r.',
  );
}

// Displacement current
{
  const b =
    path('M20 80H140M220 80H340') +
    '<rect class="part" x="138" y="34" width="8" height="92"/><rect class="part" x="214" y="34" width="8" height="92"/>' +
    [50, 70, 90, 110].map((y) => path(`M150 ${y}H208M202 ${y - 4}l6 4-6 4`, 'c1')).join('') +
    path('M40 66H110M104 61l6 5-6 5M250 66H320M314 61l6 5-6 5', 'arrow') +
    text(76, 56, 'charges move', MIDDLE) +
    text(286, 56, 'charges move', MIDDLE) +
    text(180, 146, 'E grows: displacement current', MIDDLE) +
    text(180, 26, 'gap', MIDDLE);
  figures['displacement'] = figure(
    360,
    154,
    b,
    'No charge crosses the gap, but the growing field there acts exactly like the same current.',
  );
}

// EM wave
{
  const P = (z: number, x: number, y: number) => [40 + z * 24 + y * 0.45, 86 - x + y * 0.42];
  let e = '',
    h = '',
    eb = '',
    hb = '';
  for (let i = 0; i <= 200; i++) {
    const z = (i / 200) * 11.5,
      s = Math.sin(z * 1.1);
    const a = P(z, s * 52, 0),
      c = P(z, 0, s * 60);
    e += (i ? 'L' : 'M') + a.map((q) => q.toFixed(1)).join(' ');
    h += (i ? 'L' : 'M') + c.map((q) => q.toFixed(1)).join(' ');
    if (i % 8 === 0) {
      const o = P(z, 0, 0);
      eb += `M${o.join(' ')}L${a.join(' ')}`;
      hb += `M${o.join(' ')}L${c.join(' ')}`;
    }
  }
  const b =
    `<path class="c1" d="${eb}" style="stroke-width:1;opacity:.5"/><path class="c2" d="${hb}" style="stroke-width:1;opacity:.5"/>` +
    path('M30 86H345M338 81l7 5-7 5') +
    path(e, 'c1') +
    path(h, 'c2') +
    text(60, 26, 'E') +
    text(100, 124, 'H') +
    text(345, 76, 'direction of travel', 'text-anchor="end"');
  figures['em-wave'] = figure(
    360,
    144,
    b,
    'E (blue) and H (orange) are at right angles. They grow and fall together while the pattern moves forward.',
  );
}

// Polarisation shapes
{
  const ax = (x: number) => path(`M${x - 48} 64H${x + 48}M${x} 16V112`);
  const b =
    ax(62) +
    path('M30 96L94 32M88 33l6-1-1 6', 'c1') +
    ax(180) +
    '<circle cx="180" cy="64" r="36" class="c1"/>' +
    path('M211 38l5 8 4-9', 'c1') +
    ax(298) +
    '<ellipse cx="298" cy="64" rx="42" ry="22" class="c1"/>' +
    path('M334 46l5 8 3-9', 'c1') +
    text(62, 132, 'linear', MIDDLE) +
    text(180, 132, 'circular', MIDDLE) +
    text(298, 132, 'elliptical', MIDDLE) +
    text(62, 146, 'in phase', MIDDLE + ' class="sm"') +
    text(180, 146, 'equal and 90° apart', MIDDLE + ' class="sm"') +
    text(298, 146, 'all other cases', MIDDLE + ' class="sm"');
  figures['polar'] = figure(360, 152, b, 'The path of the tip of E, seen from the front.');
}

// TE10 field
{
  let b = '<rect class="part" x="40" y="30" width="180" height="90"/>';
  for (let i = 1; i < 12; i++) {
    const x = 40 + i * 15,
      h = 40 * Math.sin((i * Math.PI) / 12);
    b += path(`M${x} ${75 + h}V${75 - h}M${x - 3} ${75 - h + 5}l3-5 3 5`, 'c1');
  }
  b +=
    path('M40 134H220M46 129l-6 5 6 5M214 129l6 5-6 5M236 30V120M231 36l5-6 5 6M231 114l5 6 5-6') +
    text(130, 150, 'a (wide side)', MIDDLE) +
    text(244, 79, 'b') +
    text(268, 60, 'E is strongest') +
    text(268, 76, 'in the middle and') +
    text(268, 92, 'zero at the walls');
  figures['te10'] = figure(
    370,
    158,
    b,
    'Front view of the TE₁₀ mode: one half-wave of E fits across the wide side.',
  );
}

// Dipole pattern
{
  let d = '';
  for (let i = 0; i <= 120; i++) {
    const a = (i / 120) * 2 * Math.PI,
      r = Math.abs(Math.sin(a)) < 0.01 ? 0 : 78 * (Math.cos((Math.PI / 2) * Math.cos(a)) / Math.sin(a));
    d +=
      (i ? 'L' : 'M') +
      (180 + Math.abs(r) * Math.sin(a)).toFixed(1) +
      ' ' +
      (92 - Math.abs(r) * Math.cos(a)).toFixed(1);
  }
  const b =
    path(d, 'c1') +
    path('M180 30V88M180 96V154', 'c2') +
    text(188, 34, 'antenna') +
    text(290, 88, 'strongest') +
    text(290, 102, 'sideways') +
    text(196, 170, 'nothing along the wire') +
    path('M264 92H284M278 87l6 5-6 5');
  figures['dipole-pattern'] = figure(
    360,
    178,
    b,
    'Side view of a half-wave dipole pattern. Turned round the wire, it is a doughnut.',
  );
}

// Reflex klystron
{
  const b =
    '<rect class="part" x="30" y="62" width="16" height="50"/><rect class="part" x="130" y="30" width="60" height="40"/><rect class="part" x="130" y="104" width="60" height="40"/><rect class="pside" x="312" y="50" width="12" height="74"/>' +
    path('M46 87H290C306 87 306 79 290 79H200M208 74l-8 5 8 5', 'c1') +
    [220, 232, 262].map((x) => `<circle class="elec" cx="${x}" cy="87" r="3.500"/>`).join('') +
    text(38, 128, 'cathode', MIDDLE) +
    text(160, 160, 'one cavity', MIDDLE) +
    text(318, 142, 'repeller (−)', MIDDLE) +
    text(160, 24, 'gap', MIDDLE);
  figures['reflex'] = figure(
    360,
    168,
    b,
    'The negative repeller turns the electrons back. They return in bunches and feed the same cavity.',
  );
}

// Radar pulses
{
  const b =
    path('M20 100H345M338 95l7 5-7 5') +
    path('M40 100V30H50V100M250 100V30H260V100', 'c1') +
    path('M134 100V74H144V100', 'c2') +
    text(45, 22, 'pulse', MIDDLE) +
    text(255, 22, 'next pulse', MIDDLE) +
    text(139, 66, 'echo', MIDDLE) +
    path('M45 116H139M51 111l-6 5 6 5M133 111l6 5-6 5') +
    text(92, 132, 't: R = ct/2', MIDDLE) +
    path('M45 146H255M51 141l-6 5 6 5M249 141l6 5-6 5') +
    text(180, 162, 'T = 1/PRF: the echo must return within this time', MIDDLE);
  figures['radar-pulse'] = figure(360, 170, b, 'A short pulse goes out, then the radar listens.');
}
