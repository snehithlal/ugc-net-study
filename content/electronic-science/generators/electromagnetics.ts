import { num, f, p10, type ProblemSet } from './kit.ts';
const sq = Math.sqrt,
  PI = Math.PI,
  g = (x: number) => f(x, 3);
export const problems: ProblemSet = {
  electrostatics: [
    num('E', { q: [1, 2, 5, 10], r: [0.1, 0.2, 0.5, 1, 3] }, ({ q, r }) => [
      `The electric field at ${r} m from a point charge of ${q} nC in air is`,
      (9 * q) / r / r,
      'V/m',
      [(9 * q) / r, 9 * q * r, (18 * q) / r / r],
      `E = 9 × 10⁹ × Q/r².\n= 9 × ${q}/${f(r * r, 3)} = @.`,
    ]),
    num('E', { q: [1, 2, 5, 10], r: [0.1, 0.2, 0.5, 3] }, ({ q, r }) => [
      `The potential at ${r} m from a point charge of ${q} nC in air is`,
      (9 * q) / r,
      'V',
      [(9 * q) / r / r, 9 * q * r, (4.5 * q) / r],
      `V = 9 × 10⁹ × Q/r = 9 × ${q}/${r} = @. (The field has r², the potential only r.)`,
    ]),
    num('M', { a: [1, 2, 3], b: [2, 3, 4], x: [1, 2], y: [1, 2, 3] }, ({ a, b, x, y }) => [
      `V = ${a === 1 ? '' : a}x²y + ${b}y volts. The size of E<sub>x</sub> at x = ${x}, y = ${y} is`,
      2 * a * x * y,
      'V/m',
      [a * x * x + b, a * x * x * y, 2 * a * x],
      `E<sub>x</sub> = −∂V/∂x = −${2 * a}xy.\nPut the values: ${2 * a} × ${x} × ${y} = @ in size. Its direction is −x.`,
    ]),
    num(
      'M',
      { a: [100, 200, 400], d: [0.1, 0.5, 1, 2], e: [1, 2.2, 4, 5] },
      ({ a, d, e }) => [
        `Two plates of ${a} cm² are ${d} mm apart, with ε<sub>r</sub> = ${e}. The capacitance is`,
        (8.854 * e * a * 0.1) / d,
        'pF',
        [((8.854 * e * d) / a) * 1000, ((8.854 * a * 0.1) / d / e) * (e === 1 ? 2 : 1), (8.854 * e * a) / d],
        `C = ε₀ε<sub>r</sub>A/d.\nA = ${a} × 10<sup>−4</sup> m², d = ${d} × 10<sup>−3</sup> m.\nC = 8.854 × 10<sup>−12</sup> × ${e} × ${f((a * 0.1) / d)} = @.`,
      ],
      { d: 1 },
    ),
    num('M', { a: [1, 2, 3], b: [1, 2, 4], c: [1, 3, 5], x: [1, 2], z: [1, 2] }, ({ a, b, c, x, z }) => [
      `A = ${a === 1 ? '' : a}x² x̂ + ${b === 1 ? '' : b}y ŷ + ${c === 1 ? '' : c}z² ẑ. Its divergence at x = ${x}, z = ${z} is`,
      2 * a * x + b + 2 * c * z,
      '',
      [a * x * x + b + c * z * z, 2 * a * x + 2 * c * z, 2 * a + b + 2 * c],
      `∂/∂x: ${2 * a}x = ${2 * a * x}. ∂/∂y: ${b}. ∂/∂z: ${2 * c}z = ${2 * c * z}.\nAdd: @.`,
    ]),
  ],
  magnetostatics: [
    num(
      'E',
      { i: [2, 5, 10, 20, 50], r: [1, 2, 5, 10] },
      ({ i, r }) => [
        `A long wire carries ${i} A. The magnetic field H at ${r} cm from it is`,
        i / ((2 * PI * r) / 100),
        'A/m',
        [i / ((2 * r) / 100), i / ((4 * PI * r) / 100), (i * 2 * PI * r) / 100],
        `H = I/(2πr) = ${i}/(2π × ${r / 100}) = @.`,
      ],
      { d: 1 },
    ),
    num('M', { n: [50, 100, 200, 500], a: [1, 2, 4, 6], t: [10, 20, 50] }, ({ n, a, t }) => [
      `The flux through a coil of ${n} turns changes by ${a} mWb in ${t} ms. The induced voltage is`,
      (n * a) / t,
      'V',
      [a / t, (n * a * t) / 1000, (n * t) / a],
      `e = N Δφ/Δt = ${n} × ${a} mWb/${t} ms = @.`,
    ]),
    num(
      'M',
      { b: [0.2, 0.5, 1, 1.5], l: [0.1, 0.5, 1], v: [2, 5, 10, 20] },
      ({ b, l, v }) => [
        `A wire ${l} m long moves at ${v} m/s across a field of ${b} T. The voltage between its ends is`,
        b * l * v,
        'V',
        [(b * v) / l, (b * l) / v, b * v + l],
        `e = Blv = ${b} × ${l} × ${v} = @.`,
      ],
      { d: 3 },
    ),
    num('M', { a: [1, 4, 9, 16], b: [1, 4, 9, 25], k: [0.2, 0.5, 0.6, 0.8] }, ({ a, b, k }) =>
      a === b
        ? null
        : [
            `Two coils of ${a} mH and ${b} mH have a coupling coefficient of ${k}. Their mutual inductance is`,
            k * sq(a * b),
            'mH',
            [sq(a * b), k * (a + b), k * a * b],
            `M = k√(L₁L₂) = ${k} × √${a * b} = ${k} × ${sq(a * b)} = @.`,
          ],
    ),
  ],
  maxwell: [
    num(
      'M',
      { c: [5, 10, 20, 100], v: [10, 50, 100], w: [6, 7] },
      ({ c, v, w }) => [
        `The voltage across a ${c} pF capacitor is ${v} sin(${p10(w)}t) V. The peak displacement current is`,
        c * 1e-12 * v * 10 ** w * 1000,
        'mA',
        [(c * 1e-12 * v * 10 ** w * 1000) / (2 * PI), c * 1e-12 * v * 10 ** w * 100, (c * v) / 1000 + 0.001],
        `I = C dV/dt = CωV.\n${c} × 10<sup>−12</sup> × ${p10(w)} × ${v} A = @.`,
      ],
      { d: 3, n: 6 },
    ),
    num(
      'M',
      { e: [10, 20, 30, 50, 100] },
      ({ e }) => [
        `A plane wave in air has a peak electric field of ${e} V/m. Its average power density is`,
        (e * e) / 754,
        'W/m²',
        [(e * e) / 377, e / 377, (e * e) / 1508],
        `S = E²/(2η) = ${e * e}/(2 × 377) = @.`,
      ],
      { d: 3, n: 4 },
    ),
    num(
      'M',
      { s: [4, 0.01, 0.001], e: [81, 10, 4], q: [1, 10, 100, 1000] },
      ({ s, e, q }) => {
        const r = s / (2 * PI * q * 1e6 * e * 8.854e-12);
        return r > 0.05 && r < 20
          ? null
          : [
              `A medium has σ = ${s} S/m and ε<sub>r</sub> = ${e}. At ${q} MHz it behaves as a`,
              r > 1 ? 'good conductor' : 'good dielectric',
              '',
              r > 1
                ? ['good dielectric', 'perfect vacuum', 'magnetic material']
                : ['good conductor', 'perfect vacuum', 'magnetic material'],
              `Compare σ with ωε.\nωε = 2π × ${q} × 10⁶ × ${e} × 8.854 × 10<sup>−12</sup> = ${f(2 * PI * q * 1e6 * e * 8.854e-12)}.\nσ/ωε = ${f(r)}, which is much ${r > 1 ? 'more' : 'less'} than 1: @.`,
            ];
      },
      { n: 6 },
    ),
    num(
      'E',
      { e: [2.25, 4, 9, 16, 81] },
      ({ e }) => [
        `The speed of an electromagnetic wave in a non-magnetic medium with ε<sub>r</sub> = ${e} is`,
        3 / sq(e),
        '× 10⁸ m/s',
        [3 / e, 3 * sq(e), 3],
        `v = c/√ε<sub>r</sub> = 3 × 10⁸/${sq(e)} = @.`,
      ],
      { n: 4 },
    ),
  ],
  'plane-waves': [
    num(
      'E',
      { e: [2, 2.25, 4, 9, 16] },
      ({ e }) => [
        `The intrinsic impedance of a lossless non-magnetic medium with ε<sub>r</sub> = ${e} is`,
        377 / sq(e),
        'Ω',
        [377 / e, 377 * sq(e), 377],
        `η = 377/√ε<sub>r</sub> = 377/${g(sq(e))} = @.`,
      ],
      { d: 1, n: 4 },
    ),
    num(
      'M',
      { f0: [0.05, 0.1, 1, 10, 100, 1000] },
      ({ f0 }) => {
        const d = 66.1 / sq(f0);
        return [
          `The skin depth of copper is 66.1 µm at 1 MHz. At ${f0 < 1 ? f0 * 1000 + ' kHz' : f0 + ' MHz'} it is`,
          d,
          'µm',
          [66.1 / f0 === d ? 33 : 66.1 / f0, 66.1 * sq(f0) === d ? 132 : 66.1 * sq(f0), d * 2],
          `δ goes as 1/√f.\n√${f0} = ${g(sq(f0))}.\n66.1/${g(sq(f0))} = @.`,
        ];
      },
      { d: 1 },
    ),
    num('M', { b: [2, 4, 10, 20], k: [1, 1.5, 2, 3] }, ({ b, k }) => [
      `E = 10 cos(ωt − ${b}πz) V/m travels in a medium with ε<sub>r</sub> = ${k * k}. Its frequency is`,
      ((3e8 / k) * b) / 2 / 1e6,
      'MHz',
      [((3e8 * b) / 2 / 1e6) * (k === 1 ? 2 : 1), 3e8 / k / 1e6 / b, ((3e8 / k) * b) / 1e6],
      `λ = 2π/β = 2/${b} = ${g(2 / b)} m.\nv = c/${k} = ${f(3 / k)} × 10⁸ m/s.\nf = v/λ = @.`,
    ]),
    num(
      'M',
      { a: [1], b: [2.25, 4, 9, 16, 25] },
      ({ b }) => {
        const G = (sq(b) - 1) / (sq(b) + 1);
        return [
          `A wave in air falls straight on a lossless medium with ε<sub>r</sub> = ${b}. The part of the power that is reflected is`,
          G * G * 100,
          '%',
          [G * 100, (1 - G * G) * 100, G * G * 50],
          `|Γ| = (√${b} − 1)/(√${b} + 1) = ${g(G)}.\nPower: Γ² = @.`,
        ];
      },
      { d: 1, n: 4 },
    ),
  ],
  'wave-optics': [
    num(
      'E',
      { n: [1.33, 1.5, 1.6, 1.7, 2.4] },
      ({ n }) => [
        `The Brewster angle from air to a material with n = ${n} is`,
        (Math.atan(n) * 180) / PI,
        '°',
        [(Math.asin(1 / n) * 180) / PI, 90 - (Math.atan(n) * 180) / PI, 45],
        `tan θ<sub>B</sub> = n₂/n₁ = ${n}.\nθ<sub>B</sub> = @.`,
      ],
      { d: 1, n: 4 },
    ),
    num(
      'E',
      { n: [1.33, 1.5, 1.6, 2, 2.42] },
      ({ n }) => [
        `The critical angle from a material with n = ${n} to air is`,
        (Math.asin(1 / n) * 180) / PI,
        '°',
        [(Math.atan(n) * 180) / PI, (Math.acos(1 / n) * 180) / PI, (Math.asin(1 / n) * 90) / PI],
        `sin θ<sub>c</sub> = 1/${n} = ${g(1 / n)}.\nθ<sub>c</sub> = @.`,
      ],
      { d: 1, n: 4 },
    ),
    num('M', { l: [500, 600, 633], d: [0.2, 0.3, 0.5, 1], D: [1, 1.5, 2] }, ({ l, d, D }) => [
      `In a double slit experiment λ = ${l} nm, the slits are ${d} mm apart and the screen is at ${D} m. The fringe width is`,
      (l * D) / d / 1000,
      'mm',
      [(l * d) / D / 1000, (l * D) / d / 2000, (l * D) / d / 100],
      `w = λD/d = ${l} × 10<sup>−9</sup> × ${D}/(${d} × 10<sup>−3</sup>) = @.`,
    ]),
    num(
      'M',
      { l: [500, 633, 850, 1550], w: [0.001, 0.01, 0.1, 1] },
      ({ l, w }) => {
        const L = ((l * l) / w) * 1e-6;
        return [
          `A source at ${l} nm has a line width of ${w} nm. Its coherence length is about`,
          L,
          'mm',
          [l / w / 1000, L * 2, L / 10],
          `L = λ²/Δλ = ${l * l}/${w} nm = @.`,
        ];
      },
      { d: 3 },
    ),
    num('M', { a: [30, 45, 60], i: [20, 40, 80, 100] }, ({ a, i }) => [
      `Unpolarised light of ${i} W/m² passes two polaroids whose axes are ${a}° apart. The output is`,
      (i / 2) * Math.cos((a * PI) / 180) ** 2,
      'W/m²',
      [i * Math.cos((a * PI) / 180) ** 2, (i / 2) * Math.cos((a * PI) / 180), i / 2],
      `After the first: ${i / 2}.\ncos²${a}° = ${g(Math.cos((a * PI) / 180) ** 2)}.\n${i / 2} × that = @.`,
    ]),
  ],
  waveguides: [
    num('E', { a: [1, 2, 2.286, 3, 5, 7.214] }, ({ a }) => [
      `An air-filled rectangular waveguide is ${a} cm wide. The cut-off frequency of TE₁₀ is`,
      15 / a,
      'GHz',
      [30 / a, 7.5 / a, (a / 15) * 10],
      `f<sub>c</sub> = c/(2a) = 3 × 10¹⁰ cm/s ÷ ${2 * a} cm = @.`,
    ]),
    num(
      'M',
      { c: [3, 6, 6.56, 9], r: [1.25, 5 / 3, 2] },
      ({ c, r }) => {
        const F = sq(1 - 1 / r / r),
          fr = c * r;
        return [
          `A waveguide has a cut-off of ${c} GHz. At ${f(fr)} GHz the guide wavelength is`,
          30 / fr / F,
          'cm',
          [30 / fr, (30 / fr) * F, 30 / c],
          `λ = 30/${f(fr)} = ${f(30 / fr)} cm.\nF = √(1 − (${c}/${f(fr)})²) = ${g(F)}.\nλ<sub>g</sub> = λ/F = @.`,
        ];
      },
      { n: 6 },
    ),
    num(
      'M',
      {
        a: [1, 2, 3, 5],
        m: [
          ['TE₁₁', 1.841],
          ['TM₀₁', 2.405],
        ],
      },
      ({ a, m }) => [
        `A circular waveguide has a radius of ${a} cm. The cut-off frequency of its ${m[0]} mode is`,
        (30 * m[1]) / (2 * PI * a),
        'GHz',
        [(30 * m[1]) / (PI * a), (30 * m[1]) / a, 15 / a === (30 * m[1]) / (2 * PI * a) ? 1 : 15 / a],
        `f<sub>c</sub> = c x/(2πa) with x = ${m[1]}.\n= 30 × ${m[1]}/(2π × ${a}) = @.`,
      ],
      { n: 6 },
    ),
    num(
      'M',
      {
        r: [1.25, 5 / 3, 2, 2.5],
        z: [
          ['TE', -1],
          ['TM', 1],
        ],
      },
      ({ r, z }) => {
        const F = sq(1 - 1 / r / r);
        return [
          `At ${f(r)} times its cut-off frequency, the wave impedance of a ${z[0]} mode in an air-filled guide is`,
          377 * F ** z[1],
          'Ω',
          [377 * F ** -z[1], 377, (377 * F ** z[1]) / 2],
          `F = √(1 − 1/${f(r)}²) = ${g(F)}.\n${z[0]}: 377 ${z[1] < 0 ? '÷' : '×'} F = @.`,
        ];
      },
      { d: 0 },
    ),
  ],
  antennas: [
    num(
      'E',
      { a: [25, 36, 49, 64, 100, 144], b: [4, 9, 16, 25] },
      ({ a, b }) => [
        `Two antennas are ${a} m and ${b} m high. The radio line of sight between them is about`,
        4.12 * (sq(a) + sq(b)),
        'km',
        [4.12 * sq(a + b), 4.12 * sq(a), 3.57 * (sq(a) + sq(b))],
        `d = 4.12(√${a} + √${b}) = 4.12 × ${sq(a) + sq(b)} = @.`,
      ],
      { d: 1 },
    ),
    num(
      'M',
      { n: [10, 15, 20, 25, 40, 50] },
      ({ n }) => [
        `A short dipole has a length of λ/${n}. Its radiation resistance is`,
        (80 * PI * PI) / n / n,
        'Ω',
        [(80 * PI * PI) / n, (40 * PI * PI) / n / n, 73 / n],
        `R = 80π²(l/λ)² = 789.6/${n * n} = @.`,
      ],
      { d: 2, n: 4 },
    ),
    num(
      'M',
      { d: [1, 2, 3, 5], f0: [3, 6, 10, 12], e: [0.55, 0.6] },
      ({ d, f0, e }) => {
        const l = 0.3 / f0,
          G = e * ((PI * d) / l) ** 2;
        return [
          `A dish of ${d} m diameter works at ${f0} GHz with an efficiency of ${e}. Its gain is about`,
          10 * Math.log10(G),
          'dB',
          [20 * Math.log10(G), 10 * Math.log10(G) - 6, 10 * Math.log10((PI * d) / l)],
          `λ = 0.3/${f0} = ${f(l, 4)} m.\nG = ${e}(π × ${d}/${f(l, 4)})² = ${f(G)}.\n10 log₁₀G = @.`,
        ];
      },
      { d: 1 },
    ),
    num(
      'M',
      { p: [1, 10, 100], a: [10, 100], r: [1, 10], d: [1, 10], l: [0.1, 0.3, 1] },
      ({ p, a, r, d, l }) => {
        const x = p * a * r * (l / (4 * PI * d * 1000)) ** 2;
        return [
          `P<sub>t</sub> = ${p} W, G<sub>t</sub> = ${a}, G<sub>r</sub> = ${r}, λ = ${l} m and d = ${d} km. The received power is`,
          f(x) + ' W',
          '',
          [f(x * 4 * PI) + ' W', f(x * 100) + ' W', f(x / 10) + ' W'],
          `Friis: P<sub>r</sub> = P<sub>t</sub>G<sub>t</sub>G<sub>r</sub>(λ/4πd)².\nλ/4πd = ${f(l / (4 * PI * d * 1000))}; squared: ${f((l / (4 * PI * d * 1000)) ** 2)}.\nTimes ${p * a * r}: @.`,
        ];
      },
    ),
  ],
  'microwave-devices': [
    num('E', { l: [2, 5, 8, 10, 12.5, 20, 50] }, ({ l }) => [
      `A Gunn diode has an active length of ${l} µm and a drift velocity of 10⁷ cm/s. Its frequency is`,
      100 / l,
      'GHz',
      [10 / l, 200 / l, l / 10 === 100 / l ? 1 : l / 10],
      `f = v/L = 10⁷/(${l} × 10<sup>−4</sup>) = @.`,
    ]),
    num('E', { l: [1, 2, 3, 5, 10, 15, 30] }, ({ l }) => [
      `Microwaves of ${l} cm wavelength in air have a frequency of`,
      30 / l,
      'GHz',
      [l / 30, 3 / l, 15 / l],
      `f = c/λ = 30/${l} = @. (Use 30 ÷ λ in cm.)`,
    ]),
    num('M', { p: [10, 100, 1000], c: [0.1, 0.01, 1] }, ({ p, c }) =>
      c >= p
        ? null
        : [
            `A directional coupler gets ${p} mW and sends ${c} mW to its coupled port. The coupling is`,
            10 * Math.log10(p / c),
            'dB',
            [20 * Math.log10(p / c), 5 * Math.log10(p / c), p / c],
            `C = 10 log₁₀(${p}/${c}) = 10 log₁₀(${p / c}) = @.`,
          ],
    ),
    num(
      'E',
      {
        b: [
          ['L', '1 to 2'],
          ['S', '2 to 4'],
          ['C', '4 to 8'],
          ['X', '8 to 12'],
          ['Ku', '12 to 18'],
          ['Ka', '27 to 40'],
        ],
      },
      ({ b }) => [
        `The ${b[0]} band covers which frequencies (GHz)?`,
        b[1],
        '',
        ['1 to 2', '4 to 8', '12 to 18', '27 to 40', '8 to 12'].filter((x) => x !== b[1]).slice(0, 3),
        `Remember the row L, S, C, X, Ku, K, Ka.\n${b[0]}: @ GHz.`,
      ],
      { n: 5 },
    ),
  ],
  radar: [
    num(
      'E',
      { p: [250, 400, 500, 1000, 1500, 2000] },
      ({ p }) => [
        `A radar has a PRF of ${p} Hz. Its largest unambiguous range is`,
        150000 / p,
        'km',
        [300000 / p, 75000 / p, p / 10],
        `R = c/(2 PRF) = 3 × 10⁸/(2 × ${p}) = @.`,
      ],
      { n: 4 },
    ),
    num('E', { v: [15, 20, 30, 50, 100, 250], l: [3, 5, 10] }, ({ v, l }) => [
      `A radar with a wavelength of ${l} cm sees a target coming at ${v} m/s. The Doppler shift is`,
      (2 * v) / (l / 100),
      'Hz',
      [v / (l / 100), (4 * v) / (l / 100), 2 * v * l],
      `f<sub>d</sub> = 2v/λ = 2 × ${v}/${l / 100} = @.`,
    ]),
    num('M', { p: [100, 200, 500, 1000], t: [0.5, 1, 2], r: [500, 1000, 2000] }, ({ p, t, r }) => [
      `A radar has a peak power of ${p} kW, a pulse of ${t} µs and a PRF of ${r} Hz. Its average power is`,
      (p * t * r) / 1000,
      'W',
      [(p * t * r) / 10000, (p * r) / 1000, p / t],
      `Duty cycle = ${t} × 10<sup>−6</sup> × ${r} = ${f(t * r * 1e-6)}.\n${p} kW × that = @.`,
    ]),
    num(
      'M',
      { k: [2, 3, 4, 5, 10, 16] },
      ({ k }) => [
        `The transmitted power of a radar is made ${k} times. Its maximum range becomes`,
        k ** 0.25,
        'times',
        [k, sq(k), k ** (1 / 3)],
        `R goes as the fourth root of the power.\n${k}<sup>1/4</sup> = @.`,
      ],
      { d: 3, n: 4 },
    ),
  ],
};
