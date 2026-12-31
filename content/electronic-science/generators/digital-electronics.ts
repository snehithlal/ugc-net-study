import { num, f, type ProblemSet } from './kit.ts';
const bin = (n: number, w: number) => n.toString(2).padStart(w, '0'),
  hx = (n: number) => n.toString(16).toUpperCase();
export const problems: ProblemSet = {
  'logic-families': [
    num(
      'E',
      { oh: [2.4, 2.7, 4.4, 4.9], ih: [2, 3.15, 3.5] },
      ({ oh, ih }) =>
        oh <= ih
          ? null
          : [
              `A logic family has V<sub>OH</sub> = ${oh} V and V<sub>IH</sub> = ${ih} V. Its high-level noise margin is`,
              oh - ih,
              'V',
              [oh + ih, ih, (oh - ih) / 2],
              `NM<sub>H</sub> = V<sub>OH</sub> − V<sub>IH</sub> = ${oh} − ${ih} = @.`,
            ],
      { n: 5 },
    ),
    num(
      'M',
      { a: [8, 16, 20], b: [0.36, 0.4, 1.6, 2], c: [400, 1000], d: [20, 40, 50] },
      ({ a, b, c, d }) => {
        const L = Math.floor(a / b + 1e-9),
          H = Math.floor(c / d + 1e-9);
        return L === H
          ? null
          : [
              `A gate has I<sub>OL</sub> = ${a} mA, I<sub>IL</sub> = ${b} mA, I<sub>OH</sub> = ${c} µA and I<sub>IH</sub> = ${d} µA. Its fan-out is`,
              Math.min(L, H),
              '',
              [Math.max(L, H), L + H, Math.min(L, H) - 2],
              `Low state: ${a}/${b} = ${f(a / b)}, so ${L} gates.\nHigh state: ${c}/${d} = ${H} gates.\nTake the smaller one: @.`,
            ];
      },
      { n: 6 },
    ),
    num('M', { t: [1, 2, 3, 10, 30], p: [1, 2, 10, 20, 25] }, ({ t, p }) => [
      `A gate has a delay of ${t} ns and uses ${p} mW. Its speed-power product is`,
      t * p,
      'pJ',
      [t / p, p / t, t * p * 10],
      `Delay × power = ${t} ns × ${p} mW = @.\n(ns × mW = pJ.)`,
    ]),
    num(
      'M',
      { k: [0.5, 0.8, 0.7], q: [1, 2, 1.5] },
      ({ k, q }) => [
        `The supply voltage of a CMOS chip is changed to ${k} times and its clock to ${q} times. Its dynamic power becomes`,
        k * k * q,
        'times',
        [k * q, k * k, k * k * q * q],
        `P = CV²f.\n${k}² × ${q} = @.`,
      ],
      { d: 3 },
    ),
  ],
  'boolean-kmap': [
    num('E', { n: [27, 45, 58, 77, 100, 156, 201, 250] }, ({ n }) => [
      `Decimal ${n} in binary is`,
      bin(n, 1),
      '',
      [bin(n + 1, 1), bin(n - 2, 1), bin(n ^ 5, 1)],
      `Divide by 2 again and again and read the remainders upwards.\nQuick way: hex is ${hx(n)}, and each hex digit is 4 bits.\nAnswer: @.`,
    ]),
    num('E', { n: [0x2f, 0x3a, 0x4c, 0x7b, 0xa5, 0xc8, 0xff, 0x1d] }, ({ n }) => [
      `Hexadecimal ${hx(n)} in decimal is`,
      n,
      '',
      [n + 16, n - 6, parseInt(n.toString(8), 10)],
      `First digit × 16 + second digit.\n${n >> 4} × 16 + ${n & 15} = @.`,
    ]),
    num('M', { n: [5, 12, 20, 35, 60, 77, 100] }, ({ n }) => {
      const b = bin(256 - n, 8),
        s = (x: string) => x.replace(/(.{4})/, '$1 ');
      return [
        `−${n} in 8-bit 2's complement is`,
        s(b),
        '',
        [s(bin(255 - n, 8)), s(bin(n, 8)), s(bin(128 + n, 8))],
        `${n} = ${s(bin(n, 8))}.\nTurn all bits over: ${s(bin(255 - n, 8))}.\nAdd 1: @.`,
      ];
    }),
    num('M', { n: [5, 9, 11, 13, 22, 27, 51] }, ({ n }) => {
      const w = n > 15 ? (n > 31 ? 6 : 5) : 4,
        G = n ^ (n >> 1);
      return [
        `The Gray code of binary ${bin(n, w)} is`,
        bin(G, w),
        '',
        [bin(n ^ ((n << 1) & (2 ** w - 1)), w), bin(2 ** w - 1 - n, w), bin(G ^ 1, w)],
        `Copy the first bit: ${bin(n, w)[0]}.\nThen XOR each pair of neighbours.\nResult: @.`,
      ];
    }),
  ],
  combinational: [
    num(
      'E',
      { n: [4, 8, 16, 32, 64, 128] },
      ({ n }) => [
        `A multiplexer with ${n} inputs needs how many select lines?`,
        Math.log2(n),
        '',
        [n, n / 2, Math.log2(n) + 1],
        `Find n with 2<sup>n</sup> = ${n}.\nAnswer: @.`,
      ],
      { n: 4 },
    ),
    num(
      'M',
      { a: [5, 6, 7, 8, 9], b: [5, 6, 7, 8, 9] },
      ({ a, b }) => {
        const s = a + b,
          u = s - 10;
        return s < 10
          ? null
          : [
              `${a} and ${b} are added in BCD. The corrected result (carry and digit) is`,
              `1 ${bin(u, 4)}`,
              '',
              [`0 ${bin(s & 15, 4)}`, `1 ${bin((u + 6) & 15, 4)}`, `1 ${bin((u + 1) % 10, 4)}`],
              `Binary sum: ${bin(s, 5)} = ${s}. It is above 9, so it is not a BCD digit.\nAdd 0110: ${s} + 6 = ${s + 6} = ${bin(s + 6, 5)}.\nRead it as @, that is ${s}.`,
            ];
      },
      { n: 6 },
    ),
    num('M', { t: [5, 8, 10, 12], n: [4, 8, 16, 32] }, ({ t, n }) => [
      `A ripple carry adder of ${n} bits has a carry delay of ${t} ns in each stage. The last carry is ready after about`,
      n * t,
      'ns',
      [t, (n * t) / 2, n + t],
      `The carry must pass every stage.\n${n} × ${t} = @.`,
    ]),
    num(
      'E',
      { n: [3, 4, 5, 6] },
      ({ n }) => [
        `A full decoder with ${n} inputs has how many outputs?`,
        2 ** n,
        '',
        [2 * n, n, n * n],
        `Each input combination has its own output.\n2<sup>${n}</sup> = @.`,
      ],
      { n: 3 },
    ),
  ],
  'shift-registers': [
    num(
      'E',
      { n: [4, 8, 16, 32], c: [1, 2, 4, 5, 10] },
      ({ n, c }) => [
        `A ${n}-bit SISO register works with a ${c} MHz clock. The delay of the data is`,
        n / c,
        'µs',
        [n * c, c / n, n / c / 2],
        `One clock period = 1/${c} MHz = ${f(1 / c, 3)} µs.\n${n} stages: ${n} × ${f(1 / c, 3)} = @.`,
      ],
      { n: 6 },
    ),
    num(
      'E',
      {
        m: [6, 8, 10, 12, 16, 20],
        t: [
          ['ring', 1],
          ['Johnson', 2],
        ],
      },
      ({ m, t }) => [
        `How many flip-flops does a mod-${m} ${t[0]} counter need?`,
        m / t[1],
        '',
        [
          m * t[1] === m / t[1] ? Math.ceil(Math.log2(m)) : (m * (3 - t[1])) / (t[1] === 2 ? 1 : 2),
          Math.ceil(Math.log2(m)),
          m + 1,
        ],
        `A ${t[0]} counter with n flip-flops has ${t[1] === 1 ? 'n' : '2n'} states.\n${t[1] === 1 ? `n = ${m}` : `2n = ${m}`}, so n = @.`,
      ],
      { n: 6 },
    ),
    num(
      'M',
      { x: [0b1011, 0b1101, 0b0110, 0b1001, 0b0111], s: [1, 2, 3] },
      ({ x, s }) => [
        `A 4-bit register holds ${bin(x, 4)}. It is shifted right ${s} time${s > 1 ? 's' : ''} with 0 entering. It now holds`,
        bin(x >> s, 4),
        '',
        [bin((x << s) & 15, 4), bin(((x >> s) | (x << (4 - s))) & 15, 4), bin((x >> s) ^ 1, 4)],
        `Each shift moves all bits one place right and puts 0 on the left.\nAfter ${s}: @.`,
      ],
      { n: 6 },
    ),
    num('M', { x: [3, 5, 6, 9, 12, 20], s: [1, 2, 3] }, ({ x, s }) => [
      `A register holds decimal ${x}. After ${s} left shift${s > 1 ? 's' : ''} (no 1 is lost), it holds`,
      x * 2 ** s,
      '',
      [x * 2 * s === x * 2 ** s ? x + 2 * s : x * 2 * s, x / 2, x + 2 ** s],
      `Each left shift multiplies by 2.\n${x} × 2<sup>${s}</sup> = @.`,
    ]),
  ],
  memories: [
    num(
      'E',
      { k: [1, 2, 4, 8, 16, 32, 64, 128], m: [4, 8, 16] },
      ({ k, m }) => [
        `A ${k}K × ${m} memory has how many address lines?`,
        10 + Math.log2(k),
        '',
        [m, 10 + Math.log2(k) + 1, k],
        `${k}K = 2<sup>${Math.log2(k)}</sup> × 2<sup>10</sup> = 2<sup>${10 + Math.log2(k)}</sup>.\nSo @ address lines. The number of data lines is ${m}.`,
      ],
      { n: 6 },
    ),
    num(
      'M',
      { a: [4, 16, 32, 64], b: [8, 16, 32], c: [1, 4, 8, 16], d: [4, 8] },
      ({ a, b, c, d }) => {
        const n = (a * b) / (c * d);
        return n < 4 || n > 64 || a < c || b < d
          ? null
          : [
              `How many ${c}K × ${d} chips are needed for a ${a}K × ${b} memory?`,
              n,
              '',
              [n / 2, n * 2, a / c === n ? n + 4 : a / c],
              `Wanted bits ÷ bits in one chip.\n(${a} × ${b})/(${c} × ${d}) = @.\nThat is ${a / c} rows of ${b / d}.`,
            ];
      },
      { n: 6 },
    ),
    num('M', { h: [0.8, 0.9, 0.95], c: [5, 10, 20], m: [100, 200] }, ({ h, c, m }) => [
      `A cache takes ${c} ns and main memory ${m} ns. If the hit ratio is ${h} and a miss goes directly to memory, the average time is`,
      h * c + (1 - h) * m,
      'ns',
      [(c + m) / 2, h * m + (1 - h) * c, h * c],
      `t = h t<sub>c</sub> + (1 − h)t<sub>m</sub>.\n${h} × ${c} = ${f(h * c)}; ${f(1 - h)} × ${m} = ${f((1 - h) * m)}.\nTotal: @.`,
    ]),
    num(
      'H',
      { n: [2, 3, 4, 5] },
      ({ n }) => {
        const mx = (2 ** n - 1) ** 2,
          b = Math.ceil(Math.log2(mx + 1));
        return [
          `A ROM must give the square of a ${n}-bit number. The smallest ROM is`,
          `${2 ** n} × ${b}`,
          '',
          [`${2 ** n} × ${n}`, `${n} × ${b}`, `${2 ** (n + 1)} × ${b + 1}`],
          `Words: 2<sup>${n}</sup> = ${2 ** n}.\nLargest square: ${2 ** n - 1}² = ${mx}, which needs ${b} bits.\nSo @.`,
        ];
      },
      { n: 4 },
    ),
  ],
  'adc-dac': [
    num(
      'E',
      { n: [3, 4, 6, 8, 10] },
      ({ n }) => [
        `A ${n}-bit flash ADC needs how many comparators?`,
        2 ** n - 1,
        '',
        [2 ** n, n, 2 * n],
        `2<sup>${n}</sup> − 1 = @.`,
      ],
      { n: 4 },
    ),
    num('E', { n: [8, 10, 12], v: [2.56, 5.12, 10.24] }, ({ n, v }) => [
      `A ${n}-bit ADC has a reference of ${v} V. One step (V<sub>ref</sub>/2<sup>n</sup>) is`,
      (v / 2 ** n) * 1000,
      'mV',
      [(v / n) * 1000, (v / 2 ** n) * 2000, ((v / 2 ** (n - 2)) * 1000) / 8],
      `${v}/2<sup>${n}</sup> = ${v}/${2 ** n} = @.`,
    ]),
    num('E', { b: [5, 9, 10, 11, 13, 14], s: [0.1, 0.2, 0.5, 0.625, 1] }, ({ b, s }) => [
      `A 4-bit DAC has a step of ${s} V. Its output for ${bin(b, 4)} is`,
      b * s,
      'V',
      [(b + 1) * s, (15 - b) * s, (b * s) / 2],
      `${bin(b, 4)} = ${b}.\n${b} × ${s} = @.`,
    ]),
    num('M', { a: [7, 9, 12, 14], s: [8, 10, 15, 16] }, ({ a, s }) => {
      const al = Math.abs(a - s * Math.round(a / s));
      return a <= s / 2 || al === 0 || al === a
        ? null
        : [
            `A ${a} kHz tone is sampled at ${s} kHz without a filter. It appears as a tone of`,
            al,
            'kHz',
            [a, s, a + s],
            `Half the sampling rate is ${s / 2} kHz, and ${a} kHz is above it: aliasing.\n|${a} − ${s}${Math.round(a / s) > 1 ? ' × ' + Math.round(a / s) : ''}| = @.`,
          ];
    }),
    num(
      'M',
      { t: [10, 20, 50, 100], r: [1, 2, 5], x: [5, 12, 30, 45] },
      ({ t, r, x }) =>
        x >= t
          ? null
          : [
              `A dual slope ADC charges for ${t} ms and discharges in ${x} ms with a reference of ${r} V. The input is`,
              (r * x) / t,
              'V',
              [(r * t) / x, r, x / t / r + 0.01],
              `V<sub>in</sub> = V<sub>ref</sub> t₂/t₁ = ${r} × ${x}/${t} = @.`,
            ],
      { d: 3 },
    ),
  ],
  'state-machines': [
    num(
      'E',
      { s: [3, 5, 6, 9, 10, 14, 17, 20, 33] },
      ({ s }) => [
        `A state machine has ${s} states. With binary codes, the smallest number of flip-flops is`,
        Math.ceil(Math.log2(s)),
        '',
        [Math.ceil(Math.log2(s)) - 1, Math.ceil(Math.log2(s)) + 1, s],
        `Find the smallest n with 2<sup>n</sup> ≥ ${s}.\nAnswer: @.`,
      ],
      { n: 6 },
    ),
    num(
      'M',
      { a: [2, 3, 5], b: [5, 7, 10, 12, 15], c: [2, 3] },
      ({ a, b, c }) => [
        `A synchronous circuit has a clock to output delay of ${a} ns, logic delay of ${b} ns and setup time of ${c} ns. The highest clock frequency is`,
        1000 / (a + b + c),
        'MHz',
        [1000 / b, 1000 / (a + b), 1000 / (2 * (a + b + c))],
        `T ≥ ${a} + ${b} + ${c} = ${a + b + c} ns.\nf = 1/T = @.`,
      ],
      { d: 1, n: 6 },
    ),
    num(
      'E',
      {
        n: [3, 4, 5, 6],
        t: [
          ['Mealy', 0],
          ['Moore', 1],
        ],
      },
      ({ n, t }) => [
        `To detect a given sequence of ${n} bits, a ${t[0]} machine normally needs how many states?`,
        n + t[1],
        '',
        [n + 1 - t[1], 2 ** n, n - 1],
        `It must remember 0 to ${n - 1} correct bits: ${n} states.\n${t[1] ? 'A Moore machine needs one more state in which the output is 1.' : 'A Mealy machine gives the output on the last arrow, so no more are needed.'}\nAnswer: @.`,
      ],
      { n: 6 },
    ),
  ],
};
