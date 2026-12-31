import { f, num, type ProblemSet } from './kit.ts';
const sq = Math.sqrt,
  PI = Math.PI,
  g = (x: number) => f(x, 3);
export const problems: ProblemSet = {
  'motion-force': [
    num('E', { v: [2, 4, 5, 6], m: [5, 10, 20], x: [1, 2, 3, 4] }, ({ v, m, x }) => [
      `An LVDT gives ${v} V for a core movement of ${m} mm. For ${x} mm it gives`,
      (v / m) * x,
      'V',
      [(m / v) * x, (v * x) / 10 === (v / m) * x ? (v * x) / 5 : (v * x) / 10, v / x],
      `Sensitivity = ${v}/${m} = ${f(v / m)} V/mm.\n${f(v / m)} × ${x} = @.`,
    ]),
    num(
      'E',
      { t: [20, 30, 60, 100, 120], p: [400, 600, 1000, 1500, 3000] },
      ({ t, p }) => [
        `A toothed wheel with ${t} teeth gives ${p} pulses per second. The speed is`,
        (60 * p) / t,
        'rpm',
        [p / t, (p * t) / 60, (30 * p) / t],
        `Turns per second = ${p}/${t} = ${f(p / t)}.\nTimes 60 = @.`,
      ],
      { d: 1 },
    ),
    num(
      'E',
      { n: [4, 6, 8, 10, 12] },
      ({ n }) => [
        `An absolute shaft encoder has ${n} bits. Its resolution is about`,
        360 / 2 ** n,
        '°',
        [360 / n, 180 / 2 ** n, 720 / 2 ** n],
        `360°/2<sup>${n}</sup> = 360/${2 ** n} = @.`,
      ],
      { d: 4, n: 3 },
    ),
    num('M', { T: [20, 50, 100, 200], N: [500, 1000, 1500, 3000] }, ({ T, N }) => [
      `A shaft turns at ${N} rpm with a torque of ${T} N·m. The power is`,
      (2 * PI * N * T) / 60000,
      'kW',
      [(N * T) / 60000, (2 * PI * N * T) / 1000 / 100, (PI * N * T) / 60000],
      `P = 2πNT/60 = 2π × ${N} × ${T}/60 = @.`,
    ]),
  ],
  'process-measurement': [
    num(
      'E',
      {
        s: [
          ['K', 41],
          ['J', 52],
          ['T', 43],
          ['E', 61],
        ],
        c: [20, 25, 30],
        d: [100, 200, 300, 400],
      },
      ({ s, c, d }) => [
        `A type ${s[0]} thermocouple (${s[1]} µV/°C) has its cold junction at ${c} °C and gives ${f((s[1] * d) / 1000)} mV. The hot junction is at`,
        d + c,
        '°C',
        [d, d - c, d + 2 * c],
        `Difference = ${f(s[1] * d)}/${s[1]} = ${d} °C.\nAdd the cold junction: ${d} + ${c} = @.`,
      ],
    ),
    num(
      'E',
      { k: [4, 9, 16, 25, 2.25] },
      ({ k }) => [
        `The pressure difference across an orifice becomes ${k} times. The flow becomes`,
        sq(k),
        'times',
        [k, k / 2 === sq(k) ? 3 : k / 2, 1 / sq(k)],
        `Q ∝ √ΔP.\n√${k} = @.`,
      ],
      { n: 3 },
    ),
    num(
      'E',
      { a: [4, 5, 6, 7], b: [8, 9, 10, 11] },
      ({ a, b }) => [
        `At 25 °C the pH changes from ${a} to ${b}. The glass electrode voltage changes by about`,
        59 * (b - a),
        'mV',
        [59, 25 * (b - a), 59 * (b + a)],
        `${b} − ${a} = ${b - a} units.\n${b - a} × 59 = @.`,
      ],
      { n: 4 },
    ),
    num(
      'M',
      { t: [50, 100, 150, 200, 250, 300] },
      ({ t }) => [
        `A Pt100 (α = 0.00385/°C) has a resistance of ${f(100 * (1 + 0.00385 * t))} Ω. Its temperature is`,
        t,
        '°C',
        [t + 27, t / 2, t * 1.385],
        `R/R₀ = 1 + αT.\nT = (${f(1 + 0.00385 * t, 4)} − 1)/0.00385 = @.`,
      ],
      { d: 0, n: 3 },
    ),
  ],
  'ac-bridges': [
    num('M', { a: [0.1, 0.5, 1, 2], b: [1, 2, 5], c: [0.01, 0.05, 0.1] }, ({ a, b, c }) => [
      `A Maxwell bridge balances with R₂ = ${a} kΩ, R₃ = ${b} kΩ and C₁ = ${c} µF. The inductance is`,
      a * b * c * 1000,
      'mH',
      [
        a * b * c * 100,
        (a + b) * c * 1000,
        ((b * c) / a) * 10000 === a * b * c * 1000 ? 7 : ((b * c) / a) * 10000,
      ],
      `L = R₂R₃C₁ = ${a} × 10³ × ${b} × 10³ × ${c} × 10<sup>−6</sup> = @.`,
    ]),
    num('M', { r: [1, 2, 5, 10, 20], c: [1, 5, 10, 50, 100] }, ({ r, c }) => [
      `A Wien bridge with equal arms balances at R = ${r} kΩ and C = ${c} nF. The frequency is`,
      1e3 / (2 * PI * r * c),
      'kHz',
      [1e3 / (r * c), 1e3 / (2 * PI * r * c * sq(6)), 1e3 / (PI * r * c)],
      `f = 1/(2πRC) = 1/(2π × ${r} × 10³ × ${c} × 10<sup>−9</sup>) = @.`,
    ]),
    num(
      'E',
      { a: [40, 50, 60, 70], b: [20, 30, 45, 80], e: [1.018, 1.5, 2] },
      ({ a, b, e }) => [
        `On a potentiometer, a cell of ${e} V balances at ${a} cm. Another cell balances at ${b} cm. Its EMF is`,
        (e * b) / a,
        'V',
        [(e * a) / b, (e * (a - b)) / a, e + (b - a) / 100],
        `E₂ = E₁ l₂/l₁ = ${e} × ${b}/${a} = @.`,
      ],
      { d: 3 },
    ),
    num(
      'M',
      { v: [10, 20, 25, 50], c: [1, 2, 3, 5] },
      ({ v, c }) => [
        `In a Q meter the applied voltage is ${v} mV and the capacitor shows ${c} V at resonance. Q is`,
        (c * 1000) / v,
        '',
        [(c / v) * 100, v * c, (c * 2000) / v],
        `Q = V<sub>C</sub>/V = ${c}/${v / 1000} = @.`,
      ],
      { n: 3 },
    ),
  ],
  'electrical-measurement': [
    num(
      'E',
      { i: [1, 5, 10], r: [20, 50, 100], n: [10, 20, 50, 100] },
      ({ i, r, n }) => [
        `A ${i} mA meter has a resistance of ${r} Ω. The shunt that makes it read ${i * n} mA at full scale is`,
        r / (n - 1),
        'Ω',
        [r * (n - 1), r / n, r / (n + 1)],
        `n = ${n}.\nR<sub>sh</sub> = R<sub>m</sub>/(n − 1) = ${r}/${n - 1} = @.`,
      ],
      { d: 3 },
    ),
    num(
      'E',
      { i: [0.05, 0.1, 1], r: [100, 500, 1000], v: [5, 10, 50] },
      ({ i, r, v }) => [
        `A ${i} mA, ${r} Ω meter must read ${v} V at full scale. The series resistor is`,
        ((v / i) * 1000 - r) / 1000,
        'kΩ',
        [((v / i) * 1000 + r) / 1000 + 1, v * i, r / 1000],
        `Total = ${v} V/${i} mA = ${f(v / i)} kΩ.\nMinus ${r} Ω = @.`,
      ],
      { d: 2 },
    ),
    num(
      'M',
      { a: [300, 500, 800, 1000], b: [100, 200, 300, 400] },
      ({ a, b }) =>
        a <= b
          ? null
          : [
              `Two wattmeters on a three-phase load read ${a} W and ${b} W. The power factor is about`,
              Math.cos(Math.atan((sq(3) * (a - b)) / (a + b))),
              '',
              [(a - b) / (a + b), b / a, Math.sin(Math.atan((sq(3) * (a - b)) / (a + b)))],
              `tan φ = √3(${a} − ${b})/(${a} + ${b}) = ${g((sq(3) * (a - b)) / (a + b))}.\ncos φ = @.`,
            ],
      { d: 3 },
    ),
    num(
      'M',
      { s: [100, 150, 200, 300], a: [1, 1.5, 2], r: [25, 50, 75] },
      ({ s, a, r }) => [
        `A voltmeter with a ${s} V range and an accuracy of ${a}% of full scale reads ${r} V. The largest error, in per cent of the reading, is`,
        (s * a) / r,
        '%',
        [a, (a * r) / s, (s * a) / r / 2],
        `Largest error = ${a}% of ${s} = ${f((s * a) / 100)} V.\n${f((s * a) / 100)}/${r} = @.`,
      ],
      { n: 3 },
    ),
  ],
  'instruments-cro': [
    num(
      'E',
      { b: [5, 10, 20, 35, 50, 100, 200, 500] },
      ({ b }) => [
        `An oscilloscope has a bandwidth of ${b} MHz. Its rise time is about`,
        350 / b,
        'ns',
        [1000 / b, 35 / b, 700 / b],
        `t<sub>r</sub> = 0.35/BW = 0.35/(${b} × 10⁶) = @.`,
      ],
      { n: 4 },
    ),
    num('E', { h: [4, 5, 6, 8], v: [0.5, 1, 2, 5] }, ({ h, v }) => [
      `A sine wave is ${h} divisions high (peak to peak) at ${v} V/div. Its RMS value is`,
      (h * v) / 2 / sq(2),
      'V',
      [(h * v) / sq(2), (h * v) / 2, h * v],
      `V<sub>pp</sub> = ${h} × ${v} = ${h * v} V. Peak = ${(h * v) / 2} V.\nPeak/√2 = @.`,
    ]),
    num('E', { d: [2, 4, 5, 8], t: [0.1, 0.5, 1, 2, 5] }, ({ d, t }) => [
      `One cycle covers ${d} divisions at ${t} ms/div. The frequency is`,
      1000 / (d * t),
      'Hz',
      [d * t, 500 / (d * t), (1000 * t) / d === 1000 / (d * t) ? 3 : (1000 * t) / d],
      `T = ${d} × ${t} = ${f(d * t)} ms.\nf = 1/T = @.`,
    ]),
    num(
      'M',
      { a: [3, 6, 12, 24, 40], s: [4, 5, 10, 9] },
      ({ a, s }) => [
        `A pulse with a rise time of ${a} ns is seen on a scope with a rise time of ${s} ns. The screen shows`,
        sq(a * a + s * s),
        'ns',
        [a + s, Math.abs(a - s) || 1, Math.max(a, s)],
        `Add as squares: √(${a}² + ${s}²) = @.`,
      ],
      { n: 3 },
    ),
  ],
  biomedical: [
    num(
      'E',
      { d: [10, 15, 20, 25, 30] },
      ({ d }) => [
        `On ECG paper at 25 mm/s, two R peaks are ${d} mm apart. The heart rate is`,
        1500 / d,
        'per minute',
        [((300 / d) * 10) / 4, (60 * d) / 25 === 1500 / d ? 72 : (60 * d) / 25, 750 / d],
        `RR = ${d}/25 = ${f(d / 25)} s.\n60/${f(d / 25)} = @.`,
      ],
      { d: 0, n: 4 },
    ),
    num(
      'E',
      { a: [0.5, 0.8, 1, 1.2], b: [0.3, 0.4, 0.6, 0.7] },
      ({ a, b }) => [
        `At one moment, ECG lead I shows ${a} mV and lead III shows ${b} mV. Lead II shows`,
        a + b,
        'mV',
        [Math.abs(a - b), a * b, (a + b) / 2],
        `Einthoven: II = I + III = ${a} + ${b} = @.`,
      ],
      { n: 3 },
    ),
    num(
      'E',
      { s: [110, 120, 130, 140, 150], d: [70, 80, 90] },
      ({ s, d }) => [
        `The blood pressure is ${s}/${d} mm Hg. The mean arterial pressure is about`,
        d + (s - d) / 3,
        'mm Hg',
        [(s + d) / 2, s - d, s - (s - d) / 6],
        `P<sub>mean</sub> = ${d} + (${s} − ${d})/3 = @.`,
      ],
      { d: 1, n: 4 },
    ),
    num(
      'M',
      { c: [80, 100, 120], g2: [100, 1000], h: [0.1, 0.5, 1] },
      ({ c, g2, h }) => [
        `An ECG amplifier has a differential gain of ${g2} and a CMRR of ${c} dB. A common-mode hum of ${h} V appears at the output as`,
        ((h * g2) / 10 ** (c / 20)) * 1000,
        'mV',
        [
          ((h * g2) / 10 ** (c / 10)) * 1e6,
          ((h * g2) / 10 ** (c / 20)) * 1e4,
          (h / 10 ** (c / 20)) * 1000 * 7,
        ],
        `CMRR = 10<sup>${c / 20}</sup>.\nCommon-mode gain = ${g2}/10<sup>${c / 20}</sup> = ${f(g2 / 10 ** (c / 20))}.\nTimes ${h} V = @.`,
      ],
      { d: 3, n: 4 },
    ),
  ],
  'mems-iot': [
    num(
      'M',
      { a: [0.1, 0.5, 1, 2], d: [1, 2, 3, 5] },
      ({ a, d }) => [
        `A MEMS capacitor has plates of ${a} mm² and a gap of ${d} µm in air. Its capacitance is`,
        (8.854 * a) / d,
        'pF',
        [(8.854 * d) / a, (0.8854 * a) / d, (17.708 * a) / d],
        `C = ε₀A/d = 8.854 × 10<sup>−12</sup> × ${a} × 10<sup>−6</sup>/(${d} × 10<sup>−6</sup>) = @.`,
      ],
      { d: 3, n: 5 },
    ),
    num(
      'E',
      { g3: [100, 120, 150], e: [100, 200, 500, 1000] },
      ({ g3, e }) => [
        `A silicon piezoresistor has a gauge factor of ${g3}. A strain of ${e} microstrain changes its resistance by`,
        g3 * e * 1e-4,
        '%',
        [2 * e * 1e-4, g3 * e * 1e-3, g3 * e * 1e-5],
        `ΔR/R = ${g3} × ${e} × 10<sup>−6</sup> = ${f(g3 * e * 1e-6)} = @.`,
      ],
      { d: 3, n: 3 },
    ),
    num(
      'E',
      { d: [1.5, 2, 3, 6, 9] },
      ({ d }) => [
        `An electrostatic parallel-plate actuator has a gap of ${d} µm. It snaps down after moving about`,
        d / 3,
        'µm',
        [d / 2, d, d / 6],
        `Pull-in happens at one third of the gap: ${d}/3 = @.`,
      ],
      { n: 3 },
    ),
  ],
};
