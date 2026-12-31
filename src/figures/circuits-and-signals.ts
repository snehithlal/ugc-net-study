import { figure, text, MIDDLE, path, resistor, dot, ground, source, curve, type Figures } from './kit.ts';

export const figures: Figures = {};

// Thevenin
{
  const b =
    `<rect class="part" x="20" y="34" width="110" height="96"/>${text(75, 78, 'any linear', MIDDLE)}${text(75, 94, 'circuit', MIDDLE)}` +
    path('M130 50H172M130 114H172') +
    dot(172, 50) +
    dot(172, 114) +
    text(180, 54, 'A') +
    text(180, 118, 'B') +
    text(205, 86, '=', MIDDLE + ' class="big"') +
    path('M260 66V50H282M332 50H372M260 98V114H372') +
    source(260, 82, 'V_TH') +
    resistor(282, 50, 'R_TH') +
    dot(372, 50) +
    dot(372, 114) +
    text(380, 54, 'A') +
    text(380, 118, 'B');
  figures['thevenin'] = figure(
    400,
    140,
    b,
    'Seen from terminals A and B, any mix of sources and resistors behaves like one source and one resistor.',
  );
}

// Max power
{
  const m = (x: number, y: number) => [50 + x * 62, 180 - y * 560];
  const b =
    path('M50 16V180H372') +
    path(
      curve((x) => x / (1 + x) ** 2, 0, 5, m),
      'c1',
    ) +
    path('M112 180V40', 'dash') +
    text(112, 196, 'R_L = R_TH', MIDDLE) +
    text(364, 196, 'R_L', 'text-anchor="end"') +
    text(44, 26, 'P', 'text-anchor="end"') +
    text(122, 34, 'peak: V²/4R_TH');
  figures['max-power'] = figure(
    380,
    206,
    b,
    'Load power rises, peaks when the load equals the source resistance, then slowly falls.',
  );
}

// Node with three resistors
{
  const b =
    source(40, 100, '12 V') +
    path('M40 84V40H90M140 40H300M40 116V160H300M200 40V78M200 122V160M300 40V78M300 122V160') +
    resistor(90, 40, '2 Ω') +
    resistor(200, 78, '4 Ω', 1) +
    resistor(300, 78, '4 Ω', 1) +
    dot(200, 40) +
    dot(200, 160) +
    text(200, 28, 'V = ?', MIDDLE) +
    ground(120, 160);
  figures['two-node'] = figure(
    360,
    186,
    b,
    'One unknown node. Write the three currents that leave it and add them to zero.',
  );
}

// Graph, tree and co-tree
{
  const P = [
      [20, 80],
      [65, 20],
      [110, 80],
      [65, 140],
    ],
    E = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [1, 3],
      [0, 2],
    ];
  const draw = (o: number, tw: null | number[], name: string) =>
    E.map(([a, c], i) =>
      path(
        `M${P[a][0] + o} ${P[a][1]}L${P[c][0] + o} ${P[c][1]}`,
        !tw ? 'w' : tw.includes(i) ? 'c1' : 'dash',
      ),
    ).join('') +
    P.map(([x, y]) => dot(x + o, y)).join('') +
    text(65 + o, 168, name, MIDDLE);
  figures['graph-tree'] = figure(
    360,
    176,
    draw(0, null, 'graph') + draw(118, [0, 1, 2], 'one tree') + draw(236, [0, 4, 1], 'another tree'),
    'Blue lines are twigs. Dashed lines are links. One graph has many trees.',
  );
}

// Building a square wave
{
  const map = (x: number, y: number) => [20 + x * 26, 88 - y * 52],
    sum = (n: number) => (x: number) => {
      let y = 0;
      for (let k = 1; k <= n; k += 2) y += ((4 / Math.PI) * Math.sin(k * x)) / k;
      return y;
    };
  const b =
    path('M20 88H350') +
    path(curve(sum(1), 0, 12.57, map), 'dash') +
    path(curve(sum(5), 0, 12.57, map), 'c2') +
    path(curve(sum(29), 0, 12.57, map, 700), 'c1') +
    text(26, 14, 'dashed: 1 sine') +
    text(130, 14, 'orange: 3 sines') +
    text(246, 14, 'blue: 15 sines');
  figures['square-build'] = figure(
    360,
    162,
    b,
    'Add more odd harmonics and the sum comes closer to a square wave. The small spikes at the edges stay.',
  );
}

// Aliasing: 9 samples of a fast wave also fit a slow one
{
  const map = (x: number, y: number) => [20 + x * 320, 70 - y * 42],
    F = 7,
    S = 8;
  let b =
    path('M20 70H346') +
    path(
      curve((x) => Math.sin(2 * Math.PI * F * x), 0, 1, map, 600),
      'w',
    ) +
    path(
      curve((x) => -Math.sin(2 * Math.PI * (S - F) * x), 0, 1, map),
      'c1',
    );
  for (let k = 0; k <= S; k++) {
    const [x, y] = map(k / S, Math.sin((2 * Math.PI * F * k) / S));
    b += dot(x, y);
  }
  figures['aliasing'] = figure(
    360,
    130,
    b,
    'Seven fast waves, but only eight samples (dots). The slow blue wave passes through the same dots, so the computer believes it is the slow one.',
  );
}

// s-plane to z-plane
{
  let b =
    '<rect class="nside" x="20" y="20" width="60" height="120" opacity=".7"/>' +
    path('M20 80H150M80 16V146') +
    text(50, 84, 'stable', MIDDLE) +
    text(80, 160, 's-plane', MIDDLE) +
    path('M166 80H200M193 74l7 6-7 6', 'arrow') +
    text(183, 66, 'z = e<tspan dy="-4" font-size="9">sT</tspan>', MIDDLE);
  b +=
    '<circle class="nside" cx="280" cy="80" r="46" opacity=".7"/>' +
    path('M220 80H345M280 16V146') +
    '<circle cx="280" cy="80" r="46" class="c1"/>' +
    text(280, 100, 'stable', MIDDLE) +
    text(330, 74, '1', MIDDLE) +
    text(280, 160, 'z-plane', MIDDLE);
  figures['s-to-z'] = figure(
    360,
    168,
    b,
    'The left half of the s-plane becomes the inside of the unit circle.',
  );
}

// Damping
{
  const map = (x: number, y: number) => [40 + x * 21, 160 - y * 88],
    R = (z: number) => (x: number) => {
      if (z < 1) {
        const w = Math.sqrt(1 - z * z);
        return 1 - Math.exp(-z * x) * (Math.cos(w * x) + (z / w) * Math.sin(w * x));
      }
      if (z === 1) return 1 - Math.exp(-x) * (1 + x);
      const r = Math.sqrt(z * z - 1),
        a = z - r,
        c = z + r;
      return 1 - (c * Math.exp(-a * x) - a * Math.exp(-c * x)) / (c - a);
    };
  const b =
    path('M40 15V160H345') +
    path('M40 72H345', 'dash') +
    path(curve(R(0.2), 0, 14.5, map), 'c2') +
    path(curve(R(1), 0, 14.5, map), 'c1') +
    path(curve(R(2.5), 0, 14.5, map), 'w') +
    text(116, 20, 'underdamped') +
    text(148, 96, 'critical') +
    text(200, 116, 'overdamped') +
    text(300, 176, 'time', MIDDLE);
  figures['damping'] = figure(
    360,
    184,
    b,
    'Step response. Critical damping is the quickest way to settle without swinging past.',
  );
}

// Series resonance
{
  const map = (x: number, y: number) => [40 + x * 145, 160 - y * 125],
    I = (q: number) => (x: number) => 1 / Math.sqrt(1 + q * q * (x - 1 / x) ** 2);
  const b =
    path('M40 15V160H345') +
    path(curve(I(12), 0.15, 2.05, map, 400), 'c1') +
    path(curve(I(2), 0.15, 2.05, map, 400), 'c2') +
    path('M185 30V160', 'dash') +
    text(185, 176, 'f<tspan dy="3" font-size="9">0</tspan>', MIDDLE) +
    text(206, 52, 'high Q: sharp') +
    text(262, 92, 'low Q: wide') +
    text(46, 14, 'current');
  figures['resonance'] = figure(
    360,
    184,
    b,
    'Current in a series RLC circuit. It is largest at the resonant frequency.',
  );
}

// Two-port box
{
  const b =
    '<rect class="part" x="120" y="30" width="120" height="100"/>' +
    path('M30 50H120M30 110H120M240 50H330M240 110H330') +
    path('M62 50H92M84 44l8 6-8 6M298 50H268M276 44l-8 6 8 6', 'arrow') +
    text(76, 38, 'I<tspan dy="3" font-size="9">1</tspan>', MIDDLE) +
    text(284, 38, 'I<tspan dy="3" font-size="9">2</tspan>', MIDDLE) +
    text(40, 84, 'V<tspan dy="3" font-size="9">1</tspan>', MIDDLE) +
    text(320, 84, 'V<tspan dy="3" font-size="9">2</tspan>', MIDDLE) +
    text(40, 64, '+', MIDDLE) +
    text(40, 106, '−', MIDDLE) +
    text(320, 64, '+', MIDDLE) +
    text(320, 106, '−', MIDDLE) +
    text(180, 84, 'network', MIDDLE);
  figures['two-port-box'] = figure(360, 142, b, 'Both currents are drawn entering the box.');
}

// Bode plot of one pole
{
  const X = (d: number) => 50 + d * 72,
    M = (dB: number) => 24 + -dB * 1.9,
    P = (a: number) => 124 + -a * 0.72;
  const mag = (d: number) => -10 * Math.log10(1 + 10 ** (2 * (d - 2))),
    ph = (d: number) => (-Math.atan(10 ** (d - 2)) * 180) / Math.PI;
  let b =
    path('M50 14V100H345M50 116V196H345') +
    path(`M${X(0)} ${M(0)}H${X(2)}L${X(3.95)} ${M(-39)}`, 'dash') +
    path(
      curve(mag, 0, 3.95, (d, y) => [X(d), M(y)]),
      'c1',
    ) +
    path(
      curve(ph, 0, 3.95, (d, y) => [X(d), P(y)]),
      'c2',
    ) +
    path(`M${X(2)} 14V196`, 'dash');
  b +=
    text(44, 28, '0 dB', 'text-anchor="end" class="sm"') +
    text(44, 100, '−40', 'text-anchor="end" class="sm"') +
    text(44, 128, '0°', 'text-anchor="end" class="sm"') +
    text(44, 192, '−90°', 'text-anchor="end" class="sm"') +
    text(X(2) + 6, 24, '3 dB below') +
    text(X(2) + 8, 154, '−45°') +
    text(286, 46, '−20 dB/decade', MIDDLE) +
    ['0.01', '0.1', '1', '10'].map((s, i) => text(X(i), 210, s, MIDDLE + ' class="sm"')).join('') +
    text(196, 224, 'frequency ÷ corner frequency', MIDDLE);
  figures['bode-one'] = figure(
    360,
    230,
    b,
    'One pole. The dashed ruler lines are close to the real curve everywhere except near the corner.',
  );
}
