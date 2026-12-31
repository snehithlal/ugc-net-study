import { f, num, type ProblemSet } from './kit.ts';
const sq = Math.sqrt,
  PI = Math.PI,
  g = (x: number) => f(x, 3),
  cd = (a: number) => Math.cos((a * PI) / 180);
export const problems: ProblemSet = {
  'power-devices': [
    num(
      'M',
      { v: [100, 311, 325, 400], a: [30, 45, 60, 90, 120] },
      ({ v, a }) => [
        `A half-wave controlled rectifier has a peak input of ${v} V, a resistive load and a firing angle of ${a}°. The average output is`,
        (v / (2 * PI)) * (1 + cd(a)),
        'V',
        [(v / PI) * (1 + cd(a)), (v / PI) * Math.max(cd(a), 0.1), (v / (2 * PI)) * (1 - cd(a) * 0.5)],
        `V = V<sub>m</sub>/(2π) × (1 + cos α).\ncos ${a}° = ${g(cd(a))}.\n${v}/6.283 × ${g(1 + cd(a))} = @.`,
      ],
      { d: 1 },
    ),
    num(
      'M',
      { v: [100, 311, 325, 400], a: [30, 45, 60, 120] },
      ({ v, a }) => [
        `A single-phase full converter with continuous current has a peak input of ${v} V and a firing angle of ${a}°. Its average output is`,
        ((2 * v) / PI) * cd(a),
        'V',
        [(v / PI) * (1 + cd(a)), (v / PI) * cd(a), (2 * v) / PI],
        `V = (2V<sub>m</sub>/π) cos α = ${f((2 * v) / PI, 1)} × ${g(cd(a))} = @.${a > 90 ? ' Negative: inverter mode.' : ''}`,
      ],
      { d: 1 },
    ),
    num(
      'M',
      { a: [0.3, 0.35, 0.4], b: [0.4, 0.45, 0.5], i: [5, 10, 20] },
      ({ a, b, i }) => [
        `In the two-transistor model of an SCR, α₁ = ${a}, α₂ = ${b} and I<sub>G</sub> = ${i} mA. If leakage is neglected, the anode current is`,
        (b * i) / (1 - a - b),
        'mA',
        [(a * i) / (1 - a - b), i / (1 - a - b), (b * i) / (1 - b)],
        `I<sub>A</sub> = α₂I<sub>G</sub>/(1 − α₁ − α₂).\n= ${f(b * i)}/${g(1 - a - b)} = @.`,
      ],
      { d: 1, n: 4 },
    ),
    num(
      'M',
      { v: [100, 200, 325], a: [30, 60, 90, 120] },
      ({ v, a }) => [
        `A full-wave controlled rectifier (V<sub>m</sub> = ${v} V, resistive load) fires at ${a}°. The average output is`,
        (v / PI) * (1 + cd(a)),
        'V',
        [(v / (2 * PI)) * (1 + cd(a)), (2 * v) / PI, v / PI],
        `V = V<sub>m</sub>/π × (1 + cos α) = ${f(v / PI, 1)} × ${g(1 + cd(a))} = @.`,
      ],
      { d: 1, n: 3 },
    ),
  ],
  'scr-triggering': [
    num(
      'M',
      { r: [5, 10, 20, 50], c: [0.01, 0.05, 0.1, 0.2], e: [0.5, 0.6, 0.632, 0.7] },
      ({ r, c, e }) => [
        `A UJT relaxation oscillator has R = ${r} kΩ, C = ${c} µF and η = ${e}. Its period is about`,
        r * c * Math.log(1 / (1 - e)),
        'ms',
        [r * c * (e === 0.632 ? 2 : 1), r * c * Math.log(1 / e), (r * c * e) / 2],
        `T = RC ln[1/(1 − η)].\nRC = ${f(r * c)} ms. ln(1/${g(1 - e)}) = ${g(Math.log(1 / (1 - e)))}.\nProduct = @.`,
      ],
      { d: 3 },
    ),
    num('E', { v: [200, 300, 325, 400, 600], d: [20, 50, 100] }, ({ v, d }) => [
      `The peak voltage across an SCR is ${v} V and its allowed di/dt is ${d} A/µs. The series inductor must be at least`,
      v / d,
      'µH',
      [(d / v) * 100, (v / d) * 2, (v * d) / 1000],
      `L = V/(di/dt) = ${v}/${d} = @.`,
    ]),
    num('M', { c: [10, 20, 30, 50], i: [5, 8, 10, 16] }, ({ c, i }) => [
      `The junction capacitance of an SCR is ${c} pF, and a charging current of ${i} mA turns it on. The critical dv/dt is`,
      (i * 1000) / c,
      'V/µs',
      [c * i, (i / c) * 100, (i * 1000) / c / 2],
      `i = C dv/dt.\ndv/dt = ${i} × 10<sup>−3</sup>/(${c} × 10<sup>−12</sup>) = @.`,
    ]),
    num(
      'M',
      { p: [10, 20, 30, 40], a: [25, 40], h: [1, 1.5, 2, 3] },
      ({ p, a, h }) =>
        p * h + a > 160
          ? null
          : [
              `An SCR loses ${p} W. The total thermal resistance from junction to air is ${h} °C/W and the air is at ${a} °C. The junction temperature is`,
              a + p * h,
              '°C',
              [p * h, a + p, a + p / h],
              `T<sub>j</sub> = T<sub>a</sub> + Pθ = ${a} + ${p} × ${h} = @.`,
            ],
      { d: 0, n: 4 },
    ),
  ],
  motors: [
    num(
      'E',
      { p: [2, 4, 6, 8, 10, 12], f0: [50, 60] },
      ({ p, f0 }) => [
        `The synchronous speed of a ${p}-pole machine at ${f0} Hz is`,
        (120 * f0) / p,
        'rpm',
        [(60 * f0) / p, (240 * f0) / p, (120 * f0) / (p + 2)],
        `N<sub>s</sub> = 120f/P = 120 × ${f0}/${p} = @.`,
      ],
      { d: 0 },
    ),
    num('M', { p: [2, 4, 6, 8], s: [2, 3, 4, 5, 6] }, ({ p, s }) => {
      const N = 6000 / p;
      return [
        `A ${p}-pole, 50 Hz induction motor runs at ${f(N * (1 - s / 100))} rpm. Its slip is`,
        s,
        '%',
        [s + 1, 100 - s, s / 2],
        `N<sub>s</sub> = 6000/${p} = ${N} rpm.\nSlip = (${N} − ${f(N * (1 - s / 100))})/${N} = @.`,
      ];
    }),
    num(
      'E',
      { v: [200, 220, 230, 240], i: [10, 20, 30, 40], r: [0.25, 0.4, 0.5, 1] },
      ({ v, i, r }) => [
        `A DC motor on ${v} V takes an armature current of ${i} A. R<sub>a</sub> = ${r} Ω. The back EMF is`,
        v - i * r,
        'V',
        [v + i * r, v, i * r],
        `E<sub>b</sub> = V − I<sub>a</sub>R<sub>a</sub> = ${v} − ${f(i * r)} = @.`,
      ],
      { d: 1 },
    ),
    num(
      'E',
      { a: [0.9, 1.8, 3.6, 7.5, 15] },
      ({ a }) => [
        `A stepper motor has a step angle of ${a}°. The number of steps in one turn is`,
        360 / a,
        '',
        [180 / a, 360 * a, 720 / a],
        `360/${a} = @.`,
      ],
      { n: 3 },
    ),
  ],
  'smps-ups': [
    num('E', { v: [12, 24, 48, 100], d: [0.2, 0.25, 0.4, 0.6, 0.75] }, ({ v, d }) => [
      `An ideal buck converter has a ${v} V input and a duty cycle of ${d}. The output is`,
      v * d,
      'V',
      [v / (1 - d), v * (1 - d), v / d],
      `V<sub>o</sub> = D V<sub>i</sub> = ${d} × ${v} = @.`,
    ]),
    num('E', { v: [5, 12, 24, 50], d: [0.2, 0.4, 0.5, 0.6, 0.75] }, ({ v, d }) => [
      `An ideal boost converter has a ${v} V input and a duty cycle of ${d}. The output is`,
      v / (1 - d),
      'V',
      [v * d, v / d === v / (1 - d) ? v * 3 : v / d, v * (1 + d)],
      `V<sub>o</sub> = V<sub>i</sub>/(1 − D) = ${v}/${g(1 - d)} = @.`,
    ]),
    num('M', { v: [12, 24, 48], d: [0.25, 0.4, 0.6, 0.75, 0.8] }, ({ v, d }) => [
      `The magnitude of the output of an ideal buck-boost converter with ${v} V input and D = ${d} is`,
      (v * d) / (1 - d),
      'V',
      [v * d, v / (1 - d), (v * (1 - d)) / d],
      `|V<sub>o</sub>| = DV<sub>i</sub>/(1 − D) = ${f(v * d)}/${g(1 - d)} = @.`,
    ]),
    num(
      'M',
      { a: [100, 120, 150, 200], l: [200, 300, 400, 600], e: [0.8, 0.9] },
      ({ a, l, e }) => [
        `A UPS has a 12 V, ${a} Ah battery and an efficiency of ${e * 100}%. It feeds ${l} W. The backup time is about`,
        (12 * a * e) / l,
        'h',
        [(12 * a) / l, (a / l) * 10 * e, (12 * a * e) / l / 2],
        `Energy = 12 × ${a} × ${e} = ${f(12 * a * e)} Wh.\n${f(12 * a * e)}/${l} = @.`,
      ],
      { n: 4 },
    ),
  ],
  'block-diagrams': [
    num(
      'E',
      { g1: [10, 50, 100, 1000], h: [0.05, 0.1, 0.5, 1] },
      ({ g1, h }) => [
        `A negative feedback system has G = ${g1} and H = ${h}. The closed loop gain is`,
        g1 / (1 + g1 * h),
        '',
        [g1 * h, g1 * (1 + g1 * h), 1 / h === g1 ? 3 : 1 / (1 + g1 * h)],
        `T = G/(1 + GH) = ${g1}/(1 + ${f(g1 * h)}) = @.`,
      ],
      { d: 3 },
    ),
    num(
      'M',
      { w: [2, 3, 4, 5, 10], z: [0.1, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8] },
      ({ w, z }) => [
        `A system has T(s) = ${w * w}/(s² + ${f(2 * z * w)}s + ${w * w}). Its damping ratio is`,
        z,
        '',
        [2 * z, z / 2, 1 - z === z ? 0.9 : 1 - z],
        `ω<sub>n</sub> = √${w * w} = ${w}.\n2ζω<sub>n</sub> = ${f(2 * z * w)}, so ζ = ${f(2 * z * w)}/${2 * w} = @.`,
      ],
      { n: 6 },
    ),
    num(
      'M',
      { z: [0.2, 0.3, 0.4, 0.5, 0.6, 0.7] },
      ({ z }) => {
        const m = 100 * Math.exp((-PI * z) / sq(1 - z * z));
        return [
          `The peak overshoot of a second-order system with ζ = ${z} is about`,
          m,
          '%',
          [100 * Math.exp(-z), m / 2, 100 * z],
          `M = e<sup>−πζ/√(1−ζ²)</sup>.\nExponent = ${g((PI * z) / sq(1 - z * z))}.\nM = @.`,
        ];
      },
      { d: 1, n: 4 },
    ),
    num(
      'M',
      { w: [2, 5, 10, 20], z: [0.2, 0.4, 0.5, 0.8] },
      ({ w, z }) => [
        `A second-order system has ω<sub>n</sub> = ${w} rad/s and ζ = ${z}. Its 2% settling time is about`,
        4 / (z * w),
        's',
        [3 / (z * w), (4 * z) / w, 1 / (z * w)],
        `t<sub>s</sub> = 4/(ζω<sub>n</sub>) = 4/${f(z * w)} = @.`,
      ],
      { d: 3, n: 3 },
    ),
  ],
  pid: [
    num(
      'E',
      { k: [2, 4, 5, 8, 10, 20] },
      ({ k }) => [
        `A proportional controller has a gain of ${k}. Its proportional band is`,
        100 / k,
        '%',
        [k, 100 * k, 50 / k],
        `PB = 100/K<sub>p</sub> = 100/${k} = @.`,
      ],
      { n: 4 },
    ),
    num('M', { k: [2, 3, 4, 5], e: [2, 3, 4, 5], b: [40, 50] }, ({ k, e, b }) => [
      `A P controller has a gain of ${k} and a bias of ${b}%. For an error of ${e}% its output is`,
      b + k * e,
      '%',
      [k * e, b + e, b - k * e],
      `Output = bias + K<sub>p</sub>e = ${b} + ${k} × ${e} = @.`,
    ]),
    num(
      'M',
      { u2: [4, 5, 10, 20], T: [2, 4, 8] },
      ({ u2, T }) => [
        `Ziegler-Nichols test: ultimate gain ${u2}, ultimate period ${T} s. The PID settings K<sub>p</sub> and T<sub>i</sub> are`,
        `${f(0.6 * u2)} and ${T / 2} s`,
        '',
        [
          `${f(0.5 * u2)} and ${T / 2} s`,
          `${f(0.6 * u2)} and ${T / 8} s`,
          `${f(0.45 * u2)} and ${f(T / 1.2)} s`,
        ],
        `K<sub>p</sub> = 0.6 × ${u2} = ${f(0.6 * u2)}.\nT<sub>i</sub> = ${T}/2 = ${T / 2} s (and T<sub>d</sub> = ${T}/8).\nSo @.`,
      ],
      { n: 4 },
    ),
    num(
      'M',
      { k: [2, 4, 5, 10, 20], p: [1, 2, 5] },
      ({ k, p }) => [
        `A plant with a DC gain of ${p} (type 0) has unity feedback and a P controller with K<sub>p</sub> = ${k}. The steady error for a unit step is`,
        1 / (1 + k * p),
        '',
        [1 / (k * p), (k * p) / (1 + k * p), 0],
        `K = ${k} × ${p} = ${k * p}.\ne = 1/(1 + K) = 1/${1 + k * p} = @.`,
      ],
      { d: 3, n: 5 },
    ),
  ],
};
