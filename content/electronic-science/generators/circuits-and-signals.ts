import { num, f, type ProblemSet } from './kit.ts';
const sq = Math.sqrt,
  PI = Math.PI;
const g = (x: number) => f(x, 3);
export const problems: ProblemSet = {
  'mesh-nodal': [
    num(
      'M',
      { v: [10, 12, 20, 24, 30], a: [2, 3, 4, 6], b: [4, 6, 12], c: [3, 4, 6, 12] },
      ({ v, a, b, c }) => {
        const G = 1 / a + 1 / b + 1 / c;
        return [
          `A ${v} V source feeds a node through ${a} Ω. From the node, ${b} Ω and ${c} Ω go to ground. The node voltage is`,
          v / a / G,
          'V',
          [(v / a) * G, (v * b) / (a + b), (v * c) / (a + c)],
          `KCL: (V − ${v})/${a} + V/${b} + V/${c} = 0.\nV(1/${a} + 1/${b} + 1/${c}) = ${v}/${a}.\nV × ${g(G)} = ${g(v / a)}.\nV = @.`,
        ];
      },
      { n: 7 },
    ),
    num(
      'M',
      { v: [10, 12, 20, 30], a: [1, 2, 3], s: [2, 4, 6], b: [2, 4, 6] },
      ({ v, a, s, b }) => {
        const i1 = v / (a + (s * b) / (s + b));
        return [
          `Mesh 1 has a ${v} V source, ${a} Ω and a shared ${s} Ω. Mesh 2 has the shared ${s} Ω and ${b} Ω. The mesh current I₂ is`,
          (i1 * s) / (s + b),
          'A',
          [i1, (i1 * b) / (s + b), v / (a + s + b)],
          `Mesh 1: ${v} = ${a}I₁ + ${s}(I₁ − I₂).\nMesh 2: 0 = ${s}(I₂ − I₁) + ${b}I₂, so I₂ = ${s}I₁/${s + b}.\nPut it in mesh 1: I₁ = ${g(i1)} A.\nI₂ = @.`,
        ];
      },
      { n: 6 },
    ),
    num('E', { b: [7, 8, 9, 10, 12, 14], n: [4, 5, 6, 7, 8] }, ({ b, n }) =>
      b - n + 1 < 2
        ? null
        : [
            `A planar circuit has ${b} branches and ${n} nodes. Mesh analysis needs how many equations?`,
            b - n + 1,
            '',
            [n - 1, b - n, b - 1],
            `B − N + 1 = ${b} − ${n} + 1 = @.\nNodal analysis would need N − 1 = ${n - 1}.`,
          ],
    ),
  ],
  'network-graphs': [
    num('E', { n: [4, 5, 6, 7, 8], b: [8, 9, 10, 12, 14, 15] }, ({ n, b }) =>
      b < n || b > (n * (n - 1)) / 2
        ? null
        : [
            `A connected graph has ${n} nodes and ${b} branches. The number of links is`,
            b - n + 1,
            '',
            [n - 1, b - n, b],
            `Twigs = N − 1 = ${n - 1}.\nLinks = B − twigs = ${b} − ${n - 1} = @.`,
          ],
    ),
    num(
      'E',
      { n: [3, 4, 5, 6] },
      ({ n }) => [
        `How many trees does a complete graph with ${n} nodes have?`,
        n ** (n - 2),
        '',
        [(n * (n - 1)) / 2, n ** (n - 1), (n - 1) ** (n - 2)],
        `For a complete graph, trees = N<sup>N−2</sup>.\n${n}<sup>${n - 2}</sup> = @.`,
      ],
      { n: 4 },
    ),
    num('E', { n: [4, 5, 6, 7, 8, 10] }, ({ n }) => [
      `A complete graph (every pair of nodes joined once) with ${n} nodes has how many branches?`,
      (n * (n - 1)) / 2,
      '',
      [n * n, n * (n - 1), n - 1],
      `Each of ${n} nodes joins ${n - 1} others, and each branch is counted twice.\n${n} × ${n - 1}/2 = @.`,
    ]),
    num('H', { a: [2, 3], b: [2, 3, 4], c: [1, 2] }, ({ a, b, c }) => [
      `A graph of 3 nodes has ${a} branches between nodes 1 and 2, ${b} between 2 and 3, and ${c} between 1 and 3. The number of trees is`,
      a * b + b * c + a * c,
      '',
      [a * b * c, a + b + c, a * b],
      `A tree here has two branches, one from each of two different pairs.\nCount: ${a}×${b} + ${b}×${c} + ${a}×${c} = @.\nThe determinant of AAᵀ gives the same.`,
    ]),
  ],
  laplace: [
    num('M', { k: [2, 3, 5, 6, 10, 12, 20], a: [2, 4, 5] }, ({ k, a }) => [
      `F(s) = ${k}/[s(s + ${a})]. The final value of f(t) is`,
      k / a,
      '',
      [k, 0, k * a],
      `sF(s) = ${k}/(s + ${a}). Its pole is on the left, so the theorem may be used.\nPut s = 0: ${k}/${a} = @.`,
    ]),
    num('M', { b: [1, 2, 3, 5], c: [2, 4, 7, 10], a: [1, 2, 3] }, ({ b, c, a }) => [
      `F(s) = (${b}s + ${c})/[s(s + ${a})]. The initial value f(0⁺) is`,
      b,
      '',
      [c / a, c, 0],
      `Initial value = lim sF(s) as s → ∞.\nsF(s) = (${b}s + ${c})/(s + ${a}).\nFor very large s only the s terms matter: ${b}s/s = @.`,
    ]),
    num('M', { a: [1, 2, 3], b: [4, 5, 6], k: [6, 12, 20, 24] }, ({ a, b, k }) => [
      `In the partial fractions of ${k}/[(s + ${a})(s + ${b})], the number over (s + ${a}) is`,
      k / (b - a),
      '',
      [k / (a - b), k / (a + b), k / (a * b)],
      `Cover (s + ${a}) and put s = −${a} in the rest.\n${k}/(−${a} + ${b}) = ${k}/${b - a} = @.`,
    ]),
    num('E', { a: [2, 3, 4, 5], w: [2, 3, 5, 10] }, ({ a, w }) => [
      `The Laplace transform of e<sup>−${a}t</sup> sin ${w}t is`,
      `${w}/[(s + ${a})² + ${w * w}]`,
      '',
      [`(s + ${a})/[(s + ${a})² + ${w * w}]`, `${w}/[(s − ${a})² + ${w * w}]`, `${w}/(s² + ${w * w})`],
      `sin ${w}t gives ${w}/(s² + ${w * w}).\nMultiplying by e<sup>−${a}t</sup> replaces s by s + ${a}.\nSo @.`,
    ]),
  ],
  fourier: [
    num(
      'M',
      { a: [1, 2, 5, 10], n: [1, 3, 5, 7] },
      ({ a, n }) => [
        `A square wave swings between +${a} V and −${a} V. The peak of its harmonic number ${n} is`,
        (4 * a) / (n * PI),
        'V',
        [(2 * a) / (n * PI), (4 * a) / PI / n / n + 0.001, a / n],
        `b<sub>n</sub> = 4A/(nπ) = 4 × ${a}/(${n}π) = @.`,
      ],
      { n: 6 },
    ),
    num('E', { t: [1, 2, 5, 10, 20, 50, 100] }, ({ t }) => [
      `A rectangular pulse is ${t} µs wide. The first zero of its spectrum is at`,
      1000 / t,
      'kHz',
      [500 / t, 2000 / t, t],
      `The first zero of the sinc is at f = 1/τ.\n1/${t} µs = @.`,
    ]),
    num('M', { d: [1, 2, 3, 5], a: [2, 4, 6], b: [2, 4, 8] }, ({ d, a, b }) => [
      `x(t) = ${d} + ${a} cos ωt + ${b} sin 3ωt. Its average power (in 1 Ω) is`,
      d * d + (a * a) / 2 + (b * b) / 2,
      'W',
      [d * d + a * a + b * b, (d + a + b) ** 2 / 2, (a * a + b * b) / 2],
      `DC gives the full square: ${d * d}.\nEach sine or cosine gives half of its peak squared: ${(a * a) / 2} and ${(b * b) / 2}.\nTotal: @.`,
    ]),
    num(
      'M',
      { k: [3, 4, 5, 6, 8, 10] },
      ({ k }) => {
        const N = 2 ** k;
        return [
          `A radix-2 FFT of ${N} points needs how many complex multiplications?`,
          (N / 2) * k,
          '',
          [N * N, N * k, N / 2],
          `(N/2) log₂N = ${N / 2} × ${k} = @.\nThe direct DFT would need N² = ${N * N}.`,
        ];
      },
      { n: 4, d: 0 },
    ),
  ],
  'z-transform': [
    num('M', { a: [0.2, 0.3, 0.5, 0.8], b: [1.2, 1.5, 0.4, 0.9, 2] }, ({ a, b }) =>
      (a as number) === b
        ? null
        : [
            `A causal system has poles at z = ${a} and z = ${b}. It is`,
            b < 1 ? 'stable' : 'unstable',
            '',
            b < 1
              ? ['unstable', 'marginally stable', 'stable only for even inputs']
              : ['stable', 'marginally stable', 'stable only for even inputs'],
            `Compare each pole with 1.\n|${a}| is less than 1. |${b}| is ${b < 1 ? 'also less than' : 'greater than'} 1.\nSo the system is @.`,
          ],
    ),
    num('M', { a: [0.5, 0.25, 0.8, 0.2], k: [1, 2, 3] }, ({ a, k }) => [
      `X(z) = ${k === 1 ? '' : k}z/[(z − 1)(z − ${a})], |z| &gt; 1. The final value of x[n] is`,
      k / (1 - a),
      '',
      [k, k / a, k * (1 - a)],
      `Final value = lim (z − 1)X(z) as z → 1.\n= ${k} × 1/(1 − ${a}) = @.\nThe other pole, ${a}, is inside the unit circle, so the theorem may be used.`,
    ]),
    num(
      'E',
      {
        x: [
          [1, 2, 3],
          [2, 0, 1],
          [1, 1, 1],
          [3, 1, 2],
        ],
        h: [
          [1, 1],
          [1, 2],
          [2, 1],
          [1, -1],
        ],
      },
      ({ x, h }) => {
        const y = [x[0] * h[0], x[0] * h[1] + x[1] * h[0], x[1] * h[1] + x[2] * h[0], x[2] * h[1]],
          w = (v: readonly number[] | number[]) => `{${v.map((q: number) => f(q)).join(', ')}}`;
        return [
          `The linear convolution of ${w(x)} and ${w(h)} is`,
          w(y),
          '',
          [w([y[0], y[1] + 1, y[2], y[3]]), w([...y].reverse()), w([y[0], y[2], y[1], y[3] + 1])],
          `Multiply like polynomials.\nFirst: ${x[0]}×${h[0]} = ${y[0]}.\nSecond: ${x[0]}×(${h[1]}) + ${x[1]}×${h[0]} = ${y[1]}.\nThird: ${x[1]}×(${h[1]}) + ${x[2]}×${h[0]} = ${y[2]}.\nFourth: ${x[2]}×(${h[1]}) = ${y[3]}.\nAnswer: @.`.replace(
            /-/g,
            '−',
          ),
        ];
      },
      { n: 6 },
    ),
  ],
  'sampling-dsp': [
    num(
      'M',
      { f: [6, 7, 8, 9, 11, 12, 13, 14, 17, 22], s: [8, 10, 12, 15, 16, 20] },
      ({ f: x, s }) => {
        if (x <= s / 2) return null;
        const k = Math.round(x / s),
          a = Math.abs(x - k * s);
        return a === 0 || a === s / 2
          ? null
          : [
              `A ${x} kHz tone is sampled at ${s} kHz without a filter. The tone heard after reconstruction is`,
              a,
              'kHz',
              [x, s, x - s / 2, s / 2, x + s].filter((y) => y !== a),
              `Half of the sampling rate is ${s / 2} kHz. The tone is above it, so it is aliased.\nThe nearest multiple of ${s} is ${k * s}.\n|${x} − ${k * s}| = @.`,
            ];
      },
      { n: 6 },
    ),
    num(
      'E',
      { a: [50, 100, 150, 200], b: [250, 300, 400, 500] },
      ({ a, b }) => [
        `x(t) = sin(${2 * a}πt) + 3 cos(${2 * b}πt). The Nyquist rate is`,
        2 * b,
        'Hz',
        [b, 2 * (a + b), 2 * a, 4 * b],
        `ω = 2πf, so the frequencies are ${a} Hz and ${b} Hz.\nThe highest is ${b} Hz.\n2 × ${b} = @.`,
      ],
      { n: 4 },
    ),
    num(
      'M',
      { s: [8, 16, 32, 48], N: [256, 512, 1024, 2048] },
      ({ s, N }) => [
        `A signal is sampled at ${s} kHz and an ${N}-point DFT is taken. The distance between two frequency values is`
          .replace('an 256', 'a 256')
          .replace('an 512', 'a 512')
          .replace('an 1024', 'a 1024')
          .replace('an 2048', 'a 2048'),
        (s * 1000) / N,
        'Hz',
        [N / s, (s * 500) / N, (s * 1000) / Math.log2(N)],
        `Distance = f<sub>s</sub>/N.\n${s * 1000}/${N} = @.`,
      ],
      { n: 4, d: 3 },
    ),
    num(
      'E',
      { k: [3, 4, 5, 6, 7, 8, 9] },
      ({ k }) => {
        const N = 2 ** k;
        return [
          `The direct ${N}-point DFT needs N² complex multiplications. A radix-2 FFT is faster by the factor`,
          (N * N) / ((N / 2) * k),
          '',
          [N / k, k, N / 2],
          `Direct: ${N}² = ${N * N}.\nFFT: (N/2) log₂N = ${N / 2} × ${k} = ${(N / 2) * k}.\n${N * N}/${(N / 2) * k} = @.`,
        ];
      },
      { n: 3 },
    ),
    num(
      'M',
      {
        x: [
          [1, 2, 0, 1],
          [2, 1, 0, 1],
          [1, 0, 3, 0],
          [4, 1, 2, 1],
          [2, 3, 1, 1],
          [0, 1, 2, 3],
        ],
      },
      ({ x }) => {
        const [a, b, c, d] = x;
        return [
          `The 4-point DFT value X[2] of {${x.join(', ')}} is`,
          a - b + c - d,
          '',
          [a + b + c + d, a - c, a + b - c - d, -(a - b + c - d) - 1],
          `For k = 2 the factors are 1, −1, 1, −1.\nX[2] = ${a} − ${b} + ${c} − ${d} = @.`,
        ];
      },
      { n: 4 },
    ),
  ],
  transient: [
    num(
      'M',
      { v: [5, 10, 12, 20], r: [1, 2, 5, 10], c: [1, 2, 10], k: [0.5, 1, 2, 3] },
      ({ v, r, c, k }) => [
        `An uncharged ${c} µF capacitor is charged through ${r} kΩ from ${v} V. Its voltage after ${f(r * c * k)} ms is`,
        v * (1 - Math.exp(-k)),
        'V',
        [v * Math.exp(-k), (v * k) / 5, (v * (1 - Math.exp(-k))) / 2],
        `τ = RC = ${r} × ${c} = ${r * c} ms, so t/τ = ${k}.\nv = ${v}(1 − e<sup>−${k}</sup>) = ${v}(1 − ${g(Math.exp(-k))}) = @.`,
      ],
      { n: 6 },
    ),
    num('E', { l: [0.1, 0.5, 1, 2, 5], r: [5, 10, 20, 50, 100] }, ({ l, r }) => [
      `A ${l} H coil is in series with ${r} Ω. The time constant is`,
      (l / r) * 1000,
      'ms',
      [r / l, l * r, (l / r) * 5000],
      `τ = L/R = ${l}/${r} s = @.`,
    ]),
    num('M', { v: [12, 24], a: [2, 4, 6], b: [3, 4, 12], c: [1, 2, 5] }, ({ v, a, b, c }) => [
      `${v} V feeds a node through ${a} kΩ. From the node, ${b} kΩ and ${c} µF go to ground. The time constant is`,
      ((a * b) / (a + b)) * c,
      'ms',
      [a * c, (a + b) * c, b * c],
      `Switch the source off (short).\nThe capacitor sees ${a} kΩ and ${b} kΩ in parallel: ${g((a * b) / (a + b))} kΩ.\nτ = ${g((a * b) / (a + b))} × ${c} = @.`,
    ]),
    num(
      'H',
      { l: [1, 4, 10], c: [1, 4, 25, 100] },
      ({ l, c }) => [
        `A series RLC circuit has L = ${l} mH and C = ${c} nF. The resistance for critical damping is`,
        2 * sq((l * 1e-3) / (c * 1e-9)),
        'Ω',
        [sq((l * 1e-3) / (c * 1e-9)), sq((l * 1e-3) / (c * 1e-9)) / 2, 4 * sq((l * 1e-3) / (c * 1e-9))],
        `R = 2√(L/C).\nL/C = ${f((l * 1e-3) / (c * 1e-9), 0)}; its root is ${f(sq((l * 1e-3) / (c * 1e-9)), 1)}.\nTimes 2: @.`,
      ],
      { d: 0 },
    ),
  ],
  'resonance-filters': [
    num(
      'M',
      { l: [1, 2.5, 10, 100], c: [1, 10, 100] },
      ({ l, c }) => {
        const F = 1 / (2 * PI * sq(l * 1e-3 * c * 1e-9)) / 1000;
        return [
          `L = ${l} mH and C = ${c} nF resonate at`,
          F,
          'kHz',
          [F * 2 * PI, F / 2, (F * F) / 10],
          `f = 1/(2π√(LC)).\n√(LC) = ${f(sq(l * 1e-3 * c * 1e-9))} s.\nf = @. If you forget 2π you get the value in rad/s.`,
        ];
      },
      { d: 1 },
    ),
    num('E', { f0: [100, 455, 500, 1000, 10700], q: [20, 50, 100] }, ({ f0, q }) => [
      `A tuned circuit resonates at ${f0} kHz with Q = ${q}. Its bandwidth is`,
      f0 / q,
      'kHz',
      [(f0 * q) / 1000, (q / f0) * 100, f0 / q / 2],
      `BW = f₀/Q = ${f0}/${q} = @.`,
    ]),
    num(
      'E',
      { r: [1, 1.6, 10, 100], c: [1, 10, 100] },
      ({ r, c }) => {
        const F = 1 / (2 * PI * r * 1e3 * c * 1e-9);
        return [
          `An RC filter has R = ${r} kΩ and C = ${c} nF. Its cut-off frequency is about`,
          F / 1000,
          'kHz',
          [(F * 2 * PI) / 1000, F / 2000, (F * 10) / 1000],
          `f = 1/(2πRC).\nRC = ${f(r * c)} µs.\nf = 1/(2π × ${f(r * c)} µs) = @.`,
        ];
      },
      { d: 3 },
    ),
    num('M', { v: [1, 2, 5, 10], r: [5, 10, 20], x: [200, 400, 500, 1000] }, ({ v, r, x }) => [
      `A series circuit at resonance has R = ${r} Ω and X<sub>L</sub> = X<sub>C</sub> = ${x} Ω. With a ${v} V supply, the capacitor voltage is`,
      (v * x) / r,
      'V',
      [v, (v * r) / x, (v * (x + r)) / r + 1],
      `Current = V/R = ${v}/${r} = ${g(v / r)} A.\nV<sub>C</sub> = I × X<sub>C</sub> = ${g(v / r)} × ${x} = @.\nThis is Q = ${x / r} times the supply.`,
    ]),
  ],
  'two-port': [
    num('E', { a: [1, 2, 3, 5], b: [2, 4, 6], c: [3, 4, 5, 10] }, ({ a, b, c }) => [
      `A T network has arms of ${a} Ω (input side) and ${b} Ω (output side) and a stem of ${c} Ω. Z₁₁ is`,
      a + c,
      'Ω',
      [b + c, c, a + b],
      `Leave the output open, so no current flows in the ${b} Ω arm.\nThe input sees ${a} + ${c} = @.`,
    ]),
    num(
      'M',
      { a: [4, 5, 6, 8], d: [4, 5, 6], m: [2, 3] },
      ({ a, d, m }) => [
        `A network has Z₁₁ = ${a} Ω, Z₂₂ = ${d} Ω and Z₁₂ = Z₂₁ = ${m} Ω. Y₁₁ is`,
        d / (a * d - m * m),
        'S',
        [
          a / (a * d - m * m) === d / (a * d - m * m) ? 1 / a : a / (a * d - m * m),
          1 / a,
          m / (a * d - m * m),
        ],
        `Y is the inverse of Z.\nΔZ = ${a} × ${d} − ${m}² = ${a * d - m * m}.\nY₁₁ = Z₂₂/ΔZ = ${d}/${a * d - m * m} = @.`,
      ],
      { d: 3 },
    ),
    num('M', { a: [2, 3, 4], s: [2, 4, 5, 10] }, ({ a, s }) => [
      `A series resistor of ${a} Ω is followed by a shunt resistor of ${s} Ω. The parameter A of the ABCD matrix is`,
      1 + a / s,
      '',
      [a / s, 1 + s / a, 1],
      `A = V₁/V₂ with the output open.\nThe two resistors make a divider: V₂ = V₁ × ${s}/(${a} + ${s}).\nA = (${a} + ${s})/${s} = @.`,
    ]),
    num('M', { a: [100, 225, 400, 900], b: [25, 36, 100] }, ({ a, b }) => [
      `A symmetrical network has Z<sub>oc</sub> = ${a} Ω and Z<sub>sc</sub> = ${b} Ω. Its characteristic impedance is`,
      sq(a * b),
      'Ω',
      [(a + b) / 2, a - b, a / b],
      `Z₀ = √(Z<sub>oc</sub>Z<sub>sc</sub>) = √(${a} × ${b}) = @.`,
    ]),
  ],
  bode: [
    num(
      'M',
      { k: [10, 20, 50, 100], w: [10, 100], m: [10, 100] },
      ({ k, w, m }) => [
        `H(s) = ${k}/(1 + s/${w}). By the straight-line method, the gain at ω = ${w * m} rad/s is about`,
        20 * Math.log10(k) - 20 * Math.log10(m),
        'dB',
        [
          20 * Math.log10(k),
          20 * Math.log10(k) - 40 * Math.log10(m),
          20 * Math.log10(k) + 20 * Math.log10(m),
        ],
        `At low frequency: 20 log ${k} = ${f(20 * Math.log10(k), 1)} dB.\nFrom ${w} to ${w * m} is ${Math.log10(m)} decade(s): −${20 * Math.log10(m)} dB.\nResult: @.`,
      ],
      { d: 1, n: 6 },
    ),
    num('E', { p: [2, 3, 4, 5], z: [0, 1, 2] }, ({ p, z }) =>
      p <= z
        ? null
        : [
            `A system has ${p} poles and ${z} zeros. The final slope of its Bode magnitude plot is`,
            -20 * (p - z),
            'dB/decade',
            [-20 * p, 20 * (p - z), -20 * (p + z) - (z ? 0 : 20)],
            `Final slope = −20 × (poles − zeros) = −20 × ${p - z} = @.`,
          ],
    ),
    num('E', { a: [-120, -130, -135, -140, -150, -165] }, ({ a }) => [
      `At the gain crossover frequency, the phase of GH is −${-a}°. The phase margin is`,
      180 + a,
      '°',
      [-a, 90 + a / 2 + 90, -(180 + a)],
      `PM = 180° + phase = 180 − ${-a} = @. It is positive, so the system is stable.`,
    ]),
    num(
      'M',
      { k: [0.1, 0.2, 0.25, 0.5] },
      ({ k }) => [
        `At the phase crossover frequency |GH| = ${k}. The gain margin is`,
        -20 * Math.log10(k),
        'dB',
        [-10 * Math.log10(k), 20 * Math.log10(k), 1 / k],
        `GM = −20 log₁₀|GH| = −20 log₁₀(${k}) = @.`,
      ],
      { d: 1, n: 4 },
    ),
  ],
  'state-variables': [
    num(
      'M',
      { a: [1, 2, 3], b: [4, 5, 6, 7] },
      ({ a, b }) => {
        return [
          `A state model has A = [0 1; −${a * b} −${a + b}] (rows divided by ;). Its poles are at`,
          `−${a} and −${b}`,
          '',
          [`${a} and ${b}`, `−${a * b} and −${a + b}`, `−${a} and ${b}`],
          `det(sI − A) = s² + ${a + b}s + ${a * b}.\n= (s + ${a})(s + ${b}).\nPoles: @. Check: sum −${a + b}, product ${a * b}.`,
        ];
      },
      { n: 7 },
    ),
    num(
      'M',
      { a: [-1, -2, -3], b: [0, 1, 2], c: [0, 1, 3], d: [-2, -4, -5] },
      ({ a, b, c, d }) => {
        const m = (x: number) => String(x).replace('-', '−'),
          D = a * d - b * c,
          T = a + d;
        return [
          `A = [${m(a)} ${m(b)}; ${m(c)} ${m(d)}] (rows divided by ;). The characteristic polynomial is`,
          `s² + ${m(-T)}s ${D < 0 ? '−' : '+'} ${Math.abs(D)}`,
          '',
          [
            `s² − ${m(-T)}s ${D < 0 ? '−' : '+'} ${Math.abs(D)}`,
            `s² + ${Math.abs(D) + 1}s + ${m(-T)}`,
            `s² + ${m(-T)}s + ${Math.abs(D) + 2}`,
          ],
          `For a 2 × 2 matrix: s² − (trace)s + (determinant).\nTrace = ${m(a)} + (${m(d)}) = ${m(T)}.\nDeterminant = (${m(a)})(${m(d)}) − (${m(b)})(${m(c)}) = ${m(D)}.\nSo @.`,
        ];
      },
      { n: 6 },
    ),
    num('E', { c: [1, 2, 3], l: [0, 1, 2], r: [1, 2, 4] }, ({ c, l, r }) => [
      `A circuit has ${c} independent capacitor${c > 1 ? 's' : ''}, ${l} independent inductor${l === 1 ? '' : 's'} and ${r} resistor${r > 1 ? 's' : ''}. The number of state variables is`,
      c + l,
      '',
      [c + l + r, r, c * l + r + 1],
      `Count only the parts that store energy.\n${c} + ${l} = @. Resistors do not count.`,
    ]),
  ],
};
