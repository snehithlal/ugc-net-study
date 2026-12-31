import { num, f, p10, type ProblemSet } from './kit.ts';
const sq = Math.sqrt,
  PI = Math.PI,
  g = (x: number) => f(x, 3);
export const problems: ProblemSet = {
  'rectifiers-regulators': [
    num(
      'E',
      {
        v: [6, 9, 12, 15, 18, 24],
        t: [
          ['half wave', 1, 'V<sub>m</sub>/π'],
          ['bridge', 2, '2V<sub>m</sub>/π'],
        ],
      },
      ({ v, t }) => [
        `An ideal ${t[0]} rectifier has an input of ${v} V RMS. The average output is`,
        (t[1] * v * sq(2)) / PI,
        'V',
        [((3 - t[1]) * v * sq(2)) / PI, v, (t[1] * v) / PI],
        `Peak: V<sub>m</sub> = 1.414 × ${v} = ${f(v * sq(2))} V.\nAverage = ${t[2]} = @.`,
      ],
    ),
    num(
      'M',
      { i: [50, 100, 200, 500], c: [470, 1000, 2200] },
      ({ i, c }) => [
        `A full wave rectifier on 50 Hz mains has a ${c} µF filter and a load of ${i} mA. The peak to peak ripple is about`,
        (i * 1000) / (100 * c),
        'V',
        [(i * 1000) / (50 * c), (i * 1000) / (200 * c), i / c],
        `Ripple frequency = 100 Hz.\nV<sub>r</sub> = I/(fC) = ${i} mA/(100 × ${c} µF) = @.`,
      ],
      { d: 3 },
    ),
    num('E', { a: [220, 240], b: [220, 390, 470, 720, 1000, 1500, 2000] }, ({ a, b }) => [
      `An LM317 has R₁ = ${a} Ω and R₂ = ${b} Ω. Its output is about`,
      1.25 * (1 + b / a),
      'V',
      [(1.25 * b) / a, 1.25 * (1 + a / b), 1 + b / a],
      `V<sub>o</sub> = 1.25(1 + R₂/R₁).\nR₂/R₁ = ${g(b / a)}.\n1.25 × ${g(1 + b / a)} = @.`,
    ]),
    num('E', { v: [9, 12, 15, 20], o: [5, 8], i: [0.2, 0.5, 1] }, ({ v, o, i }) => [
      `A 78${String(o).padStart(2, '0')} regulator gets ${v} V and gives ${i} A. The heat it must lose is`,
      (v - o) * i,
      'W',
      [v * i, o * i, (v + o) * i],
      `It drops ${v} − ${o} = ${v - o} V at ${i} A.\nP = ${v - o} × ${i} = @.`,
    ]),
    num(
      'M',
      { n: [10.5, 12.6, 15.5, 21], l: [10, 12, 15, 20] },
      ({ n, l }) =>
        n <= l || n > l * 1.2
          ? null
          : [
              `A supply gives ${n} V with no load and ${l} V at full load. Its load regulation is`,
              ((n - l) / l) * 100,
              '%',
              [((n - l) / n) * 50, (l / n) * 100, n - l],
              `(V<sub>NL</sub> − V<sub>FL</sub>)/V<sub>FL</sub> = (${n} − ${l})/${l} = @.`,
            ],
      { n: 3 },
    ),
  ],
  'bjt-biasing': [
    num(
      'E',
      { a: [0.95, 0.96, 0.98, 0.99, 0.995] },
      ({ a }) => [
        `A transistor has α = ${a}. Its β is`,
        a / (1 - a),
        '',
        [a / (1 + a), 1 / (1 - a), (a * 100) / 2],
        `β = α/(1 − α) = ${a}/${f(1 - a, 4)} = @.`,
      ],
      { d: 1 },
    ),
    num('M', { v: [9, 12, 15, 20], r: [200, 300, 470, 500], b: [50, 100, 150] }, ({ v, r, b }) => [
      `In fixed bias V<sub>CC</sub> = ${v} V, R<sub>B</sub> = ${r} kΩ, β = ${b} and V<sub>BE</sub> = 0.7 V. The collector current is`,
      ((v - 0.7) / r) * b,
      'mA',
      [(v / r) * b * 1.2, (((v - 0.7) / r) * 1000) / b, ((v - 0.7) / r) * (b + 1) * 2],
      `I<sub>B</sub> = (${v} − 0.7)/${r} kΩ = ${f(((v - 0.7) / r) * 1000, 1)} µA.\nI<sub>C</sub> = ${b} × I<sub>B</sub> = @.`,
    ]),
    num('M', { v: [10, 12, 15, 20], a: [10, 20, 40], b: [5, 10], e: [0.5, 1, 2] }, ({ v, a, b, e }) => {
      const x = (v * b) / (a + b) - 0.7;
      return x < 0.5
        ? null
        : [
            `Divider bias: V<sub>CC</sub> = ${v} V, R₁ = ${a} kΩ, R₂ = ${b} kΩ, R<sub>E</sub> = ${e} kΩ and β is large. The emitter current is`,
            x / e,
            'mA',
            [(x + 0.7) / e, v / (a + b), x / (2 * e)],
            `V<sub>B</sub> = ${v} × ${b}/${a + b} = ${f(x + 0.7)} V.\nV<sub>E</sub> = ${f(x + 0.7)} − 0.7 = ${f(x)} V.\nI<sub>E</sub> = ${f(x)}/${e} kΩ = @.`,
          ];
    }),
    num('E', { v: [10, 12, 20], c: [2, 4, 5], i: [1, 1.5, 2] }, ({ v, c, i }) =>
      v - c * i < 1
        ? null
        : [
            `A CE stage has V<sub>CC</sub> = ${v} V, R<sub>C</sub> = ${c} kΩ, no R<sub>E</sub>, and I<sub>C</sub> = ${i} mA. V<sub>CE</sub> is`,
            v - c * i,
            'V',
            [c * i, v, v - (c * i) / 2],
            `Drop in R<sub>C</sub>: ${c} × ${i} = ${f(c * i)} V.\nV<sub>CE</sub> = ${v} − ${f(c * i)} = @.`,
          ],
    ),
  ],
  amplifiers: [
    num(
      'E',
      { i: [0.5, 1, 1.3, 2, 2.6], r: [2, 3, 4, 5] },
      ({ i, r }) => [
        `A CE amplifier has I<sub>E</sub> = ${i} mA and R<sub>C</sub> = ${r} kΩ, with the emitter bypassed and no load. Its voltage gain is about`,
        (-r * 1000 * i) / 26,
        '',
        [(r * 1000 * i) / 26, (-r * 26) / i, -r * i],
        `r<sub>e</sub> = 26 mV/${i} mA = ${f(26 / i)} Ω.\nA = −R<sub>C</sub>/r<sub>e</sub> = −${r * 1000}/${f(26 / i)} = @.`,
      ],
      { d: 0 },
    ),
    num('M', { v: [10, 12, 15, 20, 30], r: [4, 8, 16] }, ({ v, r }) => [
      `A class B push-pull amplifier with ±${v} V supplies drives ${r} Ω. The largest ideal output power is`,
      (v * v) / (2 * r),
      'W',
      [(v * v) / r, (v * v) / (4 * r), (2 * v * v) / (PI * r)],
      `P = V<sub>CC</sub>²/(2R<sub>L</sub>) = ${v * v}/${2 * r} = @.`,
    ]),
    num(
      'M',
      { n: [2, 3, 4], h: [100, 200, 500] },
      ({ n, h }) => [
        `${n} identical stages, each with an upper cut-off of ${h} kHz, are cascaded. The overall upper cut-off is`,
        h * sq(2 ** (1 / n) - 1),
        'kHz',
        [h / n, h, h / sq(n)],
        `f = f<sub>H</sub>√(2<sup>1/n</sup> − 1).\nFor n = ${n} the root is ${g(sq(2 ** (1 / n) - 1))}.\n${h} × ${g(sq(2 ** (1 / n) - 1))} = @.`,
      ],
      { d: 1 },
    ),
    num('E', { c: [2, 3, 5], a: [49, 99, 199] }, ({ c, a }) => [
      `An inverting amplifier of gain −${a} has ${c} pF between input and output. By the Miller effect the extra input capacitance is`,
      c * (1 + a),
      'pF',
      [c, (c * a) / 2, c / (1 + a)],
      `C = C<sub>f</sub>(1 + A) = ${c} × ${a + 1} = @.`,
    ]),
  ],
  feedback: [
    num(
      'E',
      { a: [100, 200, 500, 1000], b: [0.01, 0.02, 0.05, 0.1] },
      ({ a, b }) => [
        `An amplifier has A = ${a} and negative feedback with β = ${b}. The closed-loop gain is`,
        a / (1 + a * b),
        '',
        [a / Math.abs(1 - a * b || 0.5), 1 / b, a * b],
        `1 + Aβ = 1 + ${f(a * b)} = ${f(1 + a * b)}.\nA<sub>f</sub> = ${a}/${f(1 + a * b)} = @.`,
      ],
      { n: 6 },
    ),
    num(
      'M',
      { d: [10, 20, 50, 100], p: [5, 10, 20] },
      ({ d, p }) => [
        `The open-loop gain of an amplifier changes by ${p}%. If 1 + Aβ = ${d}, the closed-loop gain changes by`,
        p / d,
        '%',
        [p, (p * d) / 100, d / p],
        `The change is divided by 1 + Aβ.\n${p}/${d} = @.`,
      ],
      { d: 3 },
    ),
    num('E', { b: [10, 20, 50, 100], d: [5, 10, 20] }, ({ b, d }) => [
      `An amplifier has a bandwidth of ${b} kHz. With negative feedback of 1 + Aβ = ${d}, the bandwidth is`,
      b * d,
      'kHz',
      [b / d, b, b + d],
      `Bandwidth is multiplied by 1 + Aβ.\n${b} × ${d} = @. The gain is divided by the same factor.`,
    ]),
    num(
      'M',
      {
        r: [1, 2, 5, 10],
        d: [10, 25, 50],
        k: [
          ['series mixing', 'input', 1],
          ['voltage sampling', 'output', -1],
          ['shunt mixing', 'input', -1],
          ['current sampling', 'output', 1],
        ],
      },
      ({ r, d, k }) => [
        `An amplifier has an ${k[1]} resistance of ${r} kΩ. With ${k[0]} and 1 + Aβ = ${d}, it becomes`,
        r * d ** k[2],
        'kΩ',
        [r * d ** -k[2], r, r + d],
        `${k[0][0].toUpperCase() + k[0].slice(1)} ${k[2] > 0 ? 'raises' : 'lowers'} the ${k[1]} resistance by the factor ${d}.\n${r} ${k[2] > 0 ? '×' : '÷'} ${d} = @.`,
      ],
      { d: 3, n: 6 },
    ),
  ],
  oscillators: [
    num(
      'M',
      { r: [1, 2.2, 4.7, 10], c: [1, 10, 100] },
      ({ r, c }) => {
        const F = 1 / (2 * PI * r * 1e3 * c * 1e-9);
        return [
          `A Wien bridge oscillator has R = ${r} kΩ and C = ${c} nF. It oscillates at about`,
          F / 1000,
          'kHz',
          [F / 1000 / sq(6), (F * 2 * PI) / 1000, F / 2000],
          `f = 1/(2πRC).\nRC = ${f(r * c)} µs.\nf = @. The √6 belongs to the phase shift oscillator.`,
        ];
      },
      { d: 3 },
    ),
    num(
      'M',
      { r: [1, 2.2, 4.7, 10], c: [1, 10, 100] },
      ({ r, c }) => {
        const F = 1 / (2 * PI * r * 1e3 * c * 1e-9 * sq(6));
        return [
          `An RC phase shift oscillator has R = ${r} kΩ and C = ${c} nF. It oscillates at about`,
          F / 1000,
          'kHz',
          [(F * sq(6)) / 1000, (F * 6) / 1000, F / 1000 / sq(6)],
          `f = 1/(2πRC√6).\n1/(2πRC) = ${f((F * sq(6)) / 1000, 3)} kHz.\nDivide by 2.449: @.`,
        ];
      },
      { d: 3 },
    ),
    num('M', { a: [100, 200, 470, 1000], b: [100, 200, 1000], l: [1, 5, 10, 50] }, ({ a, b, l }) => {
      const C = (a * b) / (a + b),
        F = 1 / (2 * PI * sq(l * 1e-6 * C * 1e-12)) / 1e6;
      return [
        `A Colpitts oscillator has C₁ = ${a} pF, C₂ = ${b} pF and L = ${l} µH. Its frequency is about`,
        F,
        'MHz',
        [1 / (2 * PI * sq(l * 1e-6 * (a + b) * 1e-12)) / 1e6, F * 2 * PI, F / 2],
        `C₁ and C₂ are in series: ${a} × ${b}/${a + b} = ${f(C, 1)} pF.\nf = 1/(2π√(LC)) = @.`,
      ];
    }),
    num(
      'M',
      { a: [20, 50, 100], b: [30, 50, 100, 200], c: [100, 250, 1000] },
      ({ a, b, c }) => {
        const F = 1 / (2 * PI * sq((a + b) * 1e-6 * c * 1e-12)) / 1e6;
        return [
          `A Hartley oscillator has L₁ = ${a} µH, L₂ = ${b} µH (no mutual inductance) and C = ${c} pF. Its frequency is about`,
          F,
          'MHz',
          [1 / (2 * PI * sq(((a * b) / (a + b)) * 1e-6 * c * 1e-12)) / 1e6, F * 2 * PI, F * 2],
          `The coils are in series: L = ${a} + ${b} = ${a + b} µH.\nf = 1/(2π√(LC)) = @.`,
        ];
      },
      { d: 3 },
    ),
  ],
  'comparators-schmitt': [
    num('M', { v: [10, 12, 13, 14], a: [1, 2, 5, 10], b: [10, 20, 40, 90] }, ({ v, a, b }) => [
      `An inverting Schmitt trigger has V<sub>sat</sub> = ±${v} V, R₁ = ${a} kΩ (to ground) and R₂ = ${b} kΩ (to the output). Its upper switching level is`,
      (v * a) / (a + b),
      'V',
      [(v * a) / b, (2 * v * a) / (a + b), (v * b) / (a + b)],
      `V<sub>UT</sub> = V<sub>sat</sub> × R₁/(R₁ + R₂) = ${v} × ${a}/${a + b} = @.`,
    ]),
    num('M', { v: [10, 12, 15], a: [1, 2, 5, 10], b: [10, 20, 50, 90] }, ({ v, a, b }) => [
      `An inverting Schmitt trigger has V<sub>sat</sub> = ±${v} V, R₁ = ${a} kΩ and R₂ = ${b} kΩ. Its hysteresis voltage is`,
      (2 * v * a) / (a + b),
      'V',
      [(v * a) / (a + b), (2 * v * a) / b, 2 * v],
      `Levels: ±${v} × ${a}/${a + b} = ±${f((v * a) / (a + b))} V.\nThe difference between them: @.`,
    ]),
    num('H', { v: [10, 12], h: [1, 2, 3, 4], a: [1, 2, 10] }, ({ v, h, a }) => [
      `An inverting Schmitt trigger with V<sub>sat</sub> = ±${v} V needs a hysteresis of ${h} V. If R₁ = ${a} kΩ, R₂ must be`,
      a * ((2 * v) / h - 1),
      'kΩ',
      [(a * 2 * v) / h, a * (v / h - 1), (a * h) / v],
      `V<sub>H</sub> = 2V<sub>sat</sub>R₁/(R₁ + R₂).\nSo (R₁ + R₂)/R₁ = ${2 * v}/${h} = ${f((2 * v) / h)}.\nR₂ = ${a} × (${f((2 * v) / h)} − 1) = @.`,
    ]),
    num('E', { p: [-3, -1, 0.5, 2, 4], n: [-2, 0, 1, 3], s: [5, 12, 15] }, ({ p, n, s }) =>
      (p as number) === n
        ? null
        : [
            `A comparator with ±${s} V output levels has V₊ = ${f(p)} V and V₋ = ${f(n)} V. Its output is`,
            p > n ? s : -s,
            'V',
            [p > n ? -s : s, 0, p - n],
            `Compare the inputs: V₊ is ${p > n ? 'larger' : 'smaller'}.\nSo the output goes to @.`,
          ],
    ),
  ],
  'instrumentation-amp': [
    num('M', { r: [10, 20, 25, 50], g0: [0.2, 0.5, 1, 2] }, ({ r, g0 }) => [
      `A three op-amp instrumentation amplifier has R = ${r} kΩ, R<sub>G</sub> = ${g0} kΩ and a second stage gain of 1. Its gain is`,
      1 + (2 * r) / g0,
      '',
      [(2 * r) / g0, 1 + r / g0, r / g0],
      `G = 1 + 2R/R<sub>G</sub> = 1 + ${2 * r}/${g0} = @.`,
    ]),
    num(
      'M',
      { G: [11, 21, 51, 101, 201], r: [10, 25, 50] },
      ({ G, r }) => [
        `An instrumentation amplifier with R = ${r} kΩ (second stage gain 1) needs a gain of ${G}. R<sub>G</sub> must be`,
        (2 * r) / (G - 1),
        'kΩ',
        [(2 * r) / G, r / (G - 1), (2 * r * (G - 1)) / 1000],
        `G − 1 = 2R/R<sub>G</sub>.\nR<sub>G</sub> = ${2 * r}/${G - 1} = @.`,
      ],
      { d: 3 },
    ),
    num(
      'M',
      { a: [100, 200, 500, 1000], c: [80, 100, 120], v: [1, 2, 5] },
      ({ a, c, v }) => [
        `An amplifier has a differential gain of ${a} and a CMRR of ${c} dB. A common-mode input of ${v} V gives an output of`,
        ((v * a) / 10 ** (c / 20)) * 1000,
        'mV',
        [((v * a) / 10 ** (c / 10)) * 1000 || 1, v * a, (v / 10 ** (c / 20)) * 1000],
        `CMRR as a ratio: 10<sup>${c}/20</sup> = ${p10(c / 20)}.\nA<sub>cm</sub> = ${a}/${p10(c / 20)} = ${f(a / 10 ** (c / 20))}.\nOutput = ${v} V × that = @.`,
      ],
      { d: 3 },
    ),
    num('E', { a: [2.01, 1.505, 3.02], b: [2, 1.5, 3], G: [100, 200] }, ({ a, b, G }) => {
      const d = Math.round((a - b) * 1000);
      return d <= 0 || d > 25
        ? null
        : [
            `An instrumentation amplifier with a gain of ${G} has inputs of ${a} V and ${b} V. Its output is`,
            (d * G) / 1000,
            'V',
            [a * G, (a + b) / 2, (d * G) / 100],
            `Difference: ${d} mV.\nOutput = ${d} mV × ${G} = @. The common part is removed.`,
          ];
    }),
  ],
  multivibrators: [
    num(
      'M',
      { a: [1, 2, 4.7, 10], b: [10, 22, 47, 68], c: [0.01, 0.1, 1] },
      ({ a, b, c }) => {
        const F = 1.44 / ((a + 2 * b) * 1e3 * c * 1e-6);
        return [
          `An astable 555 has R<sub>A</sub> = ${a} kΩ, R<sub>B</sub> = ${b} kΩ and C = ${c} µF. Its frequency is about`,
          F,
          'Hz',
          [1.44 / ((a + b) * 1e3 * c * 1e-6), F / 1.44, F * 2.2],
          `R<sub>A</sub> + 2R<sub>B</sub> = ${f(a + 2 * b)} kΩ.\nf = 1.44/(${f(a + 2 * b)} kΩ × ${c} µF) = @.`,
        ];
      },
      { d: 1 },
    ),
    num('E', { r: [10, 47, 100, 470, 1000], c: [0.1, 1, 10, 47] }, ({ r, c }) => [
      `A monostable 555 has R = ${r} kΩ and C = ${c} µF. Its pulse lasts`,
      1.1 * r * c,
      'ms',
      [0.69 * r * c, r * c, 1.44 * r * c],
      `T = 1.1RC. kΩ × µF = ms.\n1.1 × ${r} × ${c} = @.`,
    ]),
    num(
      'E',
      { a: [1, 2, 5, 10], b: [1, 5, 10, 20] },
      ({ a, b }) => [
        `An astable 555 has R<sub>A</sub> = ${a} kΩ and R<sub>B</sub> = ${b} kΩ. Its duty cycle is`,
        ((a + b) / (a + 2 * b)) * 100,
        '%',
        [
          (b / (a + 2 * b)) * 100,
          (a / (a + b)) * 100 === ((a + b) / (a + 2 * b)) * 100 ? 45 : (a / (a + b)) * 100,
          50,
        ],
        `D = (R<sub>A</sub> + R<sub>B</sub>)/(R<sub>A</sub> + 2R<sub>B</sub>) = ${a + b}/${a + 2 * b} = @.`,
      ],
      { d: 1 },
    ),
    num(
      'M',
      {
        v: [5, 8, 10, 12],
        d: [
          ['negative', 'top', -1],
          ['positive', 'bottom', 1],
        ],
      },
      ({ v, d }) => [
        `A sine of ${v} V peak passes an ideal ${d[0]} clamper that holds its ${d[1]} at 0 V. The output swings between 0 and`,
        d[2] * 2 * v,
        'V',
        [d[2] * v, -d[2] * 2 * v, d[2] * 4 * v],
        `Peak to peak stays ${2 * v} V.\nThe ${d[1]} is at 0, so the other end is at @.`,
      ],
    ),
  ],
  pll: [
    num(
      'E',
      { r: [10, 25, 50, 100, 200], n: [87, 100, 500, 947, 1021] },
      ({ r, n }) => [
        `A PLL synthesiser has a reference of ${r} kHz at the phase detector and N = ${n}. Its output is`,
        (r * n) / 1000,
        'MHz',
        [n / r, (r * n) / 2000, (r * (n + 10)) / 1000],
        `f<sub>out</sub> = N × f<sub>ref</sub> = ${n} × ${r} kHz = @.`,
      ],
      { d: 3, n: 6 },
    ),
    num('M', { f0: [5, 10, 20, 50], v: [10, 12, 20, 24] }, ({ f0, v }) => [
      `A 565 PLL has a free running frequency of ${f0} kHz and a total supply of ${v} V. Its lock range on each side is`,
      (8 * f0) / v,
      'kHz',
      [f0 / v, (8 * v) / f0, (16 * f0) / v],
      `f<sub>L</sub> = ±8f<sub>o</sub>/V = ±8 × ${f0}/${v} = @.`,
    ]),
    num('M', { r: [2, 5, 10, 20], c: [0.001, 0.01, 0.1] }, ({ r, c }) => [
      `A 565 PLL has R₁ = ${r} kΩ and C₁ = ${c} µF. Its free running frequency is about`,
      1.2 / (4 * r * c),
      'kHz',
      [1 / (r * c), 1.2 / (r * c), 1.2 / (8 * r * c)],
      `f<sub>o</sub> = 1.2/(4R₁C₁).\nR₁C₁ = ${f(r * c)} ms.\nf<sub>o</sub> = 1.2/${f(4 * r * c)} = @.`,
    ]),
    num('M', { x: [4, 8, 10], m: [100, 200, 400], n: [250, 640, 880] }, ({ x, m, n }) => [
      `A ${x} MHz crystal is divided by ${m} and used as the reference of a PLL with N = ${n}. The output frequency is`,
      (x / m) * n,
      'MHz',
      [(x * m) / n, (x * n) / 1000, (x / m) * n * 2],
      `Reference = ${x}/${m} = ${f((x / m) * 1000)} kHz.\nOutput = ${n} × ${f((x / m) * 1000)} kHz = @.`,
    ]),
  ],
  'active-filters': [
    num('E', { n: [1, 2, 3, 4, 5], d: [1, 2] }, ({ n, d }) => [
      `A low-pass filter of order ${n} has its cut-off at 1 kHz. At ${10 ** d} kHz the signal is reduced by about`,
      20 * n * d,
      'dB',
      [(20 * n * d) / 2, 6 * n * d, 20 * n * d + 20],
      `${10 ** d} kHz is ${d} decade${d > 1 ? 's' : ''} above the cut-off.\nEach order gives 20 dB per decade: ${n} × 20 × ${d} = @.`,
    ]),
    num(
      'M',
      { r: [1, 2.2, 10, 15], c: [1, 10, 47, 100] },
      ({ r, c }) => {
        const F = 1 / (2 * PI * r * 1e3 * c * 1e-9);
        return [
          `A first-order active low-pass filter has R = ${r} kΩ and C = ${c} nF. Its cut-off frequency is`,
          F,
          'Hz',
          [F * 2 * PI, F / 2, F * 1.586],
          `f = 1/(2πRC); RC = ${f(r * c)} µs.\nf = @. The gain resistors do not change it.`,
        ];
      },
      { d: 0 },
    ),
    num('M', { k: [2, 3, 4], a: [30, 40, 60] }, ({ k, a }) => {
      const n = Math.ceil(a / (20 * Math.log10(k)) - 1e-9);
      return [
        `A Butterworth filter must reduce a signal at ${k} times its cut-off frequency by at least ${a} dB. The smallest order is`,
        n,
        '',
        [n - 1, n + 1, n + 2],
        `Reduction ≈ 20n log₁₀${k} = ${f(20 * Math.log10(k))}n dB.\nn ≥ ${a}/${f(20 * Math.log10(k))} = ${f(a / (20 * Math.log10(k)))}.\nRound up: @.`,
      ];
    }),
    num('M', { c: [1, 2, 5, 10], q: [10, 50, 100, 500] }, ({ c, q }) => [
      `A ${c} pF capacitor is switched at ${q} kHz. It behaves as a resistor of`,
      1000 / (c * q),
      'MΩ',
      [(c * q) / 1000 + 0.01, 1000 / c, 500 / (c * q)],
      `R = 1/(fC) = 1/(${q} × 10³ × ${c} × 10<sup>−12</sup>) = @.`,
    ]),
  ],
  'vf-converters': [
    num('E', { m: [10, 20, 100], v: [5, 10], x: [1.2, 2.5, 3.6, 4.5] }, ({ m, v, x }) => [
      `A V/F converter gives ${m} kHz at ${v} V. At ${x} V it gives`,
      (m * x) / v,
      'kHz',
      [(m * v) / x, m / x, (x * v) / m + 1],
      `The constant is ${m}/${v} = ${f(m / v)} kHz per volt.\n${f(m / v)} × ${x} = @.`,
    ]),
    num(
      'M',
      { v: [5, 10, 12], t: [10, 20, 50], q: [0.5, 1, 2, 5] },
      ({ v, t, q }) =>
        (v * t * q) / 1000 > v
          ? null
          : [
              `In an F/V converter each input cycle makes a pulse of ${v} V and ${t} µs. At ${q} kHz the average output is`,
              (v * t * q) / 1000,
              'V',
              [(v * t) / 1000 / q, v, (v * t * q) / 2000],
              `Average = height × width × frequency.\n${v} × ${t} × 10<sup>−6</sup> × ${q * 1000} = @.`,
            ],
      { d: 3 },
    ),
    num(
      'M',
      { q: [10, 100, 1000], t: [0.01, 0.1, 1] },
      ({ q, t }) => [
        `A V/F converter with a full scale of ${q} kHz is counted for ${t} s. The full scale count is`,
        q * 1000 * t,
        '',
        [q * t, (q * 1000) / t, q * 500 * t],
        `Count = frequency × time = ${q * 1000} × ${t} = @.\nA longer time gives a finer result.`,
      ],
      { d: 0 },
    ),
    num(
      'M',
      { v: [1, 2, 5, 10], r: [10, 20, 50], i: [1, 2], t: [5, 10, 50] },
      ({ v, r, i, t }) => [
        `In a charge balance converter V<sub>in</sub> = ${v} V, R = ${r} kΩ, I<sub>ref</sub> = ${i} mA and the one-shot time is ${t} µs. The output frequency is`,
        (v / r / i / t) * 1000,
        'kHz',
        [(v / r / t) * 1000 * i, (v * r) / i / t, (v / r / i / t) * 500],
        `Charge in = charge out: V/R = I<sub>ref</sub> t f.\nV/R = ${f(v / r, 3)} mA.\nf = ${f(v / r, 3)}/(${i} × ${t} µs) = @.`,
      ],
      { d: 3 },
    ),
  ],
};
