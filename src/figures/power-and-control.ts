import { figure, text, MIDDLE, path, dot, curve, type Figures } from './kit.ts';

export const figures: Figures = {};

// Step responses
{
  const m = (ox: number) => (x: number, y: number) => [ox + x * 100, 86 - y * 30];
  const p = (ox: number, f: (x: number) => number, name: string, c: string) =>
    path(`M${ox} 16V116H${ox + 106}`) + path(curve(f, 0, 1, m(ox)), c) + text(ox + 52, 134, name, MIDDLE);
  const b =
    p(20, (x: number) => 1 - Math.exp(-6 * x) * Math.cos(20 * x), 'stable: settles', 'c1') +
    p(144, (x: number) => 1 - Math.cos(20 * x), 'marginal: swings', 'c1') +
    p(268, (x: number) => 1 - Math.exp(1.0 * x) * Math.cos(20 * x) * 0.6, 'unstable: grows', 'c2');
  figures['stability-types'] = figure(
    384,
    144,
    b,
    'Poles on the left settle, poles on the imaginary axis keep swinging, poles on the right run away.',
  );
}

// SCR characteristic
{
  const b =
    path('M20 100H340M170 10V180') +
    path('M174 98C220 96 262 94 276 88', 'c1') +
    path('M276 88C250 74 206 66 196 58L188 48C196 40 202 24 206 12', 'c2') +
    path('M166 102C110 104 60 106 48 108C42 112 40 140 40 172', 'c1') +
    path('M276 88V104M186 48H160', 'dash') +
    text(276, 118, 'breakover voltage', MIDDLE) +
    text(246, 88, '', MIDDLE) +
    text(218, 18, 'on: 1 to 2 V, large current') +
    text(156, 52, 'holding', 'text-anchor="end"') +
    text(156, 64, 'current', 'text-anchor="end"') +
    text(228, 134, 'forward blocking', MIDDLE) +
    text(52, 150, 'reverse breakdown') +
    text(336, 94, 'V', 'text-anchor="end"') +
    text(162, 18, 'I', 'text-anchor="end"');
  figures['scr-iv'] = figure(
    350,
    188,
    b,
    'The SCR blocks (blue) until the gate or a high voltage switches it to the on state (orange).',
  );
}

// Thyristor symbols
{
  const v = (x: number) => path(`M${x} 16V44M${x} 68V100`);
  const b =
    v(60) +
    path('M46 44H74L60 68ZM46 68H74', 'w') +
    path('M60 68L36 88', 'c2') +
    text(30, 92, 'G', MIDDLE) +
    text(68, 22, 'A') +
    text(68, 98, 'K') +
    v(176) +
    path('M152 44H200M152 68H200M156 44L166 68L176 44M176 68L186 44L196 68', 'w') +
    path('M196 68L212 88', 'c2') +
    text(220, 92, 'G', MIDDLE) +
    v(292) +
    path('M268 44H316M268 68H316M272 44L282 68L292 44M292 68L302 44L312 68', 'w') +
    text(60, 122, 'SCR: one way', MIDDLE) +
    text(176, 122, 'TRIAC: both ways', MIDDLE) +
    text(292, 122, 'DIAC: no gate', MIDDLE);
  figures['thyristors'] = figure(350, 130, b, 'Three symbols to know by sight.');
}

// UJT trigger
{
  const c =
    path(
      'M30 18H176M66 18V34M66 78V92M176 18V34M176 78V88M176 124V132M176 168V176M30 176H176M66 92H146M66 106V176',
    ) +
    path('M54 100H78M54 106H78', 'w') +
    `<rect class="part" x="59" y="34" width="14" height="44"/><rect class="part" x="169" y="34" width="14" height="44"/><rect class="part" x="169" y="132" width="14" height="36"/>` +
    path('M160 88V124', 'w') +
    path('M176 88H160M176 124H160', 'w') +
    path('M146 92L160 102M152 101l8 1-3-7', 'c1') +
    path('M176 128H214M208 123l6 5-6 5', 'c2') +
    dot(66, 92) +
    text(48, 60, 'R', MIDDLE) +
    text(88, 118, 'C') +
    text(20, 14, '+V') +
    text(128, 82, 'E') +
    text(192, 154, 'R₁') +
    text(222, 132, 'to the gate') +
    path('M224 62L244 30V62L264 30V62L284 30V62', 'c1') +
    text(300, 48, 'C') +
    path('M224 100H243V80V100H263V80V100H283V80V100H300', 'c2') +
    text(306, 98, 'R₁');
  figures['ujt-trigger'] = figure(
    350,
    184,
    c,
    'C charges through R. At the peak voltage the UJT fires and gives a sharp pulse on R₁.',
  );
}

// Snubber
{
  const b =
    path('M24 30H60M108 30H176M176 30V62M176 86V140M24 140H176M176 48H246V60M246 92V100M246 106V126H176') +
    `<path class="w" d="M60 30c0-14 16-14 16 0c0-14 16-14 16 0c0-14 16-14 16 0"/>` +
    path('M162 62H190L176 86ZM162 86H190', 'w') +
    path('M176 86L156 104', 'c2') +
    `<rect class="part" x="239" y="60" width="14" height="32"/>` +
    path('M234 100H258M234 106H258', 'w') +
    dot(176, 48) +
    dot(176, 126) +
    text(84, 52, 'L: limits di/dt', MIDDLE) +
    text(264, 80, 'R') +
    text(264, 108, 'C') +
    text(290, 90, 'snubber:') +
    text(290, 104, 'dv/dt') +
    text(146, 110, 'G', MIDDLE) +
    text(18, 90, 'supply');
  figures['snubber'] = figure(
    350,
    152,
    b,
    'A coil in series against fast current, an RC snubber across against fast voltage.',
  );
}

// DC motor curves
{
  const b =
    path('M50 14V130H320') +
    path('M50 44L300 62', 'c1') +
    path('M66 16C76 74 140 104 300 112', 'c2') +
    text(304, 66, 'shunt') +
    text(304, 116, 'series') +
    text(56, 12, 'speed') +
    text(200, 146, 'load (torque)', MIDDLE) +
    text(84, 28, 'danger without load');
  figures['dc-motors'] = figure(
    350,
    152,
    b,
    'The shunt motor keeps its speed. The series motor slows down under load and races without it.',
  );
}

// Choppers
{
  const L = (x: number, y: number) =>
      `<path class="w" d="M${x} ${y}c0-10 10-10 10 0c0-10 10-10 10 0c0-10 10-10 10 0"/>`,
    S = (x: number, y: number) => path(`M${x} ${y}L${x + 20} ${y - 9}`, 'c2') + dot(x, y) + dot(x + 22, y),
    Dn = (x: number, y: number) =>
      path(`M${x - 7} ${y + 12}H${x + 7}L${x} ${y}ZM${x - 7} ${y}H${x + 7}`, 'w'),
    C = (x: number, y: number) => path(`M${x - 8} ${y}H${x + 8}M${x - 8} ${y + 5}H${x + 8}`, 'w');
  const buck =
    path('M10 30H28M50 30H76M106 30H150M62 30V52M62 64V90M130 30V56M130 61V90M10 90H150') +
    S(28, 30) +
    L(76, 30) +
    Dn(62, 52) +
    C(130, 56) +
    text(80, 112, 'buck: DVᵢ', MIDDLE);
  const o = 180,
    boost =
      path(
        `M${o} 30H${o + 18}M${o + 48} 30H${o + 80}M${o + 92} 30H${o + 150}M${o + 62} 30V48M${o + 62} 70V90M${o + 126} 30V56M${o + 126} 61V90M${o} 90H${o + 150}`,
      ) +
      L(o + 18, 30) +
      path(`M${o + 62} 48L${o + 53} 68`, 'c2') +
      dot(o + 62, 48) +
      dot(o + 62, 70) +
      path(`M${o + 80} 23V37L${o + 92} 30ZM${o + 92} 23V37`, 'w') +
      C(o + 126, 56) +
      text(o + 76, 112, 'boost: Vᵢ/(1 − D)', MIDDLE);
  figures['choppers'] = figure(
    340,
    120,
    buck + boost,
    'The same four parts (switch in orange, coil, diode, capacitor) in a different order.',
  );
}

// UPS
{
  const bx = (x: number, y: number, w: number, a: string, c = 'part') =>
      `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="32" rx="3"/>` +
      text(x + w / 2, y + 20, a, MIDDLE),
    ar = (x: number, y: number, e: number) => path(`M${x} ${y}H${e}M${e - 6} ${y - 5}l6 5-6 5`);
  const b =
    text(26, 50, 'mains', MIDDLE) +
    ar(46, 46, 70) +
    bx(70, 30, 68, 'rectifier') +
    path('M138 46H200') +
    ar(170, 46, 200) +
    bx(200, 30, 62, 'inverter', 'nside') +
    ar(262, 46, 292) +
    text(316, 50, 'load', MIDDLE) +
    path('M170 46V82') +
    bx(138, 82, 64, 'battery', 'dep1') +
    dot(170, 46);
  figures['ups'] = figure(
    340,
    122,
    b,
    'Online UPS: the load always runs from the inverter, so a mains failure is not felt at all.',
  );
}

// Feedback loop
{
  const b =
    path(
      'M14 44H54M48 39l6 5-6 5M78 44H130M124 39l6 5-6 5M200 44H320M314 39l6 5-6 5M270 44V108H200M206 103l-6 5 6 5M130 108H66V56M61 62l5-6 5 6',
    ) +
    '<circle class="part" cx="66" cy="44" r="12"/><rect class="nside" x="130" y="26" width="70" height="36" rx="3"/><rect class="pside" x="130" y="90" width="70" height="36" rx="3"/>' +
    dot(270, 44) +
    text(165, 49, 'G', MIDDLE) +
    text(165, 113, 'H', MIDDLE) +
    text(24, 36, 'R') +
    text(104, 36, 'E', MIDDLE) +
    text(300, 36, 'C') +
    text(48, 34, '+', MIDDLE) +
    text(54, 68, '−', MIDDLE);
  figures['feedback'] = figure(
    340,
    134,
    b,
    'The output C comes back through H and is compared with the wanted value R.',
  );
}

// Signal flow graph
{
  const n = [30, 100, 170, 240, 310];
  let b = '';
  n.forEach((x, i) => {
    if (i < 4) b += path(`M${x} 70H${x + 70}M${x + 32} 65l7 5-7 5`);
  });
  b +=
    path('M170 70C160 110 110 110 100 70M138 96l-7 4 6 5', 'c2') +
    path('M310 70C300 110 250 110 240 70M278 96l-7 4 6 5', 'c2') +
    n.map((x) => `<circle class="dot" cx="${x}" cy="70" r="5"/>`).join('') +
    ['1', 'G₁', 'G₂', 'G₃'].map((a, i) => text(65 + i * 70, 58, a, MIDDLE)).join('') +
    text(135, 120, '−H₁', MIDDLE) +
    text(275, 120, '−H₃', MIDDLE) +
    text(30, 52, 'R', MIDDLE) +
    text(310, 52, 'C', MIDDLE);
  figures['sfg'] = figure(
    340,
    130,
    b,
    'Two loops (orange) with no common node: they do not touch each other.',
  );
}

// Second order steps
{
  let b = path('M36 12V130H330') + path('M36 62H326', 'dash') + text(30, 66, '1', 'text-anchor="end"');
  const c = ['c2', 'c1', 'w'];
  [0.2, 0.7, 1.6].forEach((z, k) => {
    let d = '';
    for (let i = 0; i <= 140; i++) {
      const T = (i / 140) * 16;
      let y;
      if (z < 1) {
        const w = Math.sqrt(1 - z * z);
        y = 1 - Math.exp(-z * T) * (Math.cos(w * T) + (z / w) * Math.sin(w * T));
      } else {
        const q = Math.sqrt(z * z - 1),
          a = z - q,
          e = z + q;
        y = 1 - (e * Math.exp(-a * T) - a * Math.exp(-e * T)) / (e - a);
      }
      d += (i ? 'L' : 'M') + (36 + i * 2.05).toFixed(1) + ' ' + (130 - 68 * y).toFixed(1);
    }
    b += path(d, c[k]);
  });
  b +=
    text(92, 20, 'ζ = 0.2') +
    text(140, 92, 'ζ = 1.6: slow') +
    text(182, 146, 'time', MIDDLE) +
    text(262, 40, 'ζ = 0.7: good', MIDDLE);
  figures['second-order'] = figure(345, 152, b, 'Step response for three damping ratios.');
}

// P, PI, PID responses
{
  let b =
    path('M36 12V130H330') + path('M36 52H326', 'dash') + text(322, 46, 'set point', 'text-anchor="end"');
  const mk = (fn: (x: number) => number, c: string) => {
    let d = '';
    for (let i = 0; i <= 140; i++) {
      const T = (i / 140) * 14;
      d += (i ? 'L' : 'M') + (36 + i * 2.05).toFixed(1) + ' ' + (130 - 78 * fn(T)).toFixed(1);
    }
    return path(d, c);
  };
  b +=
    mk((x: number) => 0.74 * (1 - Math.exp(-0.6 * x) * (Math.cos(1.5 * x) + 0.4 * Math.sin(1.5 * x))), 'w') +
    mk((x: number) => 1 - Math.exp(-0.33 * x) * (Math.cos(1.05 * x) + 0.3 * Math.sin(1.05 * x)), 'c2') +
    mk((x: number) => 1 - Math.exp(-1.1 * x) * (Math.cos(0.7 * x) + 1.2 * Math.sin(0.7 * x)), 'c1') +
    text(260, 88, 'P: offset stays') +
    text(108, 16, 'PI: no offset, overshoot') +
    text(150, 112, 'PID (blue): quick and calm') +
    text(182, 146, 'time', MIDDLE);
  figures['pid-response'] = figure(345, 152, b, 'The same oven with three controllers.');
}
