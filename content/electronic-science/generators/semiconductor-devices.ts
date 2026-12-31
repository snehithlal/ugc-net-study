import { num, f, p10, VT, type ProblemSet } from './kit.ts';
const e = Math.exp,
  ln = Math.log,
  sq = Math.sqrt;
/** Compares a wavelength in nm with the borders of visible light. */
function lightOf(nm: number): string {
  const size = `${f(nm, 0)} nm`;
  if (nm < 400) return `${size} is less than 400 nm: ultraviolet.`;
  if (nm > 700) return `${size} is more than 700 nm: infrared.`;
  return `${size} lies between 400 and 700 nm: visible light.`;
}

export const problems: ProblemSet = {
  'energy-bands': [
    num(
      'E',
      {
        m: [
          ['InSb', 0.17],
          ['Ge', 0.66],
          ['Si', 1.12],
          ['GaAs', 1.42],
          ['AlAs', 2.16],
          ['GaN', 3.4],
          ['ZnO', 3.3],
        ],
      },
      ({ m }) => [
        `The band gap of ${m[0]} is ${m[1]} eV. The longest wavelength it can absorb is about`,
        1.24 / m[1],
        'µm',
        [m[1] / 1.24, 1.24 * m[1], 12.4 / m[1]],
        `A photon needs at least the gap energy.\nFormula: λ(µm) = 1.24/E<sub>g</sub>(eV).\nPut in the gap: 1.24/${m[1]} = @.\nChange µm into nm: × 1000 gives about ${f(1240 / m[1], 0)} nm.\n${lightOf(1240 / m[1])}`,
      ],
      { d: 3, n: 6 },
    ),
    num(
      'M',
      { a: [0.1, 0.2, 0.4, 0.5, 0.8, 1.2] },
      ({ a }) => [
        `Near its lowest point a band follows E = ħ²k²/(${a} m<sub>0</sub>). The effective mass is`,
        a / 2,
        'm<sub>0</sub>',
        [a, 2 * a, 1 / a],
        `Formula: m* = ħ²/(d²E/dk²).\nDifferentiate twice: d²E/dk² = 2ħ²/(${a} m<sub>0</sub>).\nSo m* = ${a} m<sub>0</sub>/2 = @.`,
      ],
      { d: 3 },
    ),
    num(
      'E',
      { l: [450, 520, 590, 650, 870, 1300, 1550] },
      ({ l }) => [
        `Light of wavelength ${l} nm has a photon energy of`,
        1240 / l,
        'eV',
        [l / 1240, (1240 / l) * 2, 1240 / l / 1.6],
        `Formula: E(eV) = 1.24/λ(µm).\nChange nm into µm: ${l}/1000 = ${l / 1000} µm.\nPut it in: 1.24/${l / 1000} = @.\n${lightOf(l)}`,
      ],
      { d: 2 },
    ),
    num(
      'M',
      { t: [77, 150, 300, 400, 500, 600] },
      ({ t }) => [
        `The heat energy kT at ${t} K is about (k = 8.62 × 10<sup>−5</sup> eV/K)`,
        0.0862 * t,
        'meV',
        [0.0862 * t * 1.5, t / 0.0862 / 100, (0.0862 * t) / 10],
        `kT = 8.62 × 10<sup>−5</sup> × ${t} eV.\nThis is @. Compare: 26 meV at 300 K.`,
      ],
      { d: 1 },
    ),
  ],
  'fermi-carriers': [
    num('M', { d: [14, 15, 16, 17, 18], k: [1, 2, 5] }, ({ d, k }) => [
      `Silicon is doped with ${k === 1 ? '' : k + ' × '}${p10(d)} donors per cm³. With n<sub>i</sub> = 1.5 × 10<sup>10</sup> cm⁻³, the hole concentration is`,
      f(2.25e20 / (k * 10 ** d)) + ' cm⁻³',
      '',
      [f(1.5e10 / k) + ' cm⁻³', f(k * 10 ** d) + ' cm⁻³', f((2.25e20 / (k * 10 ** d)) * 10) + ' cm⁻³'],
      `All donors are ionised: n = ${f(k * 10 ** d)} cm⁻³.\nMass action: np = n<sub>i</sub>² = 2.25 × 10<sup>20</sup>.\np = 2.25 × 10<sup>20</sup>/n = @.`,
    ]),
    num(
      'M',
      { x: [0.026, 0.052, 0.078, 0.1, 0.13, 0.2] },
      ({ x }) => [
        `A state is ${x} eV above the Fermi level at 300 K (kT = 0.026 eV). The chance that it is filled is about`,
        1 / (1 + e(x / 0.026)),
        '',
        [1 - 1 / (1 + e(x / 0.026)), 0.5, e(-x / 0.052)],
        `f = 1/(1 + e<sup>(E−E<sub>F</sub>)/kT</sup>).\nPower: ${x}/0.026 = ${f(x / 0.026)}.\nf = 1/(1 + ${f(e(x / 0.026))}) = @.`,
      ],
      { d: 4 },
    ),
    num(
      'M',
      { d: [15, 16, 17], m: [1000, 1200, 1300, 800] },
      ({ d, m }) => [
        `n-type silicon has n = ${p10(d)} cm⁻³ and µ<sub>n</sub> = ${m} cm²/V·s. Its resistivity is`,
        1 / (1.6e-19 * 10 ** d * m),
        'Ω·cm',
        [1.6e-19 * 10 ** d * m, 10 / (1.6e-19 * 10 ** d * m), 0.1 / (1.6e-19 * 10 ** d * m)],
        `σ = qnµ = 1.6 × 10<sup>−19</sup> × ${p10(d)} × ${m} = ${f(1.6e-19 * 10 ** d * m, 3)} S/cm.\nρ = 1/σ = @.`,
      ],
      { d: 3 },
    ),
    num(
      'E',
      { m: [400, 480, 600, 1000, 1350, 3900, 8500] },
      ({ m }) => [
        `Carriers have a mobility of ${m} cm²/V·s at 300 K (kT/q = 0.026 V). Their diffusion constant is`,
        m * 0.026,
        'cm²/s',
        [m / 0.026 / 1000, m * 0.26, m * 0.0026],
        `Einstein relation: D = µ × kT/q.\n${m} × 0.026 = @.`,
      ],
      { d: 1 },
    ),
    num(
      'H',
      { d: [14, 15, 16, 17] },
      ({ d }) => [
        `Silicon has N<sub>A</sub> = ${p10(d)} cm⁻³ (n<sub>i</sub> = 1.5 × 10<sup>10</sup>, kT = 0.026 eV). How far is the Fermi level from the intrinsic level?`,
        0.026 * ln(10 ** d / 1.5e10),
        'eV',
        [0.026 * Math.log10(10 ** d / 1.5e10), 0.052 * ln(10 ** d / 1.5e10), 0.56],
        `E<sub>i</sub> − E<sub>F</sub> = kT ln(N<sub>A</sub>/n<sub>i</sub>).\nRatio = ${f(10 ** d / 1.5e10)}, and its natural log is ${f(ln(10 ** d / 1.5e10))}.\n0.026 × that = @, below the middle because it is p-type.`,
      ],
      { d: 3, n: 4 },
    ),
    num(
      'M',
      { D: [10, 12.5, 25, 35], t: [1, 4, 10, 0.1] },
      ({ D, t }) => [
        `Carriers have D = ${D} cm²/s and a lifetime of ${t} µs. The diffusion length is`,
        sq(D * t * 1e-6) * 1e4,
        'µm',
        [sq(D * t), D * t, sq(D * t * 1e-6) * 1e3],
        `L = √(Dτ) = √(${D} × ${t} × 10<sup>−6</sup>) cm.\n= ${f(sq(D * t * 1e-6), 5)} cm = @.`,
      ],
      { d: 1 },
    ),
  ],
  'zener-tunnel': [
    num(
      'M',
      { v: [15, 18, 20, 24, 30], z: [5, 6, 10, 12], r: [200, 250, 500, 1000], l: [1, 2, 3] },
      ({ v, z, r, l }) => {
        const is = ((v - z) / r) * 1000,
          il = z / l;
        return is <= il + 0.5
          ? null
          : [
              `A Zener regulator has V<sub>in</sub> = ${v} V, R<sub>S</sub> = ${r} Ω, V<sub>Z</sub> = ${z} V and R<sub>L</sub> = ${l} kΩ. The Zener current is`,
              is - il,
              'mA',
              [is, il, is + il],
              `Series current: (${v} − ${z})/${r} = ${f(is)} mA.\nLoad current: ${z}/${l} kΩ = ${f(il)} mA.\nZener current = ${f(is)} − ${f(il)} = @.`,
            ];
      },
      { n: 6 },
    ),
    num('E', { z: [3.3, 5.1, 6.2, 9.1, 12], i: [5, 10, 20, 50] }, ({ z, i }) => [
      `A ${z} V Zener diode carries ${i} mA in breakdown. Its power is`,
      z * i,
      'mW',
      [(z / i) * 1000, i / z, z * i * 2],
      `P = V<sub>Z</sub>I<sub>Z</sub> = ${z} × ${i} = @.`,
    ]),
    num(
      'M',
      { ip: [5, 10, 20], iv: [1, 2], vp: [50, 60, 100], vv: [300, 350, 420] },
      ({ ip, iv, vp, vv }) => [
        `A tunnel diode has its peak at ${vp} mV, ${ip} mA and its valley at ${vv} mV, ${iv} mA. The average resistance between them is`,
        (vv - vp) / (iv - ip),
        'Ω',
        [(vv - vp) / (ip - iv), -vv / iv, vp / ip],
        `R = ΔV/ΔI = (${vv} − ${vp})/(${iv} − ${ip}) = ${vv - vp}/(${iv - ip}) = @.\nIt is negative because current falls while voltage rises.`,
      ],
      { d: 1 },
    ),
    num(
      'H',
      { v: [12, 15, 20], z: [5, 6, 8, 10], p: [0.25, 0.4, 0.5, 1] },
      ({ v, z, p }) => [
        `A ${z} V, ${p} W Zener is fed from ${v} V with no load. The smallest safe series resistor is`,
        (v - z) / (p / z),
        'Ω',
        [v / (p / z), z / (p / z), (v - z) / (p / z) / 2],
        `Largest Zener current: P/V = ${p}/${z} = ${f((p / z) * 1000)} mA.\nR = (${v} − ${z})/${f((p / z) * 1000)} mA = @.`,
      ],
      { d: 0 },
    ),
  ],
  'metal-semiconductor': [
    num('E', { m: [4.6, 4.7, 4.75, 4.8, 5.1, 5.65], c: [4.05, 4.07] }, ({ m, c }) => [
      `A metal with φ<sub>m</sub> = ${m} eV is put on an n-type semiconductor with electron affinity ${c} eV. The ideal barrier height is`,
      m - c,
      'eV',
      [m + c, c / m, (m - c) / 2],
      `φ<sub>B</sub> = φ<sub>m</sub> − χ = ${m} − ${c} = @.`,
    ]),
    num('M', { m: [4.6, 4.75, 5.1], s: [4.2, 4.25, 4.3, 4.35] }, ({ m, s }) => [
      `A Schottky contact has φ<sub>m</sub> = ${m} eV and the n-type semiconductor has a work function of ${s} eV. The built-in potential is`,
      m - s,
      'V',
      [m + s, m - 4.05, (m - s) * 2 + 0.1],
      `V<sub>bi</sub> = φ<sub>m</sub> − φ<sub>s</sub> = ${m} − ${s} = @.\nThe electron affinity would give the barrier height instead.`,
    ]),
    num(
      'M',
      {
        b: [0.55, 0.6, 0.65, 0.7, 0.8],
        g: [
          ['silicon', 1.12],
          ['GaAs', 1.42],
        ],
      },
      ({ b, g }) => [
        `A metal has a barrier of ${b} eV on n-type ${g[0]} (E<sub>g</sub> = ${g[1]} eV). Its ideal barrier on p-type ${g[0]} is`,
        g[1] - b,
        'eV',
        [g[1] + b, b, g[1] / 2],
        `The two barriers add up to the gap.\n${g[1]} − ${b} = @.`,
      ],
    ),
    num('H', { v: [0.4, 0.5, 0.6], r: [1, 3.5, 5, 9.4], c: [10, 20, 50] }, ({ v, r, c }) => [
      `A Schottky diode has V<sub>bi</sub> = ${v} V and a zero-bias capacitance of ${c} pF. At a reverse bias of ${r} V its capacitance is`,
      c / sq(1 + r / v),
      'pF',
      [c / (1 + r / v), c * sq(1 + r / v), c / sq(r)],
      `C = C<sub>0</sub>/√(1 + V<sub>R</sub>/V<sub>bi</sub>).\n1 + ${r}/${v} = ${f(1 + r / v)}; its root is ${f(sq(1 + r / v))}.\n${c}/${f(sq(1 + r / v))} = @.`,
    ]),
  ],
  jfet: [
    num(
      'E',
      { i: [4, 8, 10, 12, 16], p: [4, 5, 8], k: [0.25, 0.5, 0.75] },
      ({ i, p, k }) => [
        `An n-channel JFET has I<sub>DSS</sub> = ${i} mA and V<sub>P</sub> = −${p} V. At V<sub>GS</sub> = −${f(p * k)} V, the drain current is`,
        i * (1 - k) ** 2,
        'mA',
        [i * (1 - k), i * k * k, i * (1 + k) ** 2],
        `Ratio V<sub>GS</sub>/V<sub>P</sub> = ${k}.\n1 − ${k} = ${1 - k}. Squared: ${f((1 - k) ** 2, 4)}.\n${i} × ${f((1 - k) ** 2, 4)} = @.`,
      ],
      { d: 3, n: 6 },
    ),
    num('E', { i: [4, 6, 8, 10, 12], p: [2, 3, 4, 5, 6] }, ({ i, p }) => [
      `A JFET has I<sub>DSS</sub> = ${i} mA and |V<sub>P</sub>| = ${p} V. Its largest transconductance g<sub>m0</sub> is`,
      (2 * i) / p,
      'mS',
      [i / p, i / (2 * p), 2 * i * p],
      `g<sub>m0</sub> = 2I<sub>DSS</sub>/|V<sub>P</sub>| = 2 × ${i}/${p} = @.`,
    ]),
    num('E', { g: [2, 2.5, 4, 5], r: [10, 20, 40, 50] }, ({ g, r }) => [
      `A JFET has g<sub>m</sub> = ${g} mS and r<sub>d</sub> = ${r} kΩ. Its amplification factor is`,
      g * r,
      '',
      [r / g, g / r, g * r * 10],
      `µ = g<sub>m</sub>r<sub>d</sub>.\nmS × kΩ has no unit, so ${g} × ${r} = @.`,
    ]),
    num('M', { g: [2, 4, 5], r: [20, 40, 50], d: [2, 4, 5, 10] }, ({ g, r, d }) => [
      `A common source amplifier has g<sub>m</sub> = ${g} mS, r<sub>d</sub> = ${r} kΩ and R<sub>D</sub> = ${d} kΩ. Its voltage gain is`,
      (-g * r * d) / (r + d),
      '',
      [-g * d, (g * r * d) / (r + d), -g * (r + d)],
      `r<sub>d</sub> ∥ R<sub>D</sub> = ${r * d}/${r + d} = ${f((r * d) / (r + d))} kΩ.\nA = −g<sub>m</sub> × that = @.\nThe minus sign shows a 180° shift.`,
    ]),
  ],
  'mosfet-basics': [
    num(
      'M',
      { k: [0.5, 1, 2, 4], t: [0.5, 1, 1.5], g: [2.5, 3, 4, 5], d: [0.5, 1, 4, 6] },
      ({ k, t, g, d }) => {
        const o = g - t,
          sat = d >= o,
          x = sat ? (k / 2) * o * o : k * (o * d - (d * d) / 2),
          y = sat ? k * (o * d - (d * d) / 2) : (k / 2) * o * o;
        return [
          `An nMOS has k = µ<sub>n</sub>C<sub>ox</sub>W/L = ${k} mA/V² and V<sub>T</sub> = ${t} V. With V<sub>GS</sub> = ${g} V and V<sub>DS</sub> = ${d} V, the drain current is`,
          x,
          'mA',
          [y > 0 ? y : 2 * x, 2 * x, k * o],
          `Overdrive: ${g} − ${t} = ${f(o)} V, so the device is on.\nV<sub>DS</sub> = ${d} V is ${sat ? 'not less' : 'less'} than ${f(o)} V: ${sat ? 'saturation' : 'triode region'}.\n${sat ? `I = (k/2)V<sub>ov</sub>² = ${k / 2} × ${f(o * o)}` : `I = k[V<sub>ov</sub>V<sub>DS</sub> − V<sub>DS</sub>²/2] = ${k}[${f(o * d)} − ${f((d * d) / 2, 3)}]`} = @.`,
        ];
      },
      { d: 3, n: 8 },
    ),
    num('E', { i: [0.5, 1, 2, 4, 5], o: [0.2, 0.5, 1, 2] }, ({ i, o }) => [
      `A MOSFET in saturation has I<sub>D</sub> = ${i} mA at an overdrive of ${o} V. Its transconductance is`,
      (2 * i) / o,
      'mS',
      [i / o, i * o, i / (2 * o)],
      `g<sub>m</sub> = 2I<sub>D</sub>/V<sub>ov</sub> = 2 × ${i}/${o} = @.`,
    ]),
    num(
      'M',
      { l: [0.01, 0.02, 0.05, 0.1], i: [0.1, 0.5, 1, 2] },
      ({ l, i }) => [
        `A MOSFET has λ = ${l} V<sup>−1</sup> and I<sub>D</sub> = ${i} mA. Its output resistance is`,
        1 / (l * i),
        'kΩ',
        [l * i, (l / i) * 100, 10 / (l * i)],
        `r<sub>o</sub> = 1/(λI<sub>D</sub>) = 1/(${l} × ${i} mA) = @.`,
      ],
      { d: 1 },
    ),
  ],
  'low-dimensional': [
    num(
      'H',
      {
        L: [5, 8, 10, 20],
        m: [
          ['GaAs', 0.067],
          ['silicon', 0.26],
        ],
      },
      ({ L, m }) => [
        `An infinite quantum well in ${m[0]} (m* = ${m[1]} m<sub>0</sub>) is ${L} nm wide. Its first level is about`,
        376 / (L * L * m[1]),
        'meV',
        [376 / (L * m[1]), (376 * m[1]) / L, (4 * 376) / (L * L * m[1])],
        `E₁ = h²/(8m*L²). For a free electron in 1 nm it is 376 meV.\nDivide by L²: 376/${L * L} = ${f(376 / L / L, 3)} meV.\nDivide by ${m[1]}: @.`,
      ],
      { d: 1, n: 6 },
    ),
    num(
      'E',
      { e: [10, 20, 30, 56], n: [2, 3, 4] },
      ({ e, n }) => [
        `The first level of an infinite quantum well is ${e} meV. Level number ${n} is at`,
        e * n * n,
        'meV',
        [e * n, e / n, e * (n + 1)],
        `E<sub>n</sub> = n²E₁ = ${n * n} × ${e} = @.`,
      ],
      { n: 6 },
    ),
  ],
  'solar-cell': [
    num('E', { v: [0.5, 0.55, 0.6, 0.65], i: [2, 3, 3.5, 5], ff: [0.7, 0.75, 0.8] }, ({ v, i, ff }) => [
      `A solar cell has V<sub>oc</sub> = ${v} V, I<sub>sc</sub> = ${i} A and a fill factor of ${ff}. Its maximum power is`,
      v * i * ff,
      'W',
      [v * i, (v * i) / ff, v * i * (1 - ff)],
      `P<sub>m</sub> = FF × V<sub>oc</sub> × I<sub>sc</sub> = ${ff} × ${v} × ${i} = @.`,
    ]),
    num(
      'M',
      { vm: [0.45, 0.5, 0.52], im: [2.8, 3, 3.2], vo: [0.6, 0.62, 0.65], is: [3.4, 3.5, 3.6] },
      ({ vm, im, vo, is }) => [
        `A cell has V<sub>oc</sub> = ${vo} V, I<sub>sc</sub> = ${is} A, V<sub>m</sub> = ${vm} V and I<sub>m</sub> = ${im} A. Its fill factor is`,
        (vm * im) / (vo * is),
        '',
        [(vo * is) / (vm * im), vm / vo, im / is],
        `FF = V<sub>m</sub>I<sub>m</sub>/(V<sub>oc</sub>I<sub>sc</sub>).\nTop: ${f(vm * im, 3)}. Bottom: ${f(vo * is, 3)}.\nFF = @.`,
      ],
      { d: 3 },
    ),
    num(
      'M',
      { a: [100, 150, 200, 225], p: [1.5, 2, 3, 3.6], g: [800, 1000] },
      ({ a, p, g }) => [
        `A cell of ${a} cm² gives a maximum of ${p} W in sunlight of ${g} W/m². Its efficiency is`,
        (p / (a * 1e-4 * g)) * 100,
        '%',
        [(p / (a * 1e-4 * g)) * 10, (p / g) * 100 * 100, 100 - (p / (a * 1e-4 * g)) * 100],
        `Input power = ${g} × ${a} × 10<sup>−4</sup> m² = ${f(g * a * 1e-4)} W.\nη = ${p}/${f(g * a * 1e-4)} = @.`,
      ],
      { d: 1 },
    ),
    num(
      'M',
      { r: [6, 7, 8, 9, 10] },
      ({ r }) => [
        `In an ideal cell I<sub>L</sub>/I<sub>0</sub> = ${p10(r)}. At 300 K (V<sub>T</sub> = 26 mV), the open-circuit voltage is`,
        VT * r * ln(10),
        'V',
        [VT * r, 2 * VT * r * ln(10), VT * r * 10],
        `V<sub>oc</sub> = V<sub>T</sub> ln(I<sub>L</sub>/I<sub>0</sub>).\nln(${p10(r)}) = 2.303 × ${r} = ${f(r * ln(10))}.\n0.026 × that = @.`,
      ],
      { d: 3, n: 4 },
    ),
  ],
  'led-lcd': [
    num(
      'E',
      { e: [1.42, 1.77, 1.9, 2.0, 2.26, 2.7, 3.4] },
      ({ e }) => [
        `An LED is made from a material with a band gap of ${e} eV. It emits near`,
        1240 / e,
        'nm',
        [(e * 1240) / 4, (1240 / e) * 1.6, 1240 / (e + 1)],
        `Formula: λ(µm) = 1.24/E<sub>g</sub>(eV).\nPut in the gap: 1.24/${e} = ${f(1.24 / e, 3)} µm.\nChange µm into nm: × 1000 gives @.\n${lightOf(1240 / e)}`,
      ],
      { d: 0 },
    ),
    num(
      'E',
      { s: [5, 9, 12], f: [1.8, 2, 3.2], i: [10, 15, 20] },
      ({ s, f: vf, i }) => [
        `An LED with a forward drop of ${vf} V must carry ${i} mA from a ${s} V supply. The series resistor is`,
        ((s - vf) / i) * 1000,
        'Ω',
        [(s / i) * 1000, (vf / i) * 1000, ((s + vf) / i) * 1000],
        `Voltage left for the resistor: ${s} − ${vf} = ${f(s - vf)} V.\nR = ${f(s - vf)}/${i} mA = @.`,
      ],
      { d: 0 },
    ),
    num(
      'M',
      { n: [2.4, 3, 3.4, 3.5, 3.6] },
      ({ n }) => [
        `A flat LED chip has a refractive index of ${n}. Its critical angle to air is about`,
        (Math.asin(1 / n) * 180) / Math.PI,
        '°',
        [
          90 - (Math.asin(1 / n) * 180) / Math.PI,
          (Math.atan(n) * 180) / Math.PI,
          (2 * Math.asin(1 / n) * 180) / Math.PI,
        ],
        `sin θ<sub>c</sub> = 1/n = ${f(1 / n, 3)}.\nθ<sub>c</sub> = @. Light outside this narrow cone stays trapped.`,
      ],
      { d: 1, n: 4 },
    ),
    num(
      'M',
      { r: [10, 20, 50], q: [10, 30, 100] },
      ({ r, q }) => [
        `In an LED the radiative lifetime is ${r} ns and the non-radiative lifetime is ${q} ns. The internal quantum efficiency is`,
        (q / (r + q)) * 100,
        '%',
        [(r / (r + q)) * 100 === (q / (r + q)) * 100 ? 25 : (r / (r + q)) * 100, (r * q) / (r + q), 100],
        `η = τ<sub>nr</sub>/(τ<sub>r</sub> + τ<sub>nr</sub>) = ${q}/(${r} + ${q}) = @.`,
      ],
      { d: 1, n: 4 },
    ),
  ],
};
