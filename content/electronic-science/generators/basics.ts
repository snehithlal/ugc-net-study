import { num, f, type ProblemSet } from './kit.ts';
export const problems: ProblemSet = {
  'basics-electricity': [
    num('E', { v: [5, 9, 12, 24], a: [2, 3, 4, 6], b: [1, 2, 6, 8, 12] }, ({ v, a, b }) =>
      a === b
        ? null
        : [
            `${a} kΩ and ${b} kΩ are in series across ${v} V. The voltage across the ${b} kΩ resistor is`,
            (v * b) / (a + b),
            'V',
            [(v * a) / (a + b), v / b, v / 2],
            `Divider: ${v} × ${b}/(${a} + ${b}) = @.`,
          ],
    ),
    num('E', { a: [3, 4, 6, 10, 20, 30], b: [6, 12, 15, 30, 60] }, ({ a, b }) =>
      a === b
        ? null
        : [
            `${a} Ω and ${b} Ω are in parallel. The total resistance is`,
            (a * b) / (a + b),
            'Ω',
            [a + b, (a + b) / 2, Math.abs(a - b)],
            `${a} × ${b}/(${a} + ${b}) = @. It is smaller than the smaller one.`,
          ],
    ),
    num('E', { p: [40, 60, 100, 500, 1000], v: [100, 200, 250] }, ({ p, v }) => [
      `A device is rated ${p} W at ${v} V. Its resistance is`,
      (v * v) / p,
      'Ω',
      [v / p, p / v, (v * p) / 1000],
      `R = V²/P = ${v * v}/${p} = @.`,
    ]),
    num('E', { i: [0.5, 1, 1.5, 2, 3], t: [5, 10, 20, 30] }, ({ i, t }) => [
      `A current of ${i} A flows for ${t} minutes. The charge moved is`,
      i * t * 60,
      'C',
      [i * t, (i / t) * 60, (t * 60) / i + 1],
      `Q = It = ${i} × ${t * 60} s = @.`,
    ]),
  ],
  'basics-parts': [
    num('E', { a: [2, 3, 4, 6, 10], b: [6, 10, 12, 15, 30] }, ({ a, b }) =>
      a === b
        ? null
        : [
            `${a} µF and ${b} µF are in series. The total capacitance is`,
            (a * b) / (a + b),
            'µF',
            [a + b, (a + b) / 2, Math.abs(a - b)],
            `In series use product over sum: ${a * b}/${a + b} = @.`,
          ],
    ),
    num('E', { c: [1, 2, 4.7, 10, 22, 100], r: [1, 2, 4.7, 10, 100] }, ({ r, c }) => [
      `A ${c} µF capacitor charges through ${r} kΩ. The time constant is`,
      r * c,
      'ms',
      [r / c + 0.5, 5 * r * c, (r * c) / 1000],
      `τ = RC. kΩ × µF = ms, so ${r} × ${c} = @.`,
    ]),
    num('M', { c: [10, 20, 50, 100, 200], v: [10, 20, 50, 100] }, ({ c, v }) => [
      `The energy in a ${c} µF capacitor charged to ${v} V is`,
      (c * v * v) / 2000,
      'mJ',
      [(c * v * v) / 1000, (c * v) / 2000, (c * v) / 1000],
      `E = ½CV² = ½ × ${c} µF × ${v * v} = @.`,
    ]),
    num('E', { b: [50, 80, 100, 150, 200], i: [1, 2, 4, 5, 10] }, ({ b, i }) => [
      `A transistor has β = ${b} and a collector current of ${i} mA. Its base current is`,
      (i * 1000) / b,
      'µA',
      [i * b, (i * 1000) / (b * 10), i * 1000],
      `I<sub>B</sub> = I<sub>C</sub>/β = ${i} mA/${b} = @.`,
    ]),
  ],
  'basics-signals': [
    num('E', { r: [3, 5, 6, 8, 12, 30], x: [4, 8, 12, 16, 40] }, ({ r, x }) => [
      `A circuit has R = ${r} Ω in series with a reactance of ${x} Ω. The size of its impedance is`,
      Math.hypot(r, x),
      'Ω',
      [r + x, Math.abs(r - x) || 1, (r * x) / (r + x)],
      `Z = √(${r}² + ${x}²) = @.`,
    ]),
    num(
      'E',
      { m: [1, 10, 30, 60, 100, 300, 600, 1000, 2400] },
      ({ m }) => [
        `The wavelength of a ${m} MHz radio wave in air is`,
        300 / m,
        'm',
        [m / 300, 3000 / m, 30 / m],
        `λ = c/f = 3 × 10<sup>8</sup>/(${m} × 10<sup>6</sup>) = @. Shortcut: 300 ÷ MHz.`,
      ],
      { d: 3 },
    ),
    num('E', { v: [5, 10, 20, 50, 100, 325] }, ({ v }) => [
      `A sine wave has a peak of ${v} V. Its RMS value is`,
      v / Math.SQRT2,
      'V',
      [(v * 2) / Math.PI, v * Math.SQRT2, v / 2],
      `${v}/√2 = @.`,
    ]),
    num(
      'M',
      { l: [1, 2, 5, 10, 50], k: [1, 5, 10, 100] },
      ({ l, k }) => [
        `The reactance of a ${l} mH coil at ${k} kHz is`,
        2 * Math.PI * l * k,
        'Ω',
        [l * k, (1 / (2 * Math.PI * l * k)) * 1000, 2 * Math.PI * l * k * 10],
        `X = 2πfL = 2π × ${k} × 10³ × ${l} × 10<sup>−3</sup> = @.`,
      ],
      { d: 1 },
    ),
  ],
  'basics-maths': [
    num(
      'E',
      { r: [2, 4, 5, 10, 20, 50, 100, 1000] },
      ({ r }) => [
        `An amplifier has a voltage gain of ${r}. In decibels this is`,
        20 * Math.log10(r),
        'dB',
        [10 * Math.log10(r), r, 20 * Math.log10(r) + 3],
        `20 log<sub>10</sub>${r} = @.`,
      ],
      { d: 1 },
    ),
    num('E', { a: [10, 20, 30, 40], b: [3, 6, 10, 26], c: [6, 12, 20] }, ({ a, b, c }) => [
      `Three stages have gains of ${a} dB, ${b} dB and −${c} dB. The total gain is`,
      a + b - c,
      'dB',
      [a + b + c, (a * b) / c, a - b - c],
      `Decibels simply add: ${a} + ${b} − ${c} = @.`,
    ]),
    num(
      'M',
      { d: [10, 13, 17, 20, 23, 27, 33, 40] },
      ({ d }) => [
        `A power of ${d} dBm is about`,
        10 ** (d / 10),
        'mW',
        [d, 10 ** (d / 20), 10 ** (d / 10) * 10],
        `P = 10<sup>${d}/10</sup> mW = @.`,
      ],
      { d: 0 },
    ),
    num(
      'M',
      { a: [3, 5, 6, 8], b: [4, 12, 8, 15] },
      ({ a, b }) => [
        `The angle of the complex number ${a} + j${b} is`,
        (Math.atan2(b, a) * 180) / Math.PI,
        '°',
        [(Math.atan2(a, b) * 180) / Math.PI, Math.hypot(a, b), 180 - (Math.atan2(b, a) * 180) / Math.PI],
        `θ = tan<sup>−1</sup>(${b}/${a}) = @. The size is ${f(Math.hypot(a, b))}.`,
      ],
      { d: 1 },
    ),
  ],
};
