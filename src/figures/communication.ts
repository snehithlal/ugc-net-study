import { figure, text, MIDDLE, path, curve, type Figures } from './kit.ts';

export const figures: Figures = {};

// AM and FM
{
  const W = 2 * Math.PI,
    m = (y0: number, a: number) => (x: number, y: number) => [40 + x * 330, y0 - y * a];
  const msg = (x: number) => Math.sin(W * 2 * x);
  let b =
    path(curve(msg, 0, 1, m(28, 16)), 'c2') +
    path(
      curve((x) => (1 + 0.6 * msg(x)) * Math.sin(W * 36 * x), 0, 1, m(96, 22), 1400),
      'c1',
    ) +
    path(
      curve((x) => 1 + 0.6 * msg(x), 0, 1, m(96, 22)),
      'dash',
    ) +
    path(
      curve((x) => Math.sin(W * 30 * x - 7 * Math.cos(W * 2 * x)), 0, 1, m(174, 20), 1400),
      'c1',
    );
  b += text(0, 32, 'voice') + text(4, 100, 'AM') + text(4, 178, 'FM');
  figures['am-fm-waves'] = figure(
    380,
    202,
    b,
    'Same message, two ways. AM changes the height of the carrier. FM keeps the height and squeezes or stretches the spacing.',
  );
}

// Superhet
{
  const bx = (x: number, y: number, w: number, a: string, c = 'part') =>
    `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="34" rx="3"/>` +
    text(x + w / 2, y + 21, a, MIDDLE);
  const b =
    path('M14 34V20M6 12L14 20L22 12M14 34V47H30', 'w') +
    bx(30, 30, 50, 'RF amp') +
    path('M80 47H98') +
    bx(98, 30, 50, 'mixer', 'nside') +
    path('M148 47H166') +
    bx(166, 30, 56, 'IF amp', 'pside') +
    path('M222 47H240') +
    bx(240, 30, 56, 'detector') +
    path('M268 64V90') +
    bx(240, 90, 56, 'audio') +
    path('M296 107H320M320 100V114L334 124V90Z') +
    bx(88, 90, 70, 'oscillator') +
    path('M123 90V64') +
    text(194, 22, 'fixed 455 kHz', MIDDLE) +
    text(55, 22, 'station', MIDDLE);
  figures['superhet'] = figure(
    350,
    134,
    b,
    'The oscillator and mixer move every station to the same IF, where the sharp filter is.',
  );
}

// Friis chain
{
  const amp2 = (x: number, w: number, a: string, b2: string) =>
    `<path class="part" d="M${x} 24L${x + 60} 54L${x} 84Z"/>` +
    text(x + 20, 58, a, MIDDLE) +
    text(x + 28, 102, b2, MIDDLE);
  const b =
    path('M20 54H50') +
    amp2(50, 60, '1', 'F₁ = 2, G₁ = 10') +
    path('M110 54H160') +
    amp2(160, 60, '2', 'F₂ = 6') +
    path('M220 54H250') +
    text(262, 50, 'F = 2 + 5/10') +
    text(262, 66, '= 2.5');
  figures['friis'] = figure(350, 112, b, 'The noise of stage 2 is divided by the gain of stage 1.');
}

// Entropy curve
{
  const H = (p: number) => (p <= 0 || p >= 1 ? 0 : -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p)));
  let d = '';
  for (let i = 0; i <= 60; i++) d += (i ? 'L' : 'M') + (60 + i * 4) + ' ' + (130 - 96 * H(i / 60)).toFixed(1);
  const b =
    path('M60 20V130H320') +
    path(d, 'c1') +
    path('M180 34V130M60 34H180', 'dash') +
    text(52, 38, '1', 'text-anchor="end"') +
    text(52, 134, '0', 'text-anchor="end"') +
    text(180, 146, '0.5', MIDDLE) +
    text(300, 146, '1', MIDDLE) +
    text(316, 124, 'p') +
    text(68, 18, 'H (bits)') +
    text(188, 28, 'most uncertain');
  figures['entropy'] = figure(
    350,
    152,
    b,
    'Entropy of a yes/no source. A fair coin is the hardest to guess.',
  );
}

// Hamming distance
{
  const b =
    '<circle class="nside" cx="90" cy="64" r="62"/><circle class="pside" cx="250" cy="64" r="62"/>' +
    path('M90 64H250') +
    [90, 143, 197, 250]
      .map(
        (x, i) =>
          `<circle class="dot" cx="${x}" cy="64" r="4"/>` +
          text(x, 52, ['000', '001', '011', '111'][i], MIDDLE),
      )
      .join('') +
    text(90, 108, 'read as 000', MIDDLE) +
    text(250, 108, 'read as 111', MIDDLE) +
    text(170, 84, 'd = 3', MIDDLE);
  figures['hamming'] = figure(
    340,
    136,
    b,
    'Code words 000 and 111. One error stays nearer to the right word, so it can be corrected.',
  );
}

// Sampling
{
  let d = '';
  const y = (x: number) => 66 - 34 * Math.sin((x - 30) / 42) - 10 * Math.sin((x - 30) / 17);
  for (let x = 30; x <= 320; x += 4) d += (x > 30 ? 'L' : 'M') + x + ' ' + y(x).toFixed(1);
  let s = '';
  for (let x = 44; x <= 320; x += 20)
    s +=
      path(`M${x} 122V${y(x).toFixed(1)}`, 'c2') +
      `<circle class="dot" cx="${x}" cy="${y(x).toFixed(1)}" r="3"/>`;
  figures['sampling'] = figure(
    350,
    146,
    path('M24 122H332') + path(d, 'c1') + s + text(180, 140, 'time', MIDDLE),
    'Sampling: only the height at each orange line is kept and sent as a number.',
  );
}

// Constellations
{
  const ax = (x: number) => path(`M${x - 44} 60H${x + 44}M${x} 16V104`),
    p = (x: number, y: number) => `<circle class="dot" cx="${x}" cy="${y}" r="4"/>`;
  const q = [];
  for (const i of [-30, -10, 10, 30]) for (const j of [-30, -10, 10, 30]) q.push(p(296 + i, 60 + j));
  const b =
    ax(60) +
    p(30, 60) +
    p(90, 60) +
    ax(178) +
    [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ]
      .map(([i, j]) => p(178 + 21 * i, 60 + 21 * j))
      .join('') +
    ax(296) +
    q.join('') +
    text(60, 124, 'BPSK', MIDDLE) +
    text(60, 138, '1 bit', MIDDLE) +
    text(178, 124, 'QPSK', MIDDLE) +
    text(178, 138, '2 bits', MIDDLE) +
    text(296, 124, '16-QAM', MIDDLE) +
    text(296, 138, '4 bits', MIDDLE) +
    text(30, 48, '0', MIDDLE) +
    text(90, 48, '1', MIDDLE);
  figures['constellation'] = figure(
    350,
    146,
    b,
    'Each point is one symbol. More points carry more bits, but they are closer together.',
  );
}

// FDM and TDM
{
  const c = ['pside', 'nside', 'part', 'dep1'];
  let b = path('M30 20V110H165M190 20V110H330');
  [0, 1, 2, 3].forEach((i) => {
    b +=
      `<rect class="${c[i]}" x="34" y="${88 - i * 21}" width="124" height="17"/>` +
      text(96, 101 - i * 21, 'user ' + (i + 1), MIDDLE);
  });
  [0, 1, 2, 3, 4, 5].forEach((i) => {
    b +=
      `<rect class="${c[i % 4]}" x="${194 + i * 22}" y="26" width="19" height="80"/>` +
      text(203.5 + i * 22, 70, (i % 4) + 1, MIDDLE);
  });
  b +=
    text(98, 126, 'time', MIDDLE) +
    text(260, 126, 'time', MIDDLE) +
    text(30, 14, 'frequency', MIDDLE + ' dx="14"') +
    text(204, 14, 'frequency', MIDDLE) +
    text(98, 142, 'FDM', MIDDLE) +
    text(260, 142, 'TDM', MIDDLE);
  figures['fdm-tdm'] = figure(
    350,
    148,
    b,
    'FDM: everyone has a part of the band all the time. TDM: everyone has the whole band for a short time.',
  );
}

// OSI
{
  const n = ['Application', 'Presentation', 'Session', 'Transport', 'Network', 'Data link', 'Physical'],
    e = [
      'web, mail',
      'format, secrecy',
      'open and close',
      'TCP, UDP',
      'router, IP',
      'switch, MAC',
      'cable, hub',
    ];
  figures['osi'] = figure(
    330,
    176,
    n
      .map(
        (x, i) =>
          `<rect class="${i < 3 ? 'pside' : i < 4 ? 'dep1' : 'nside'}" x="50" y="${6 + i * 24}" width="120" height="21" rx="3"/>` +
          text(36, 21 + i * 24, 7 - i, MIDDLE) +
          text(110, 21 + i * 24, x, MIDDLE) +
          text(184, 21 + i * 24, e[i]),
      )
      .join(''),
    'Data goes down the floors at the sender and up again at the receiver.',
  );
}

// Cells
{
  const hx = (x: number, y: number, r = 24) =>
    'M' +
    [0, 1, 2, 3, 4, 5]
      .map(
        (k) =>
          (x + r * Math.cos((k * Math.PI) / 3)).toFixed(1) +
          ' ' +
          (y + r * Math.sin((k * Math.PI) / 3)).toFixed(1),
      )
      .join('L') +
    'Z';
  let b = '';
  const w = 36,
    h = 41.6,
    cl = ['pside', 'nside', 'dep1'];
  for (let c = 0; c < 8; c++)
    for (let r = 0; r < 3; r++) {
      const x = 44 + c * w,
        y = 30 + r * h + (c % 2 ? h / 2 : 0);
      b +=
        `<path class="${cl[(c % 2 ? 2 * r + 1 + 0 : 2 * r) % 3]}" style="stroke:currentColor;stroke-width:1" d="${hx(x, y)}"/>` +
        text(x, y + 4, 'ABC'[(c % 2 ? 2 * r + 1 : 2 * r) % 3], MIDDLE);
    }
  figures['cells'] = figure(
    345,
    158,
    b,
    'Cluster of 3: cells with the same letter use the same frequencies. They never touch each other.',
  );
}

// Fibre
{
  const b =
    '<rect class="pside" x="40" y="24" width="280" height="96"/><rect class="nside" x="40" y="48" width="280" height="48"/>' +
    path('M8 92L40 72L88 49L136 95L184 49L232 95L280 49L320 88', 'c2') +
    path('M4 72H336', 'dash') +
    text(180, 40, 'cladding, n₂ (smaller)', MIDDLE) +
    text(180, 112, 'cladding', MIDDLE) +
    text(184, 88, 'core, n₁', MIDDLE);
  figures['fibre'] = figure(
    345,
    130,
    b,
    'A ray that enters within the acceptance angle is reflected again and again inside the core.',
  );
}

// IoT chain
{
  const bx = (x: number, c: string, a: string, b2: string) =>
    `<rect class="${c}" x="${x}" y="24" width="68" height="44" rx="4"/>` +
    text(x + 34, 43, a, MIDDLE) +
    text(x + 34, 57, b2, MIDDLE);
  const ar = (x: number) => path(`M${x} 46H${x + 17}M${x + 11} 41l6 5-6 5`);
  figures['iot'] = figure(
    350,
    104,
    bx(6, 'nside', 'sensor', 'node') +
      ar(75) +
      bx(94, 'part', 'gateway', 'radio, IP') +
      ar(163) +
      bx(182, 'dep1', 'cloud', 'or edge') +
      ar(251) +
      bx(270, 'pside', 'app', 'people') +
      path('M304 68V88H40V68M35 75l5-7 5 7') +
      text(172, 102, 'command to an actuator', MIDDLE),
    'Data goes up, decisions come back.',
  );
}
