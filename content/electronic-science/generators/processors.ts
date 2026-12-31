import { num, f, hex, type ProblemSet } from './kit.ts';
const h2 = (n: number) => hex(n & 255, 2);
export const problems: ProblemSet = {
  '8086-instructions': [
    num('M', { a: [0x12, 0x38, 0x47, 0x59, 0x66, 0x75], b: [0x15, 0x24, 0x36, 0x49] }, ({ a, b }) => {
      const s = a + b,
        d = (a >> 4) * 10 + (a & 15) + (b >> 4) * 10 + (b & 15);
      return d > 99
        ? null
        : [
            `AL = ${h2(a)} and BL = ${h2(b)}. After <code>ADD AL,BL</code> and <code>DAA</code>, AL holds`,
            h2(((d / 10) | 0) * 16 + (d % 10)),
            '',
            [h2(s), h2(d), h2(s + 0x60)],
            `Read them as decimal: ${(a >> 4) * 10 + (a & 15)} + ${(b >> 4) * 10 + (b & 15)} = ${d}.\nThe plain sum is ${h2(s)}; DAA corrects it.\nAL = @.`,
          ];
    }),
    num('M', { c: [3, 4, 5, 6, 7, 8, 10] }, ({ c }) => [
      `AX = 0 and CX = ${c}. The loop <code>L1: ADD AX,CX</code> / <code>LOOP L1</code> ends with AX =`,
      hex((c * (c + 1)) / 2),
      '',
      [hex(c * c), hex((c * (c - 1)) / 2), hex(c)],
      `CX goes ${c}, ${c - 1}, … 1, and each is added.\nSum = ${c} × ${c + 1}/2 = ${(c * (c + 1)) / 2} = @.`,
    ]),
    num('E', { a: [0x64, 0x80, 0x2d, 0x57, 0xc8], b: [7, 9, 10, 12, 16] }, ({ a, b }) => [
      `AX = ${hex(a)} and BL = ${h2(b)}. After <code>DIV BL</code>, AL and AH are`,
      `${h2(Math.floor(a / b))} and ${h2(a % b)}`,
      '',
      [
        `${h2(a % b)} and ${h2(Math.floor(a / b))}${a % b === Math.floor(a / b) ? ' (reversed)' : ''}`,
        `${h2(Math.floor(a / b) + 1)} and ${h2(0)}`,
        `${h2(Math.floor(a / b))} and ${h2(b)}`,
      ],
      `${a} ÷ ${b} = ${Math.floor(a / b)}, remainder ${a % b}.\nQuotient in AL, remainder in AH: @.`,
    ]),
    num('M', { sp: [0x1000, 0x2000, 0x0100, 0xfffe], n: [1, 2, 3, 4] }, ({ sp, n }) => [
      `SP = ${hex(sp)}. After ${n} PUSH instruction${n > 1 ? 's' : ''}, SP is`,
      hex(sp - 2 * n),
      '',
      [hex((sp + 2 * n) & 0xffff), hex(sp - n), hex(sp)],
      `Each PUSH takes 2 from SP.\n${hex(sp)} − ${2 * n} = @.`,
    ]),
  ],
  '8086-interfacing': [
    num('E', { t: [2, 4, 8, 0x10, 0x15, 0x21, 0x40, 0x60] }, ({ t }) => [
      `The vector of interrupt type ${h2(t)} begins at the address`,
      hex(t * 4, 5),
      '',
      [hex(t * 2, 5), hex(t, 5), hex(t * 4 + 2, 5)],
      `Address = type × 4 = ${t} × 4 = ${t * 4} = @.\nIP is stored there, and CS two bytes later.`,
    ]),
    num(
      'H',
      { a: [0, 1], b: [0, 1], c: [0, 1] },
      ({ a, b, c }) => {
        const w = 0x80 | (a << 4) | (c << 3) | (b << 1) | c,
          n = (x: number) => (x ? 'input' : 'output');
        return [
          `An 8255 works in mode 0 with port A as ${n(a)}, port B as ${n(b)} and port C as ${n(c)}. The control word is`,
          h2(w),
          '',
          [h2(w ^ 0x80), h2(w ^ 0x12), h2(w ^ 0x09)],
          `D7 = 1; mode bits are 0.\nD4 = ${a} (A), D3 = ${c} (upper C), D1 = ${b} (B), D0 = ${c} (lower C).\n${w.toString(2)} = @.`,
        ];
      },
      { n: 6 },
    ),
    num('M', { c: [1, 2, 4], o: [10, 20, 50, 100] }, ({ c, o }) => [
      `An 8253 counter has a ${c} MHz clock and must give a ${o} kHz square wave (mode 3). The count to load is`,
      (c * 1000) / o,
      '',
      [o / c, ((c * 1000) / o) * 2, (c * 1000) / o - 1],
      `Count = clock ÷ output = ${c * 1000}/${o} = @.`,
    ]),
    num(
      'E',
      { n: [2, 3, 4, 5, 8] },
      ({ n }) => [
        `With one master 8259 and ${n} slaves, how many interrupt inputs are available?`,
        8 - n + 8 * n,
        '',
        [8 * (n + 1), 8 * n, 8 + n],
        `Each slave uses one input of the master: ${8 - n} remain there.\nSlaves give 8 × ${n} = ${8 * n}.\nTotal: @.`,
      ],
      { n: 4 },
    ),
  ],
  '8051-architecture': [
    num(
      'E',
      { b: [0, 1, 2, 3], r: [0, 2, 3, 5, 6, 7] },
      ({ b, r }) => [
        `Register bank ${b} of the 8051 is active. The RAM address of R${r} is`,
        h2(b * 8 + r),
        '',
        [h2(b * 16 + r + (b ? 0 : 8)), h2(b * 8 + r + 1), h2(b * 8 + r + 0x20)],
        `Bank ${b} begins at ${b} × 8 = ${h2(b * 8)}.\nAdd ${r}: @.`,
      ],
      { n: 6 },
    ),
    num('M', { a: [0x07, 0x0c, 0x1f, 0x25, 0x3a, 0x4f, 0x67, 0x7f] }, ({ a }) => [
      `The bit with address ${h2(a)} is in which byte of the 8051 RAM, and which bit is it?`,
      `${h2(0x20 + (a >> 3))}, bit ${a & 7}`,
      '',
      [
        `${h2(0x20 + (a >> 4))}, bit ${a & 15}`,
        `${h2(a >> 3)}, bit ${a & 7}`,
        `${h2(0x21 + (a >> 3))}, bit ${a & 7}`,
      ],
      `${a} ÷ 8 = ${a >> 3}, remainder ${a & 7}.\nByte = 20H + ${a >> 3} = ${h2(0x20 + (a >> 3))}.\nAnswer: @.`,
    ]),
    num(
      'M',
      { n: [1, 2, 3, 4, 5] },
      ({ n }) => [
        `After reset, ${n} PUSH instruction${n > 1 ? 's are' : ' is'} run on an 8051. SP now holds`,
        h2(7 + n),
        '',
        [h2(7 - n), h2(7 + 2 * n + (n === 1 ? 1 : 0)), h2(8 + n)],
        `SP is 07H after reset.\nEach PUSH adds 1.\n07H + ${n} = @.`,
      ],
      { n: 4 },
    ),
  ],
  '8051-instructions': [
    num('M', { a: [12, 25, 30, 45, 60, 99], b: [5, 7, 10, 16, 20] }, ({ a, b }) => {
      const p = a * b;
      return [
        `A = ${h2(a)} and B = ${h2(b)}. After <code>MUL AB</code>, A and B hold`,
        `${h2(p)} and ${h2(p >> 8)}`,
        '',
        [
          `${h2(p >> 8)} and ${h2(p)}${p >> 8 === (p & 255) ? ' (reversed)' : ''}`,
          `${h2(a + b)} and ${h2(0)}`,
          `${h2(p + 1)} and ${h2(p >> 8)}`,
        ],
        `${a} × ${b} = ${p} = ${hex(p)}.\nLow byte in A, high byte in B: @.`,
      ];
    }),
    num(
      'M',
      { n: [50, 100, 200, 250], c: [12, 6, 24] },
      ({ n, c }) => [
        `<code>MOV R2,#${n}</code> is followed by <code>HERE: DJNZ R2,HERE</code>. With a ${c} MHz crystal (12 clocks per cycle), the time is about`,
        ((1 + 2 * n) * 12) / c,
        'µs',
        [(n * 12) / c, ((1 + 2 * n) * c) / 12, 2 * n],
        `One machine cycle = 12/${c} = ${f(12 / c)} µs.\nMOV: 1 cycle. DJNZ: 2 cycles × ${n} = ${2 * n}.\n${1 + 2 * n} × ${f(12 / c)} = @.`,
      ],
      { n: 6 },
    ),
    num(
      'E',
      { w: ['KERALA', 'SENSOR', 'HELLO', 'LCD', 'TEMP', 'ELECTRONICS'] },
      ({ w }) => [
        `How many bytes does <code>DB "${w}"</code> use in an 8051 program?`,
        w.length,
        '',
        [w.length + 1, w.length - 1, 2 * w.length],
        `One byte (ASCII) for each letter.\nCount the letters: @. No ending zero is added.`,
      ],
      { n: 4 },
    ),
  ],
  '8051-timers-serial': [
    num('M', { t: [1, 2, 5, 10, 20, 50], c: [12] }, ({ t }) => [
      `With a 12 MHz crystal, which value must be loaded in TH:TL (mode 1) for a delay of ${t} ms?`,
      hex(65536 - t * 1000),
      '',
      [hex(t * 1000), hex(65536 - t * 100), hex(65535 - t * 1000 - 256)],
      `One count = 1 µs, so counts = ${t * 1000}.\nLoad 65536 − ${t * 1000} = ${65536 - t * 1000} = @.`,
    ]),
    num(
      'M',
      { b: [9600, 4800, 2400, 1200, 14400] },
      ({ b }) => [
        `An 8051 has an 11.0592 MHz crystal and SMOD = 0. For ${b} baud, TH1 (Timer 1, mode 2) must be`,
        h2(256 - 28800 / b),
        '',
        [h2(28800 / b), h2(256 - 57600 / b), h2(257 - 28800 / b)],
        `Baud = 28800/(256 − TH1).\n256 − TH1 = 28800/${b} = ${28800 / b}.\nTH1 = ${256 - 28800 / b} = @.`,
      ],
      { n: 4 },
    ),
    num(
      'E',
      { b: [1200, 2400, 9600, 19200], n: [100, 240, 960, 1000] },
      ({ b, n }) => [
        `${n} bytes are sent at ${b} baud with 1 start and 1 stop bit each. The time needed is`,
        ((n * 10) / b) * 1000,
        'ms',
        [((n * 8) / b) * 1000, ((n * 11) / b) * 1000, (n / b) * 1000],
        `Each byte needs 1 + 8 + 1 = 10 bits.\n${n} × 10/${b} s = @.`,
      ],
      { d: 1 },
    ),
    num(
      'M',
      { u: [50, 100, 156, 200, 250] },
      ({ u }) => [
        `At 12 MHz, a timer in mode 2 must overflow every ${u} µs. TH must hold`,
        h2(256 - u),
        '',
        [h2(u), h2(255 - u), h2(256 - u / 2)],
        `Counts = ${u}.\n256 − ${u} = ${256 - u} = @.`,
      ],
      { n: 4 },
    ),
  ],
  '8051-interfacing': [
    num(
      'E',
      { a: [0.9, 1.8, 2, 3.6, 7.5, 15], d: [45, 90, 180, 360] },
      ({ a, d }) => [
        `A stepper motor has a step angle of ${a}°. To turn ${d}° it needs`,
        d / a,
        'steps',
        [360 / a === d / a ? 180 / a : 360 / a, d * a, d / a / 2],
        `${d}/${a} = @.`,
      ],
      { n: 6 },
    ),
    num('M', { a: [1.8, 3.6, 7.5], s: [50, 100, 200, 400] }, ({ a, s }) => [
      `A stepper motor with a step angle of ${a}° gets ${s} steps per second. Its speed is`,
      ((s * a) / 360) * 60,
      'rpm',
      [(s * a) / 360, s * a, s / a],
      `One turn = 360/${a} = ${f(360 / a)} steps.\nTurns per second = ${s}/${f(360 / a)} = ${f((s * a) / 360, 3)}.\nTimes 60: @.`,
    ]),
    num('E', { r: [3, 4, 5, 8], c: [3, 4, 5, 8] }, ({ r, c }) =>
      r * c === r + c
        ? null
        : [
            `A ${r} × ${c} matrix keyboard needs how many port lines?`,
            r + c,
            '',
            [r * c, Math.max(r, c), r + c + 1],
            `Rows + columns = ${r} + ${c} = @, for ${r * c} keys.`,
          ],
    ),
    num(
      'E',
      { v: [1.8, 2, 2.2, 3], i: [5, 10, 15, 20] },
      ({ v, i }) => [
        `An LED (${v} V) must carry ${i} mA from a 5 V supply. The resistor is`,
        ((5 - v) / i) * 1000,
        'Ω',
        [(5 / i) * 1000, (v / i) * 1000, ((5 + v) / i) * 1000],
        `(5 − ${v})/${i} mA = @.`,
      ],
      { d: 0 },
    ),
  ],
};
