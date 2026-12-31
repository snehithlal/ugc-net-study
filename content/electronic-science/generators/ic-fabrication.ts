import { num, f, p10, type ProblemSet } from './kit.ts';
const sq = Math.sqrt,
  PI = Math.PI;
export const problems: ProblemSet = {
  'crystal-growth': [
    num(
      'E',
      {
        k: [
          ['boron', 0.8],
          ['phosphorus', 0.35],
          ['arsenic', 0.3],
          ['antimony', 0.023],
        ],
        c: [1, 2, 5],
      },
      ({ k, c }) => [
        `A crystal needs ${c} × 10<sup>16</sup> cm⁻³ of ${k[0]} (k<sub>0</sub> = ${k[1]}). The melt must start with`,
        c / k[1],
        '× 10<sup>16</sup> cm⁻³',
        [c * k[1], c, c / k[1] / 3],
        `k<sub>0</sub> = C<sub>S</sub>/C<sub>L</sub>, so C<sub>L</sub> = C<sub>S</sub>/k<sub>0</sub>.\n${c}/${k[1]} = @.`,
      ],
    ),
    num(
      'H',
      { k: [0.35, 0.3, 0.8], x: [0.5, 0.6, 0.8, 0.9] },
      ({ k, x }) => [
        `A melt starts with C<sub>0</sub> of an impurity with k<sub>0</sub> = ${k}. When ${x * 100}% of the melt has frozen, C<sub>S</sub>/C<sub>0</sub> at the growing surface is`,
        k * (1 - x) ** (k - 1),
        '',
        [k, k * (1 - x), (1 - x) ** (k - 1)],
        `C<sub>S</sub> = k<sub>0</sub>C<sub>0</sub>(1 − X)<sup>k<sub>0</sub>−1</sup>.\n(1 − ${x})<sup>${f(k - 1)}</sup> = ${f((1 - x) ** (k - 1), 3)}.\nTimes ${k}: @.\nIt is larger than at the start (${k}), because the melt became richer.`,
      ],
      { d: 3 },
    ),
    num(
      'M',
      {
        a: [
          ['1, 1, 1', '(111)', '(100)', '(110)', '(222)'],
          ['1, 1, ∞', '(110)', '(11∞)', '(111)', '(001)'],
          ['1, ∞, ∞', '(100)', '(1∞∞)', '(011)', '(111)'],
          ['1, 2, ∞', '(210)', '(120)', '(12∞)', '(211)'],
          ['1, 2, 3', '(632)', '(123)', '(321)', '(236)'],
          ['2, 2, 1', '(112)', '(221)', '(211)', '(122)'],
          ['3, 2, 1', '(236)', '(321)', '(123)', '(632)'],
        ],
      },
      ({ a }) => [
        `A plane cuts the three axes at ${a[0]} (in units of a). Its Miller indices are`,
        a[1],
        '',
        a.slice(2),
        `Take the intercepts: ${a[0]}.\nTurn each upside down (1/∞ = 0).\nClear the fractions to get the smallest whole numbers: @.`,
      ],
      { n: 6 },
    ),
  ],
  'oxidation-lithography': [
    num(
      'E',
      { d: [0.1, 0.2, 0.5, 0.8, 1, 1.5, 2] },
      ({ d }) => [
        `How much silicon is used to grow ${d} µm of SiO₂?`,
        0.44 * d,
        'µm',
        [0.56 * d, d, d / 0.44],
        `The oxide uses 0.44 of its own thickness.\n0.44 × ${d} = @.`,
      ],
      { d: 3 },
    ),
    num('M', { x: [0.2, 0.3, 0.5], k: [2, 3, 4], t: [1, 2] }, ({ x, k, t }) => [
      `In the parabolic region, ${x} µm of oxide grows in ${t} h. The time for ${f(x * k)} µm is`,
      t * k * k,
      'h',
      [t * k, t * sq(k), t * k * 1.5],
      `x² = Bt, so t goes as x².\nThickness is ${k} times, so time is ${k}² = ${k * k} times.\n${k * k} × ${t} = @.`,
    ]),
    num(
      'M',
      { l: [193, 248, 365, 13.5], na: [0.33, 0.6, 0.75, 0.93, 1.35], k: [0.3, 0.4, 0.5, 0.6] },
      ({ l, na, k }) =>
        (l === 13.5) !== (na === 0.33)
          ? null
          : [
              `A projection printer uses λ = ${l} nm, NA = ${na} and k₁ = ${k}. Its resolution is about`,
              (k * l) / na,
              'nm',
              [k * l * na, l / na, (k * l) / na ** 2],
              `R = k₁λ/NA = ${k} × ${l}/${na} = @.`,
            ],
      { d: 1, n: 6 },
    ),
  ],
  'doping-etching': [
    num('M', { i: [1, 5, 10, 50], t: [16, 80, 160, 320], a: [100, 200] }, ({ i, t, a }) => [
      `An ion beam of ${i} µA implants ${a} cm² for ${t} s. The dose is`,
      f((i * 1e-6 * t) / 1.6e-19 / a) + ' cm⁻²',
      '',
      [
        f((i * 1e-6 * t) / 1.6e-19) + ' cm⁻²',
        f(((i * 1e-6 * t) / 1.6e-19 / a) * 10) + ' cm⁻²',
        f((i * 1e-6) / 1.6e-19 / a) + ' cm⁻²',
      ],
      `Charge = It = ${f(i * t)} µC.\nIons = charge/q = ${f((i * 1e-6 * t) / 1.6e-19)}.\nDivide by the area: @.`,
    ]),
    num('M', { d: [13, 14, 15], r: [0.02, 0.03, 0.05, 0.1] }, ({ d, r }) => [
      `Ions are implanted with a dose of ${p10(d)} cm⁻² and a straggle of ${r} µm. The peak concentration is about`,
      f((0.4 * 10 ** d) / (r * 1e-4)) + ' cm⁻³',
      '',
      [
        f(10 ** d / (r * 1e-4)) + ' cm⁻³',
        f(0.4 * 10 ** d * r * 1e-4) + ' cm⁻³',
        f((0.04 * 10 ** d) / (r * 1e-4)) + ' cm⁻³',
      ],
      `N<sub>p</sub> = 0.4 × dose/straggle.\nStraggle = ${r} × 10<sup>−4</sup> cm.\n0.4 × ${p10(d)}/(${r} × 10<sup>−4</sup>) = @.`,
    ]),
    num('E', { x: [0.5, 1, 1.2, 2], k: [4, 9, 2.25] }, ({ x, k }) => [
      `A diffused junction is ${x} µm deep after 1 hour. After ${k} hours at the same temperature its depth is about`,
      x * sq(k),
      'µm',
      [x * k, x * k * k, x + k],
      `Depth goes as √(Dt).\n√${k} = ${sq(k)}.\n${x} × ${sq(k)} = @.`,
    ]),
    num('E', { v: [0.5, 1, 100, 200], r: [0.1, 0.2, 0.5, 0.8] }, ({ v, r }) => [
      `An etch has a vertical rate of ${v} units/min and a sideways rate of ${f(v * r)} units/min. Its anisotropy is`,
      1 - r,
      '',
      [r, 1 + r, 1 / r],
      `A = 1 − sideways/vertical = 1 − ${f(v * r)}/${v} = @.\n0 is isotropic and 1 is perfectly straight.`,
    ]),
  ],
  metallization: [
    num(
      'M',
      { a: [0.5, 1, 2, 3], d: [0.2, 0.5, 1] },
      ({ a, d }) => [
        `A chip has an area of ${a} cm² and the defect density is ${d} per cm². The Poisson yield is`,
        Math.exp(-a * d) * 100,
        '%',
        [(1 - Math.exp(-a * d)) * 100, 100 / (1 + 3 * a * d), 100 * (1 - (a * d) / 4)],
        `Y = e<sup>−AD</sup>.\nAD = ${a} × ${d} = ${f(a * d)}.\ne<sup>−${f(a * d)}</sup> = @.`,
      ],
      { d: 1, n: 6 },
    ),
    num('E', { y: [8, 10, 20, 40], k: [2, 0.5, 3] }, ({ y, k }) => [
      `A metal line lasts ${y} years. The current density is made ${k} times. With Black's equation (n = 2), it lasts`,
      y / k / k,
      'years',
      [y / k, y * k * k, y],
      `MTTF goes as 1/J².\n${k}² = ${k * k}.\n${y}/${k * k} = @.`,
    ]),
  ],
  'thin-films': [
    num(
      'E',
      { r: [10, 20, 50, 100], l: [100, 200, 500], w: [5, 10, 20] },
      ({ r, l, w }) => [
        `A film has a sheet resistance of ${r} Ω/□. A strip ${l} µm long and ${w} µm wide has a resistance of`,
        (r * l) / w,
        'Ω',
        [(r * w) / l, r * l, r / (l / w)],
        `Squares = L/W = ${l}/${w} = ${f(l / w)}.\nR = ${r} × ${f(l / w)} = @.`,
      ],
      { n: 6 },
    ),
    num(
      'M',
      { p: [2.7, 1.7, 100, 500], t: [50, 100, 200, 500] },
      ({ p, t }) => [
        `A film has a resistivity of ${p} µΩ·cm and a thickness of ${t} nm. Its sheet resistance is`,
        (p * 1e-6) / (t * 1e-7),
        'Ω/□',
        [p / t, (p * t) / 1000, ((p * 1e-6) / (t * 1e-7)) * 10],
        `R<sub>s</sub> = ρ/t. Use cm: t = ${t} × 10<sup>−7</sup> cm.\n${p} × 10<sup>−6</sup>/(${t} × 10<sup>−7</sup>) = @.`,
      ],
      { d: 3, n: 6 },
    ),
    num(
      'M',
      { v: [1, 2, 5, 10], i: [1, 2, 4.5] },
      ({ v, i }) => [
        `A four point probe on a large thin film reads ${v} mV at ${i} mA. The sheet resistance is`,
        (4.532 * v) / i,
        'Ω/□',
        [v / i, (4.532 * i) / v, (2 * v) / i],
        `R<sub>s</sub> = 4.532 × V/I = 4.532 × ${f(v / i, 3)} = @.`,
      ],
      { d: 2, n: 5 },
    ),
  ],
  characterization: [
    num(
      'M',
      { t: [20, 28.4, 33, 38.4, 44, 60] },
      ({ t }) => [
        `X-rays of 0.154 nm give a first order peak at 2θ = ${t}°. The plane spacing is`,
        0.154 / (2 * Math.sin(((t / 2) * PI) / 180)),
        'nm',
        [
          0.154 / (2 * Math.sin((t * PI) / 180)),
          0.154 / Math.sin(((t / 2) * PI) / 180),
          2 * 0.154 * Math.sin(((t / 2) * PI) / 180),
        ],
        `θ = ${t}/2 = ${t / 2}°, and sin θ = ${f(Math.sin(((t / 2) * PI) / 180), 3)}.\nd = λ/(2 sin θ) = 0.154/${f(2 * Math.sin(((t / 2) * PI) / 180), 3)} = @.`,
      ],
      { d: 3 },
    ),
    num(
      'M',
      { v: [1, 5, 10, 20, 30, 100] },
      ({ v }) => [
        `Neglecting relativity, the wavelength of electrons accelerated by ${v} kV is`,
        (1.226 / sq(v * 1000)) * 1000,
        'pm',
        [(1.226 / sq(v)) * 1000, (1.226 / (v * 1000)) * 1000, (1.226 / sq(v * 1000)) * 10000],
        `λ = 1.226/√V nm.\n√${v * 1000} = ${f(sq(v * 1000), 1)}.\n1.226/${f(sq(v * 1000), 1)} nm = @.`,
      ],
      { d: 1 },
    ),
    num(
      'M',
      {
        a: [0.543, 0.565, 0.4],
        h: [
          [1, 1, 1],
          [2, 2, 0],
          [1, 0, 0],
          [2, 0, 0],
          [3, 1, 1],
        ],
      },
      ({ a, h }) => {
        const n = h[0] ** 2 + h[1] ** 2 + h[2] ** 2;
        return [
          `A cubic crystal has a = ${a} nm. The spacing of its (${h.join('')}) planes is`,
          a / sq(n),
          'nm',
          [a / n, a * sq(n), a / (h[0] + h[1] + h[2] + 1)],
          `d = a/√(h² + k² + l²).\nThe root of ${n} is ${f(sq(n), 3)}.\n${a}/${f(sq(n), 3)} = @.`,
        ];
      },
      { d: 3 },
    ),
  ],
  'mos-scaling': [
    num('E', { n: [0.5, 1, 2, 5, 10], y: [4, 6, 8, 10] }, ({ n, y }) => [
      `A chip has ${n} billion transistors. If the number doubles every 2 years, after ${y} years it has`,
      n * 2 ** (y / 2),
      'billion',
      [(n * y) / 2, n * 2 ** y, (n * 2 ** (y / 2)) / 2],
      `${y}/2 = ${y / 2} doublings.\n2<sup>${y / 2}</sup> = ${2 ** (y / 2)}.\n${n} × ${2 ** (y / 2)} = @.`,
    ]),
    num(
      'M',
      {
        S: [1.4, 2, 3],
        q: [
          ['gate delay', -1],
          ['power per gate', -2],
          ['drain current', -1],
          ['oxide capacitance per area', 1],
          ['channel doping', 1],
          ['gate area', -2],
          ['power density', 0],
        ],
      },
      ({ S, q }) => [
        `In constant field scaling with S = ${S}, the ${q[0]} is multiplied by`,
        S ** q[1],
        '',
        [S ** (q[1] - 1), S ** (q[1] + 1), S ** -(q[1] || 2)],
        `Sizes and voltages become 1/S, and doping becomes S.\nFor ${q[0]} this gives S<sup>${String(q[1]).replace('-', '−')}</sup>.\nWith S = ${S}: @.`,
      ],
      { d: 3, n: 7 },
    ),
    num(
      'M',
      { t: [2, 3, 4, 5], k: [7.8, 19.5, 22, 25] },
      ({ t, k }) => [
        `A gate insulator of ${t} nm has a relative permittivity of ${k}. Its equivalent oxide thickness is`,
        (t * 3.9) / k,
        'nm',
        [(t * k) / 3.9, t / 3.9, t],
        `EOT = t × 3.9/k = ${t} × 3.9/${k} = @.`,
      ],
      { d: 3 },
    ),
  ],
  ccd: [
    num(
      'M',
      { e: [0.999, 0.9995, 0.9999, 0.99999], n: [100, 500, 1000, 2000] },
      ({ e, n }) =>
        e ** n > 0.9975
          ? null
          : [
              `A CCD has a transfer efficiency of ${e}. After ${n} transfers, the part of the charge that remains is`,
              e ** n,
              '',
              [e, 1 - e ** n, 1 - (1 - e) * n * 2 > 0 ? 1 - (1 - e) * n * 2 : ((1 - e) * n) / 5],
              `Remaining part = η<sup>n</sup> = ${e}<sup>${n}</sup>.\nUse e<sup>−nε</sup> with ε = ${f(1 - e)}: nε = ${f(n * (1 - e), 3)}.\nResult: @.`,
            ],
      { d: 3, n: 7 },
    ),
    num(
      'E',
      { n: [100, 256, 500, 1000], c: [0.5, 1, 2, 5] },
      ({ n, c }) => [
        `A CCD delay line has ${n} stages and a ${c} MHz clock. Its delay is`,
        n / c,
        'µs',
        [n * c, (c / n) * 1000, (2 * n) / c],
        `Delay = n/f = ${n}/${c} MHz = @.`,
      ],
      { n: 6 },
    ),
    num(
      'M',
      { a: [100, 200, 400], c: [100, 172], v: [2, 3, 5] },
      ({ a, c, v }) => [
        `A CCD gate has an area of ${a} µm², an oxide capacitance of ${c} nF/cm² and V<sub>G</sub> − V<sub>T</sub> = ${v} V. The largest charge it holds is about`,
        a * 1e-8 * c * 1e-9 * v * 1e12,
        'pC',
        [a * 1e-8 * c * 1e-9 * v * 1e13, (a * c) / 1e5, (a * 1e-8 * c * 1e-9 * v * 1e12) / v],
        `Q = C<sub>ox</sub> × A × V.\nA = ${a} × 10<sup>−8</sup> cm².\n${c} × 10<sup>−9</sup> × ${a} × 10<sup>−8</sup> × ${v} C = @.`,
      ],
      { d: 3, n: 5 },
    ),
  ],
  'vlsi-layout': [
    num(
      'E',
      {
        l: [0.09, 0.065, 0.125, 0.25, 0.5],
        w: [
          ['metal 1 line', 3],
          ['polysilicon line', 2],
          ['contact side', 2],
        ],
      },
      ({ l, w }) => [
        `With λ = ${l} µm, the smallest ${w[0]} (a ${w[1]}λ rule) is`,
        l * w[1],
        'µm',
        [l, l * (w[1] + 1), l / w[1]],
        `${w[1]} × ${l} = @.`,
      ],
      { d: 3, n: 6 },
    ),
    num(
      'E',
      {
        n: [2, 3, 4, 5],
        g: [
          ['NAND', 0],
          ['NOR', 0],
          ['AND', 2],
          ['OR', 2],
        ],
      },
      ({ n, g }) => [
        `How many transistors does a static CMOS ${n}-input ${g[0]} gate need?`,
        2 * n + g[1],
        '',
        [2 * n + 2 - g[1], n + 1, 4 * n],
        `An inverting CMOS gate needs 2 for each input: 2 × ${n} = ${2 * n}.\n${g[1] ? `${g[0]} also needs an inverter: + 2.` : `${g[0]} already inverts, so nothing is added.`}\nTotal: @.`,
      ],
      { n: 6 },
    ),
    num(
      'E',
      { p: [0.13, 0.18, 0.25, 0.35, 0.5, 90, 65] },
      ({ p }) => [
        `For a ${p} ${p > 1 ? 'nm' : 'µm'} process, the value of λ is normally`,
        p / 2,
        p > 1 ? 'nm' : 'µm',
        [p, 2 * p, p / 4],
        `The smallest channel length is 2λ.\nλ = ${p}/2 = @.`,
      ],
      { d: 3, n: 4 },
    ),
  ],
};
