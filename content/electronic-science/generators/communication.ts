import { f, num, type ProblemSet } from './kit.ts';
const sq = Math.sqrt,
  PI = Math.PI,
  lg = Math.log2,
  l10 = Math.log10,
  g = (x: number) => f(x, 3);
export const problems: ProblemSet = {
  receivers: [
    num(
      'E',
      { s: [555, 600, 700, 800, 1000, 1200, 1500] },
      ({ s }) => [
        `An AM receiver with an IF of 455 kHz is tuned to ${s} kHz. The local oscillator is above the signal. The image frequency is`,
        s + 910,
        'kHz',
        [s + 455, Math.abs(s - 455), s + 1365],
        `f<sub>image</sub> = f<sub>s</sub> + 2f<sub>IF</sub>.\n${s} + 910 = @.`,
      ],
      { d: 0 },
    ),
    num(
      'E',
      { s: [90, 91.5, 93.5, 98.3, 100, 101, 104] },
      ({ s }) => [
        `An FM receiver with an IF of 10.7 MHz is tuned to ${s} MHz. Its local oscillator (above the signal) runs at`,
        s + 10.7,
        'MHz',
        [s - 10.7, s + 21.4, s + 0.455],
        `f<sub>LO</sub> = f<sub>s</sub> + f<sub>IF</sub> = ${s} + 10.7 = @.`,
      ],
      { d: 1, n: 5 },
    ),
    num(
      'M',
      { Q: [50, 80, 100], s: [600, 1000, 1500] },
      ({ Q, s }) => {
        const r = (s + 910) / s - s / (s + 910),
          a = sq(1 + Q * Q * r * r);
        return [
          `One tuned circuit with Q = ${Q} is in front of the mixer. The IF is 455 kHz and the station is at ${s} kHz. The image rejection ratio is about`,
          a,
          '',
          [a / 2, a * 2, Q],
          `f<sub>image</sub> = ${s + 910} kHz.\nρ = ${s + 910}/${s} − ${s}/${s + 910} = ${g(r)}.\nα = √(1 + Q²ρ²) = @.`,
        ];
      },
      { d: 1 },
    ),
    num(
      'M',
      { a: [540, 600, 700, 800], i: [455, 470] },
      ({ a, i }) => [
        `A receiver tuned to ${a} kHz has an image at ${a + 2 * i} kHz. Its IF is`,
        i,
        'kHz',
        [2 * i, a, a + i],
        `Image − signal = 2 × IF.\n(${a + 2 * i} − ${a})/2 = @.`,
      ],
      { d: 0, n: 4 },
    ),
  ],
  noise: [
    num(
      'M',
      { r: [1, 10, 50, 100], b: [10, 100, 1000] },
      ({ r, b }) => {
        const v = sq(4 * 1.38e-23 * 300 * r * 1e3 * b * 1e3) * 1e6;
        return [
          `The rms thermal noise voltage of a ${r} kΩ resistor at 300 K in a bandwidth of ${b} kHz is about`,
          v,
          'µV',
          [v / 2, v * 10, v * v],
          `V = √(4kTRB).\n4 × 1.38 × 10<sup>−23</sup> × 300 = 1.656 × 10<sup>−20</sup>.\nTimes R and B, then the root: @.`,
        ];
      },
      { n: 6 },
    ),
    num(
      'E',
      { n: [1, 2, 3, 4, 5, 6, 7, 10] },
      ({ n }) => [
        `An amplifier has a noise figure of ${n} dB. Its equivalent noise temperature (T₀ = 290 K) is about`,
        (10 ** (n / 10) - 1) * 290,
        'K',
        [10 ** (n / 10) * 290, 290 * n, (n - 1) * 290 + 29],
        `F = 10<sup>${n}/10</sup> = ${g(10 ** (n / 10))}.\nT<sub>e</sub> = (F − 1) × 290 = @.`,
      ],
      { d: 0 },
    ),
    num(
      'M',
      { a: [1.5, 2, 3], k: [10, 20, 100], b: [4, 6, 11, 21] },
      ({ a, k, b }) => [
        `Two amplifiers are in cascade. The first has a noise factor of ${a} and a power gain of ${k}; the second has a noise factor of ${b}. The total noise factor is`,
        a + (b - 1) / k,
        '',
        [a + b, a + b / k, b + (a - 1) / k],
        `F = F₁ + (F₂ − 1)/G₁ = ${a} + ${b - 1}/${k} = @. (Ratios, not dB.)`,
      ],
      { d: 3 },
    ),
    num(
      'E',
      { a: [3, 6, 5, 8, 9], k: [1, 2] },
      ({ a, k }) => {
        const b = { 3: 4, 6: 8, 5: 12, 8: 15, 9: 12 }[a];
        return [
          `Two independent noise sources give ${a * k} µV and ${b * k} µV rms. Together they give`,
          sq(a * a + b * b) * k,
          'µV',
          [(a + b) * k, (b - a) * k, sq(a + b) * k],
          `Add the powers: √(${a * k}² + ${b * k}²) = @.`,
        ];
      },
      { d: 1, n: 3 },
    ),
  ],
  'information-theory': [
    num(
      'E',
      { m: [4, 8, 16, 32, 64, 128, 256] },
      ({ m }) => [
        `A source has ${m} equally likely symbols. Its entropy is`,
        lg(m),
        'bits/symbol',
        [m, m / 2, lg(m) + 1],
        `H = log₂M = log₂${m} = @.`,
      ],
      { n: 4 },
    ),
    num(
      'M',
      { b: [3, 4, 10, 20, 100], d: [10, 20, 30, 40] },
      ({ b, d }) => [
        `A channel has a bandwidth of ${b} kHz and an S/N of ${d} dB. Its capacity is about`,
        b * lg(1 + 10 ** (d / 10)),
        'kbit/s',
        [b * lg(1 + d), b * l10(1 + 10 ** (d / 10)), 2 * b * lg(1 + 10 ** (d / 10))],
        `S/N = 10<sup>${d / 10}</sup> = ${10 ** (d / 10)} (a ratio).\nlog₂(${1 + 10 ** (d / 10)}) = ${g(lg(1 + 10 ** (d / 10)))}.\nC = ${b} × that = @.`,
      ],
      { d: 1 },
    ),
    num('M', { b: [1, 2, 5, 10], s: [3, 7, 15, 31, 63, 127, 255] }, ({ b, s }) => [
      `A channel of ${b} MHz has S/N = ${s} (as a ratio). The capacity is`,
      b * lg(1 + s),
      'Mbit/s',
      [b * s, 2 * b * lg(1 + s), b * (lg(1 + s) - 1) + b / 2],
      `1 + S/N = ${1 + s} = 2<sup>${lg(1 + s)}</sup>.\nC = ${b} × ${lg(1 + s)} = @.`,
    ]),
    num(
      'E',
      { p: [2, 4, 8, 16, 32, 64] },
      ({ p }) => [
        `An event has a probability of 1/${p}. Its information is`,
        lg(p),
        'bits',
        [p, 1 / p, lg(p) + 1],
        `I = log₂(1/p) = log₂${p} = @.`,
      ],
      { n: 3 },
    ),
    num(
      'H',
      {
        p: [
          '1/2, 1/4, 1/4',
          '1/2, 1/4, 1/8, 1/8',
          '1/4, 1/4, 1/4, 1/4',
          '1/2, 1/8, 1/8, 1/8, 1/8',
          '1/2, 1/2',
          '1/4, 1/4, 1/8, 1/8, 1/8, 1/8',
        ],
      },
      ({ p }) => {
        const q = p.split(', ').map((x) => +x.slice(2)),
          H = q.reduce((s, n) => s + lg(n) / n, 0);
        return [
          `The probabilities of a source are ${p}. Its entropy is`,
          H,
          'bits/symbol',
          [q.length, H + 0.5, H - 0.25],
          `H = Σ p log₂(1/p).\n${q.map((n) => `${lg(n)}/${n}`).join(' + ')} = @.`,
        ];
      },
      { d: 3 },
    ),
  ],
  'error-coding': [
    num('E', { d: [3, 4, 5, 6, 7, 8, 9] }, ({ d }) => [
      `A code has a minimum distance of ${d}. The largest number of errors that it can always correct is`,
      Math.floor((d - 1) / 2),
      '',
      [d - 1, d, Math.floor((d - 1) / 2) + 1],
      `t = (d − 1)/2, rounded down: (${d} − 1)/2 → @.`,
    ]),
    num(
      'E',
      { d: [2, 3, 4, 5, 6, 7] },
      ({ d }) => [
        `A code has a minimum distance of ${d}. It can always detect up to how many errors?`,
        d - 1,
        '',
        [d, Math.floor((d - 1) / 2), d + 1],
        `d ≥ t + 1, so t = ${d} − 1 = @.`,
      ],
      { n: 4 },
    ),
    num('M', { m: [4, 7, 8, 11, 16, 26, 32, 57, 64] }, ({ m }) => {
      let r = 1;
      while (2 ** r < m + r + 1) r++;
      return [
        `How many check bits does a single error correcting Hamming code need for ${m} message bits?`,
        r,
        '',
        [r - 1, r + 1, r + 2],
        `Need 2<sup>r</sup> ≥ ${m} + r + 1.\nr = ${r - 1}: ${2 ** (r - 1)} against ${m + r}: too small.\nr = ${r}: ${2 ** r} ≥ ${m + r + 1}. So @.`,
      ];
    }),
    {
      level: 'M',
      count: 5,
      make(pick) {
        const m = pick([9, 10, 11, 12, 13, 14, 15, 7, 5, 6]),
          gen = pick<[number, string]>([
            [11, 'x³ + x + 1'],
            [13, 'x³ + x² + 1'],
          ]);
        let r = m << 3;
        for (let i = 6; i >= 3; i--) if ((r >> i) & 1) r ^= gen[0] << (i - 3);
        const b = (x: number) => x.toString(2).padStart(3, '0'),
          w = [r ^ 1, r ^ 2, r ^ 4].map(b);
        return {
          q: `Message ${m.toString(2).padStart(4, '0')}, generator ${gen[0].toString(2)} (${gen[1]}). The CRC bits are`,
          ans: b(r),
          wrong: w,
          sol: `Add three zeros: ${m.toString(2).padStart(4, '0')}000.\nDivide by ${gen[0].toString(2)} using XOR.\nThe remainder is <b>${b(r)}</b>.`,
        };
      },
    },
  ],
  'digital-modulation': [
    num('E', { m: [3.4, 4, 5, 8, 10, 15, 20], n: [8, 10, 12] }, ({ m, n }) => [
      `A signal of ${m} kHz is sampled at the Nyquist rate and coded with ${n} bits. The bit rate is`,
      2 * m * n,
      'kbit/s',
      [m * n, 2 * m * 2 ** n, 4 * m * n],
      `f<sub>s</sub> = 2 × ${m} = ${2 * m} kHz.\nR = n f<sub>s</sub> = ${n} × ${2 * m} = @.`,
    ]),
    num(
      'E',
      { n: [6, 7, 8, 10, 12, 14, 16] },
      ({ n }) => [
        `The best SNR of a full-scale sine wave in ${n}-bit PCM is about`,
        6.02 * n + 1.76,
        'dB',
        [6.02 * n - 4.26, 3.01 * n + 1.76, 10 * n],
        `SNR = 6.02n + 1.76 = 6.02 × ${n} + 1.76 = @.`,
      ],
      { d: 1, n: 4 },
    ),
    num(
      'E',
      {
        r: [2, 6, 12, 24, 48, 96],
        m: [
          ['QPSK', 2],
          ['8-PSK', 3],
          ['16-QAM', 4],
          ['64-QAM', 6],
        ],
      },
      ({ r, m }) => [
        `A ${r} Mbit/s stream is sent with ${m[0]}. The symbol rate is`,
        r / m[1],
        'Mbaud',
        [r * m[1], r, r / 2 ** m[1]],
        `Bits per symbol = log₂${2 ** m[1]} = ${m[1]}.\n${r}/${m[1]} = @.`,
      ],
    ),
    num(
      'M',
      { v: [2, 5, 10, 16], n: [3, 4, 8, 10] },
      ({ v, n }) => [
        `A ${n}-bit PCM quantiser covers a range of ${v} V. The largest quantisation error is`,
        (v / 2 ** n / 2) * 1000,
        'mV',
        [(v / 2 ** n) * 1000, (v / n) * 100, (v / 2 ** n / 4) * 1000],
        `Step = ${v}/2<sup>${n}</sup> = ${g((v / 2 ** n) * 1000)} mV.\nLargest error = half a step = @.`,
      ],
      { d: 2 },
    ),
    num(
      'H',
      { a: [0.5, 1, 2], fm: [1, 2, 3], fs: [32, 64, 100] },
      ({ a, fm, fs }) => [
        `A sine wave of ${a} V peak and ${fm} kHz enters a delta modulator with a sampling rate of ${fs} kHz. To avoid slope overload, the step must be at least`,
        ((2 * PI * fm * a) / fs) * 1000,
        'mV',
        [((fm * a) / fs) * 1000, ((PI * fm * a) / fs) * 1000, ((4 * PI * fm * a) / fs) * 1000],
        `Δ f<sub>s</sub> ≥ 2πf<sub>m</sub>A.\nΔ ≥ 2π × ${fm} × ${a}/${fs} = @.`,
      ],
      { d: 0, n: 3 },
    ),
  ],
  multiplexing: [
    num('M', { k: [5, 10, 12, 20, 24, 30], b: [7, 8, 10], w: [4, 5] }, ({ k, b, w }) => [
      `${k} signals, each with a bandwidth of ${w} kHz, are sampled at the Nyquist rate, coded with ${b} bits and sent by TDM. The bit rate is`,
      k * b * 2 * w,
      'kbit/s',
      [k * b * w, k * 2 * w, b * 2 * w],
      `f<sub>s</sub> = ${2 * w} kHz.\n${k} × ${b} × ${2 * w} = @.`,
    ]),
    num(
      'M',
      { c: [1, 1.2288, 3.84, 10], b: [9.6, 12.2, 10, 50, 100] },
      ({ c, b }) => [
        `A CDMA system has a chip rate of ${c} Mchip/s and a data rate of ${b} kbit/s. The processing gain is about`,
        10 * l10((c * 1000) / b),
        'dB',
        [20 * l10((c * 1000) / b), (c * 1000) / b / 10, 10 * l10((c * 1000) / b) - 3],
        `Ratio = ${c * 1000}/${b} = ${f((c * 1000) / b)}.\n10 log₁₀ of it = @.`,
      ],
      { d: 1 },
    ),
    num(
      'E',
      { n: [3, 4, 5, 6, 7, 8, 10] },
      ({ n }) => [
        `A maximum-length PN sequence from a ${n}-stage shift register has a length of`,
        2 ** n - 1,
        '',
        [2 ** n, 2 * n, 2 ** (n - 1)],
        `2<sup>${n}</sup> − 1 = @.`,
      ],
      { n: 4 },
    ),
    num(
      'E',
      { k: [6, 10, 12, 20, 30], g2: [0.5, 1, 2] },
      ({ k, g2 }) => [
        `${k} signals of 4 kHz are combined by FDM with SSB. Guard bands of ${g2} kHz separate the neighbours. The total bandwidth is`,
        k * 4 + (k - 1) * g2,
        'kHz',
        [k * 4, k * (4 + g2) + g2, k * 8 + (k - 1) * g2],
        `Signals: ${k} × 4 = ${k * 4}.\nGuard bands: ${k - 1} × ${g2} = ${(k - 1) * g2} (one fewer than the signals).\nTotal @.`,
      ],
      { n: 4 },
    ),
  ],
  'data-communication': [
    num('E', { b: [1200, 2400, 4800, 9600], m: [4, 8, 16, 64] }, ({ b, m }) => [
      `A modem works at ${b} baud with ${m} different symbols. Its bit rate is`,
      b * lg(m),
      'bit/s',
      [b, b * m, b / lg(m)],
      `Bits per symbol = log₂${m} = ${lg(m)}.\n${b} × ${lg(m)} = @.`,
    ]),
    num(
      'M',
      {
        b: [1200, 2400, 4800, 9600, 19200],
        p: [
          [0, 'no parity', 1],
          [1, 'one parity bit', 1],
          [1, 'one parity bit', 2],
        ],
      },
      ({ b, p }) => {
        const t2 = 1 + 8 + p[0] + p[2];
        return [
          `An asynchronous link at ${b} bit/s uses 1 start bit, 8 data bits, ${p[1]} and ${p[2]} stop bit${p[2] > 1 ? 's' : ''}. It sends how many characters per second?`,
          Math.floor(b / t2),
          '',
          [b / 8, Math.floor(b / (t2 + 2)), b],
          `Bits per character = 1 + 8 + ${p[0]} + ${p[2]} = ${t2}.\n${b}/${t2} = @.`,
        ];
      },
    ),
    num(
      'E',
      { n: [4, 5, 6, 8, 10, 12, 20] },
      ({ n }) => [
        `A full mesh joins ${n} stations. The number of links is`,
        (n * (n - 1)) / 2,
        '',
        [n * (n - 1), n, (n * n) / 2 + 1],
        `n(n − 1)/2 = ${n} × ${n - 1}/2 = @.`,
      ],
      { n: 4 },
    ),
    num(
      'E',
      { n: [1, 3, 12, 48, 192] },
      ({ n }) => [
        `The SONET rate OC-${n} is`,
        n * 51.84,
        'Mbit/s',
        [n * 64, n * 2.048, n * 155.52],
        `OC-n = n × 51.84 = @.`,
      ],
      { n: 3 },
    ),
  ],
  'mobile-satellite': [
    num(
      'E',
      { i: [1, 2, 3], j: [0, 1, 2, 3] },
      ({ i, j }) =>
        j > i || i * i + i * j + j * j < 3
          ? null
          : [
              `In a cellular system i = ${i} and j = ${j}. The cluster size is`,
              i * i + i * j + j * j,
              '',
              [i * i + j * j + 2, (i + j) ** 2 + 1, i * j + 2],
              `N = i² + ij + j² = ${i * i} + ${i * j} + ${j * j} = @.`,
            ],
      { n: 4 },
    ),
    num('E', { r: [1, 2, 3, 5], n: [3, 4, 7, 12] }, ({ r, n }) => [
      `Cells have a radius of ${r} km and the cluster size is ${n}. The co-channel reuse distance is`,
      r * sq(3 * n),
      'km',
      [r * sq(n), 3 * n * r, r * n],
      `D = R√(3N) = ${r} × √${3 * n} = @.`,
    ]),
    num(
      'E',
      { t2: [168, 336, 420, 504, 840], n: [3, 4, 7, 12] },
      ({ t2, n }) =>
        t2 % n
          ? null
          : [
              `A system has ${t2} channels and a cluster size of ${n}. The number of channels in each cell is`,
              t2 / n,
              '',
              [t2, (t2 / n) * 2, t2 * n],
              `${t2}/${n} = @.`,
            ],
      { n: 4 },
    ),
    num(
      'M',
      { f0: [4, 6, 12, 14], d: [1000, 36000, 40000] },
      ({ f0, d }) => {
        const L = 32.45 + 20 * l10(d) + 20 * l10(f0 * 1000);
        return [
          `The free space loss at ${f0} GHz over ${d.toLocaleString('en-IN')} km is about`,
          L,
          'dB',
          [L - 32.45, L / 2, L + 20],
          `L = 32.45 + 20 log d(km) + 20 log f(MHz).\n= 32.45 + ${g(20 * l10(d))} + ${g(20 * l10(f0 * 1000))} = @.`,
        ];
      },
      { d: 1 },
    ),
  ],
  optical: [
    num(
      'E',
      { a: [1.46, 1.48, 1.5, 1.52], b: [1.44, 1.45, 1.47, 1.4] },
      ({ a, b }) =>
        a <= b
          ? null
          : [
              `A fibre has n₁ = ${a} and n₂ = ${b}. Its numerical aperture is`,
              sq(a * a - b * b),
              '',
              [a - b, a * a - b * b === 0 ? 1 : a * a - b * b, b / a],
              `NA = √(n₁² − n₂²) = √(${f(a * a, 4)} − ${f(b * b, 4)}) = @.`,
            ],
      { d: 3 },
    ),
    num(
      'M',
      { l: [10, 20, 40, 50, 100], a: [0.2, 0.25, 0.4, 0.5], p: [1, 2, 5] },
      ({ l, a, p }) =>
        l * a > 30
          ? null
          : [
              `${p} mW enters a ${l} km fibre with a loss of ${a} dB/km. The output power is`,
              p * 10 ** ((-l * a) / 10),
              'mW',
              [p * 10 ** ((-l * a) / 20), p / (l * a), (p * 10 ** ((-l * a) / 10)) / 10],
              `Loss = ${l} × ${a} = ${f(l * a)} dB.\n${p} × 10<sup>−${f((l * a) / 10)}</sup> = @.`,
            ],
      { d: 4 },
    ),
    num(
      'E',
      { e: [0.6, 0.7, 0.8, 0.9], l: [0.85, 1.3, 1.55] },
      ({ e, l }) => [
        `A photodiode has a quantum efficiency of ${e} at ${l} µm. Its responsivity is`,
        (e * l) / 1.24,
        'A/W',
        [(e * 1.24) / l, l / 1.24, e / l],
        `R = ηλ/1.24 = ${e} × ${l}/1.24 = @.`,
      ],
      { d: 3 },
    ),
    num(
      'M',
      { a: [2, 4, 5, 25, 30], l: [0.85, 1.3, 1.55], n: [0.1, 0.12, 0.2] },
      ({ a, l, n }) => [
        `A fibre has a core radius of ${a} µm and NA = ${n}. At ${l} µm its V number is`,
        (2 * PI * a * n) / l,
        '',
        [(PI * a * n) / l, (4 * PI * a * n) / l, (a * n) / l],
        `V = 2πa·NA/λ = 2π × ${a} × ${n}/${l} = @.${(2 * PI * a * n) / l < 2.405 ? ' Below 2.405: single mode.' : ' Above 2.405: several modes.'}`,
      ],
      { d: 2, n: 3 },
    ),
  ],
  iot: [
    num(
      'M',
      { s: [5, 10, 20], w: [20, 50, 100], t: [3.6, 7.2, 36], c: [1000, 2000] },
      ({ s, w, t, c }) => {
        const a = s / 1000 + (w * t) / 3600;
        return [
          `A node sleeps at ${s} µA and wakes for ${t} s every hour at ${w} mA. With a ${c} mAh battery it runs for about`,
          Math.round(c / a / 24),
          'days',
          [Math.round((c / w / 24) * 10) + 1, Math.round((c / ((w * t) / 3600) / 24) * 2), Math.round(c / a)],
          `Awake average = ${w} × ${t}/3600 = ${g((w * t) / 3600)} mA.\nTotal average = ${g(a)} mA.\n${c}/${g(a)} = ${Math.round(c / a)} h = @.`,
        ];
      },
      { n: 6 },
    ),
    num(
      'E',
      { n: [50, 100, 200, 500], b: [10, 20, 50], m: [1, 5, 10] },
      ({ n, b, m }) => [
        `${n} sensors each send ${b} bytes every ${m} minute${m > 1 ? 's' : ''}. Together they send in one hour`,
        (n * b * 60) / m / 1000,
        'kB',
        [(((n * b * 60) / m) * 8) / 1000, (n * b) / 1000, (n * b * 24) / m / 1000],
        `Messages per hour: 60/${m} = ${60 / m}.\n${n} × ${b} × ${60 / m} = ${(n * b * 60) / m} bytes = @.`,
      ],
      { n: 5 },
    ),
  ],
};
