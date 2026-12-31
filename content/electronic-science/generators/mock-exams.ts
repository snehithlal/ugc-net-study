// Number problems used only in the mock exams, so she has not seen them in a lesson.
import { f, num, hex, type ProblemSet } from './kit.ts';
const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  shift = (w: string, k: number) => [...w].map((c) => alpha[(alpha.indexOf(c) + k + 26) % 26]).join('');
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const words = ['RADIO', 'CLOCK', 'WATER', 'PLANT', 'MUSIC', 'TRAIN', 'BOARD', 'LIGHT', 'POWER', 'SMART'];
const nouns = [
  ['teachers', 'readers', 'writers'],
  ['engineers', 'planners', 'artists'],
  ['roses', 'flowers', 'plants'],
  ['diodes', 'switches', 'devices'],
  ['nurses', 'helpers', 'leaders'],
  ['poets', 'dreamers', 'travellers'],
  ['pilots', 'swimmers', 'singers'],
];
const syl = [
  ['All P are Q. All Q are R.', 'All P are R'],
  ['No Q are R. All P are Q.', 'No P are R'],
  ['Some P are Q. All Q are R.', 'Some P are R'],
  ['All P are Q. No R are Q.', 'No P are R'],
  ['Some P are Q. No Q are R.', 'Some P are not R'],
];
const put = (t: string, n: string[]) => t.replace(/[PQR]/g, (c: string) => n['PQR'.indexOf(c)]);
// The square of opposition: what follows for the other three sentences when one is true or false.
type Form = 'A' | 'E' | 'I' | 'O';
type Truth = Partial<Record<Form, string>>;
const RULES: Record<string, string> = {
  contradictory: 'Contradictories always have opposite truth values.',
  contrary: 'Contraries cannot both be true, but both can be false.',
  subcontrary: 'Subcontraries cannot both be false, but both can be true.',
  subaltern: 'Truth goes down from "all" to "some", falsity goes up from "some" to "all".',
};
const FORMS: Form[] = ['A', 'E', 'I', 'O'];
const sq: Record<Form, [sentence: string, ifTrue: Truth, ifFalse: Truth]> = {
  A: [
    'All S are P',
    { E: 'false', I: 'true', O: 'false' },
    { O: 'true', E: 'undetermined', I: 'undetermined' },
  ],
  E: [
    'No S are P',
    { A: 'false', I: 'false', O: 'true' },
    { I: 'true', A: 'undetermined', O: 'undetermined' },
  ],
  I: [
    'Some S are P',
    { E: 'false', A: 'undetermined', O: 'undetermined' },
    { E: 'true', A: 'false', O: 'true' },
  ],
  O: [
    'Some S are not P',
    { A: 'false', E: 'undetermined', I: 'undetermined' },
    { A: 'true', E: 'false', I: 'true' },
  ],
};
export const problems: ProblemSet = {
  'logical-reasoning': [
    {
      level: 'M',
      count: 20,
      make(pick) {
        const [pr, c] = pick(syl),
          n = pick(nouns),
          w = ['All P are R', 'No P are R', 'Some P are R', 'Some P are not R', 'All R are P'].filter(
            (x) =>
              x !== c &&
              !(c === 'All P are R' && x === 'Some P are R') &&
              !(c === 'No P are R' && x === 'Some P are not R'),
          );
        return {
          q: `${put(pr, n)} Which conclusion follows?`,
          ans: put(c, n),
          wrong: [...w.map((x) => put(x, n)), put('All Q are P', n)].slice(0, 3),
          sol: `Draw three circles, one for each group.\nThe two sentences fix the place of the ${n[0]} and the ${n[2]} through the ${n[1]}.\nWhat must be true: <b>${put(c, n)}</b>. The others can be false in some drawing.`,
        };
      },
    },
    {
      level: 'M',
      count: 20,
      make(pick) {
        const g = pick(FORMS),
          t = pick<1 | 2>([1, 2]),
          o = pick(FORMS);
        if (g === o) return null;
        const a = (sq[g][t] as Truth)[o]!;
        const relations: Record<string, string> = {
          AO: 'contradictory',
          EI: 'contradictory',
          AE: 'contrary',
          IO: 'subcontrary',
          AI: 'subaltern',
          EO: 'subaltern',
        };
        const rel = relations[[g, o].sort().join('')];
        return {
          q: `"${sq[g][0]}" is ${t === 1 ? 'true' : 'false'}. Then "${sq[o][0]}" is`,
          ans: a,
          wrong: ['true', 'false', 'undetermined', 'true only for some S that are not P'].filter(
            (x) => x !== a,
          ),
          sol: `The two statements are of type ${g} and ${o}: they are ${rel}.\n${RULES[rel]}\nSo the answer is <b>${a}</b>.`,
        };
      },
    },
  ],
  'maths-reasoning': [
    num(
      'E',
      { a: [2, 3, 5, 7], d: [3, 4, 6, 7, 9] },
      ({ a, d }) => {
        const s = [0, 1, 2, 3, 4].map((i) => a + i * d);
        return [
          `What comes next: ${s.join(', ')}, ?`,
          a + 5 * d,
          '',
          [a + 5 * d + 1, a + 6 * d, a + 5 * d - 2],
          `Each number is ${d} more than the one before.\n${s[4]} + ${d} = @.`,
        ];
      },
      { n: 12 },
    ),
    num(
      'M',
      { a: [2, 3, 4, 5, 6], k: [2, 3, 4, 5] },
      ({ a, k }) => {
        const s: number[] = [a];
        for (let i = 1; i < 6; i++) s.push(s[i - 1] + k * i);
        return [
          `What comes next: ${s.slice(0, 5).join(', ')}, ?`,
          s[5],
          '',
          [s[4] + 4 * k, s[5] + k, s[5] - 1],
          `The differences are ${k}, ${2 * k}, ${3 * k}, ${4 * k}. The next difference is ${5 * k}.\n${s[4]} + ${5 * k} = @.`,
        ];
      },
      { n: 12 },
    ),
    num(
      'M',
      { a: [1, 2, 3], k: [2, 3], c: [1, 2, 3] },
      ({ a, k, c }) => {
        const s: number[] = [a];
        for (let i = 1; i < 6; i++) s.push(s[i - 1] * k + c);
        return [
          `What comes next: ${s.slice(0, 5).join(', ')}, ?`,
          s[5],
          '',
          [s[4] * k, s[5] + c, s[5] - k],
          `Rule: multiply by ${k}, then add ${c}.\n${s[4]} × ${k} + ${c} = @.`,
        ];
      },
      { n: 10 },
    ),
    num(
      'E',
      { w: words, k: [1, 2, 3, -1, -2], v: words },
      ({ w, k, v }) => {
        if (w === v) return null;
        return [
          `In a code ${w} is written as ${shift(w, k)}. How is ${v} written?`,
          shift(v, k),
          '',
          [shift(v, -k), shift(v, k + 1), shift(v, k - 1), shift(v, k + 2)],
          `Each letter moves ${Math.abs(k)} place${Math.abs(k) > 1 ? 's' : ''} ${k > 0 ? 'forward' : 'back'} in the alphabet.\nDo the same with ${v}: @.`,
        ];
      },
      { n: 14 },
    ),
    num(
      'E',
      {
        a: [3, 6, 5, 8, 9, 12],
        s: [1, 2, 3],
        d: [
          ['north', 'east'],
          ['south', 'west'],
          ['east', 'north'],
          ['west', 'south'],
        ],
      },
      ({ a, s, d }) => {
        const t = { 3: [4, 5], 6: [8, 10], 5: [12, 13], 8: [15, 17], 9: [12, 15], 12: [16, 20] }[a];
        return [
          `A person walks ${a * s} m to the ${d[0]} and then ${t[0] * s} m to the ${d[1]}. How far is she from the start in a straight line?`,
          t[1] * s,
          'm',
          [(a + t[0]) * s, (t[0] - a) * s || t[1] * s + 2, t[1] * s + 1],
          `The two ways make a right angle.\n√(${a * s}² + ${t[0] * s}²) = @.`,
        ];
      },
      { n: 12 },
    ),
    num(
      'M',
      { p: [4000, 5000, 8000, 10000, 12000], r: [5, 10, 20] },
      ({ p, r }) => {
        const ci = p * ((1 + r / 100) ** 2 - 1),
          si = (p * 2 * r) / 100;
        return [
          `₹${p} is lent for 2 years at ${r}% a year. How much more is the compound interest than the simple interest?`,
          Math.round((ci - si) * 100) / 100,
          'rupees',
          [Math.round(ci), si, 2 * (ci - si)],
          `For 2 years the difference is P(r/100)².\n${p} × ${f((r / 100) ** 2, 4)} = @.`,
        ];
      },
      { n: 10 },
    ),
    num(
      'E',
      { c: [80, 120, 200, 250, 400, 500], g: [10, 15, 20, 25, 30] },
      ({ c, g }) => [
        `An article costs ₹${c}. At what price must it be sold for a profit of ${g}%?`,
        (c * (100 + g)) / 100,
        'rupees',
        [c + g, (c * (100 - g)) / 100, (c * (100 + 2 * g)) / 100],
        `Profit = ${g}% of ${c} = ${f((c * g) / 100)}.\n${c} + ${f((c * g) / 100)} = @.`,
      ],
      { n: 10 },
    ),
    num(
      'M',
      { a: [2, 3, 4], b: [5, 7], y: [4, 6, 8, 10] },
      ({ a, b, y }) => {
        const gap = ((b * 2 - a) * y) / 2;
        if (gap < 20 || gap > 38) return null;
        return [
          `The ages of a girl and her mother are in the ratio ${a} : ${b * 2}. The mother is ${((b * 2 - a) * y) / 2} years older. How old is the girl?`,
          (a * y) / 2,
          'years',
          [b * y, a * y, ((a + 1) * y) / 2],
          `The difference of the parts is ${b * 2} − ${a} = ${b * 2 - a}. It stands for ${((b * 2 - a) * y) / 2} years.\nOne part = ${f(y / 2)} years. Girl: ${a} parts = @.`,
        ];
      },
      { n: 10 },
    ),
    num(
      'E',
      { l: [100, 120, 150, 180, 200, 240], v: [36, 54, 72, 90] },
      ({ l, v }) => [
        `A train of ${l} m runs at ${v} km/h. How long does it need to pass a pole?`,
        l / (v / 3.6),
        's',
        [l / v, (l / (v / 3.6)) * 2, l / (v / 3.6) + 3],
        `${v} km/h = ${v} × 5/18 = ${v / 3.6} m/s.\n${l} ÷ ${v / 3.6} = @.`,
      ],
      { n: 10, d: 1 },
    ),
    num(
      'M',
      { t: [40, 50, 60, 80], p: [0.5, 0.6, 0.55], q: [0.4, 0.5, 0.45], r: [0.2, 0.25, 0.3] },
      ({ t, p, q, r }) => {
        const a = t * p,
          b = t * q,
          c = t * r;
        if (![a, b, c].every(Number.isInteger) || a + b - c > t) return null;
        const n = t - (a + b - c);
        return [
          `In a class of ${t} pupils ${a} like tea, ${b} like coffee and ${c} like both. How many like neither?`,
          n,
          '',
          [t - a - b > 0 ? t - a - b : n + c, a + b - c, n + 2, n + 5],
          `Tea or coffee: ${a} + ${b} − ${c} = ${a + b - c}.\n${t} − ${a + b - c} = @.`,
        ];
      },
      { n: 8 },
    ),
  ],
  electrostatics: [
    num(
      'M',
      { e: [100, 200, 500], r: [2, 4, 5, 9] },
      ({ e, r }) => [
        `The energy density of an electric field of ${e} kV/m in a material with ε<sub>r</sub> = ${r} is (ε₀ = 8.85 × 10<sup>−12</sup> F/m)`,
        0.5 * r * 8.85e-12 * (e * 1e3) ** 2 * 1000,
        'mJ/m³',
        [],
        `w = ½ε₀ε<sub>r</sub>E² = 0.5 × 8.85 × 10<sup>−12</sup> × ${r} × (${e} × 10³)² = @.`,
      ],
      { n: 6, d: 1 },
    ),
  ],
  biomedical: [
    num(
      'E',
      { r: [12, 15, 18, 20, 24, 25, 30] },
      ({ r }) => [
        `ECG paper runs at 25 mm/s. Two R waves are ${r} mm apart. The heart rate is`,
        1500 / r,
        'beats a minute',
        [60 / r, 1500 / r + 12, 300 / r],
        `Time for one beat = ${r}/25 = ${f(r / 25)} s.\n60 ÷ ${f(r / 25)} = @.`,
      ],
      { n: 7, d: 0 },
    ),
    num(
      'E',
      { s: [110, 120, 130, 140, 150], d: [70, 80, 90] },
      ({ s, d }) => [
        `The blood pressure is ${s}/${d} mmHg. The mean arterial pressure is about`,
        d + (s - d) / 3,
        'mmHg',
        [(s + d) / 2, s - d, d + (s - d) / 2 + 5],
        `Mean = diastolic + one third of the difference.\n${d} + (${s} − ${d})/3 = @.`,
      ],
      { n: 8, d: 0 },
    ),
  ],
  'instruments-cro': [
    num(
      'E',
      { n: [2, 3, 4, 5, 6], v: [0.5, 1, 2, 5] },
      ({ n, v }) => [
        `A sine wave covers ${n} divisions from peak to peak on a CRO set to ${v} V/div. Its RMS value is`,
        (n * v) / 2 / Math.SQRT2,
        'V',
        [(n * v) / 2, n * v, (n * v) / Math.SQRT2],
        `Peak to peak = ${n * v} V, so the peak is ${f((n * v) / 2)} V.\nRMS = ${f((n * v) / 2)}/√2 = @.`,
      ],
      { n: 9 },
    ),
    num(
      'E',
      { n: [2, 4, 5, 8], t: [0.1, 0.2, 0.5, 1, 2] },
      ({ n, t }) => [
        `One cycle covers ${n} divisions on a CRO set to ${t} ms/div. The frequency is`,
        1000 / (n * t),
        'Hz',
        [n * t * 1000, 1000 / t, 1000 / n],
        `Period = ${n} × ${t} = ${f(n * t)} ms.\nf = 1/T = @.`,
      ],
      { n: 9 },
    ),
  ],
  iot: [
    num(
      'M',
      { c: [200, 230, 1000, 2000], i: [0.05, 0.1, 0.5, 1] },
      ({ c, i }) => [
        `A sensor node uses a mean current of ${i} mA from a battery of ${c} mAh. It works for about`,
        c / i / 24,
        'days',
        [c / i, c * i, c / i / 12],
        `Hours = ${c}/${i} = ${f(c / i)}.\nDivide by 24: @.`,
      ],
      { n: 8, d: 0 },
    ),
  ],
  ccd: [
    num(
      'M',
      { e: [0.9999, 0.9995, 0.999], n: [500, 1000, 2000] },
      ({ e, n }) => [
        `A CCD has a transfer efficiency of ${e} for each step. After ${n} steps the part of the charge that arrives is about`,
        e ** n * 100,
        '%',
        [e * 100, 100 - e ** n * 100, e ** (n / 10) * 100],
        `${e}<sup>${n}</sup> = ${f(e ** n, 3)}, that is @.`,
      ],
      { n: 6, d: 1 },
    ),
  ],
  'vlsi-layout': [
    num(
      'E',
      { l: [0.5, 0.25, 0.09, 0.065, 0.045], k: [2, 3, 4, 5] },
      ({ l, k }) => [
        `In a process λ = ${l} µm. A rule says "${k}λ". In micrometres this is`,
        k * l,
        'µm',
        [l / k, k + l, 2 * k * l],
        `${k} × ${l} = @. The smallest gate is 2λ long.`,
      ],
      { n: 8, d: 3 },
    ),
  ],
  'network-graphs': [
    num(
      'E',
      { n: [4, 5, 6, 7, 8], e: [2, 3, 4, 5, 6] },
      ({ n, e }) => {
        const b = n - 1 + e;
        return [
          `A connected graph has ${n} nodes and ${b} branches. The number of basic loops is`,
          e,
          '',
          [n - 1, b - n, b],
          `Links = b − n + 1 = ${b} − ${n} + 1 = @. Each link gives one loop.`,
        ];
      },
      { n: 10 },
    ),
  ],
  '8051-instructions': [
    num(
      'M',
      { a: [0x25, 0x3a, 0x47, 0x5c, 0x68], b: [0x0f, 0x1b, 0x26, 0x33] },
      ({ a, b }) => [
        `After <code>MOV A,#${hex(a, 2)}</code> and <code>ADD A,#${hex(b, 2)}</code> the accumulator holds`,
        hex((a + b) & 255, 2),
        '',
        [hex((a - b) & 255, 2), hex((a + b + 6) & 255, 2), hex(a | b, 2), hex((a + b + 1) & 255, 2)],
        `Add in hexadecimal: ${hex(a, 2)} + ${hex(b, 2)} = @.`,
      ],
      { n: 9 },
    ),
    num(
      'M',
      { a: [0x25, 0x81, 0x47, 0xc4, 0x9a], o: ['RL A', 'RR A', 'SWAP A', 'CPL A'] },
      ({ a, o }) => {
        const z = {
            'RL A': ((a << 1) | (a >> 7)) & 255,
            'RR A': ((a >> 1) | (a << 7)) & 255,
            'SWAP A': ((a << 4) | (a >> 4)) & 255,
            'CPL A': ~a & 255,
          },
          why = {
            'RL A': 'All bits move one place left, and bit 7 comes in at bit 0',
            'RR A': 'All bits move one place right, and bit 0 comes in at bit 7',
            'SWAP A': 'The two hexadecimal digits change places',
            'CPL A': 'Every bit is inverted',
          };
        return [
          `The accumulator holds ${hex(a, 2)}. After <code>${o}</code> it holds`,
          hex(z[o], 2),
          '',
          Object.values(z).map((x) => hex(x, 2)),
          `${why[o]}.\nA = @.`,
        ];
      },
      { n: 12 },
    ),
  ],
  '8086-instructions': [
    num(
      'M',
      { a: [0x12, 0x25, 0x3c, 0x48], b: [0x04, 0x08, 0x10, 0x05] },
      ({ a, b }) => [
        `AL = ${hex(a, 2)} and BL = ${hex(b, 2)}. After <code>MUL BL</code> AX holds`,
        hex(a * b),
        '',
        [hex(a + b), hex(a * b + 0x10), hex((a * b * 2) & 0xffff)],
        `${hex(a, 2)} = ${a} and ${hex(b, 2)} = ${b}.\n${a} × ${b} = ${a * b} = @.`,
      ],
      { n: 10 },
    ),
  ],
  '8051-architecture': [
    num(
      'E',
      { f0: [6, 11.0592, 12, 16, 24], n: [1, 2] },
      ({ f0, n }) => [
        `An 8051 runs with a ${f0} MHz crystal. An instruction of ${n} machine cycle${n > 1 ? 's' : ''} takes`,
        (12 * n) / f0,
        'µs',
        [n / f0, (12 * n) / f0 / 6, (24 * n) / f0],
        `One machine cycle = 12/${f0} = ${f(12 / f0, 3)} µs.\n× ${n} = @.`,
      ],
      { n: 10, d: 3 },
    ),
  ],
  'data-communication': [
    num(
      'E',
      { b: [2400, 4800, 9600, 1200], m: [2, 4, 8, 16, 64] },
      ({ b, m }) => [
        `A modem sends ${b} symbols a second with ${m} different symbols. The bit rate is`,
        b * Math.log2(m),
        'bit/s',
        [b * m, b / Math.log2(m) + 1, b],
        `Bits in one symbol = log₂${m} = ${Math.log2(m)}.\n${b} × ${Math.log2(m)} = @.`,
      ],
      { n: 12 },
    ),
  ],
  'state-machines': [
    num(
      'E',
      { n: [5, 6, 9, 12, 17, 20, 33] },
      ({ n }) => [
        `A state machine has ${n} states. The smallest number of flip-flops is`,
        Math.ceil(Math.log2(n)),
        '',
        [n, Math.ceil(Math.log2(n)) + 1, Math.ceil(Math.log2(n)) - 1, Math.floor(n / 2)],
        `2<sup>${Math.ceil(Math.log2(n)) - 1}</sup> = ${2 ** (Math.ceil(Math.log2(n)) - 1)} is too few, 2<sup>${Math.ceil(Math.log2(n))}</sup> = ${2 ** Math.ceil(Math.log2(n))} is enough: @.`,
      ],
      { n: 7 },
    ),
  ],
};
