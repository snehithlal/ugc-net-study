import { figure, text, MIDDLE, path, dot, ground, type Figures } from './kit.ts';

export const figures: Figures = {};

// Ripple counter waves
{
  const row = (y: number, per: number, name: string) => {
    let d = `M70 ${y}`,
      x = 70,
      hi = 0;
    while (x < 350) {
      x = Math.min(350, x + per / 2);
      d += `H${x}`;
      if (x < 350) {
        hi ^= 1;
        d += `V${y - hi * 20}`;
      }
    }
    return path(d, 'c1') + text(62, y - 5, name, 'text-anchor="end"');
  };
  figures['counter-waves'] = figure(
    380,
    166,
    row(36, 35, 'clock') + row(74, 70, 'Q0 ÷2') + row(112, 140, 'Q1 ÷4') + row(150, 280, 'Q2 ÷8'),
    'Each flip-flop toggles at half the rate of the one before it. Three flip-flops divide the clock by 8.',
  );
}

// Noise margins
{
  const col = (x: number, a: [number, number, string][], name: string) =>
    `<rect class="part" x="${x}" y="20" width="76" height="150"/>` +
    a
      .map(([y0, y1, c]) => `<rect class="${c}" x="${x}" y="${y0}" width="76" height="${y1 - y0}"/>`)
      .join('') +
    text(x + 38, 188, name, MIDDLE);
  let b =
    col(
      80,
      [
        [20, 58, 'nside'],
        [146, 170, 'pside'],
      ],
      'output gives',
    ) +
    col(
      204,
      [
        [20, 80, 'nside'],
        [122, 170, 'pside'],
      ],
      'input accepts',
    );
  b +=
    text(118, 42, 'high', MIDDLE) +
    text(118, 162, 'low', MIDDLE) +
    text(242, 52, 'high', MIDDLE) +
    text(242, 150, 'low', MIDDLE) +
    path('M156 58H204M156 80H204M156 122H204M156 146H204', 'dash') +
    text(180, 73, 'NM<tspan dy="3" font-size="9">H</tspan>', MIDDLE) +
    text(180, 138, 'NM<tspan dy="3" font-size="9">L</tspan>', MIDDLE);
  b +=
    text(74, 62, 'V<tspan dy="3" font-size="9">OH</tspan>', 'text-anchor="end"') +
    text(74, 150, 'V<tspan dy="3" font-size="9">OL</tspan>', 'text-anchor="end"') +
    text(286, 84, 'V<tspan dy="3" font-size="9">IH</tspan>') +
    text(286, 126, 'V<tspan dy="3" font-size="9">IL</tspan>');
  figures['noise-margin'] = figure(
    360,
    196,
    b,
    'The gaps between what the output gives and what the input accepts are the noise margins.',
  );
}

// K-map
{
  const G = ['00', '01', '11', '10'],
    N = [
      [0, 1, 3, 2],
      [4, 5, 7, 6],
      [12, 13, 15, 14],
      [8, 9, 11, 10],
    ],
    on = [0, 2, 8, 10, 5, 7, 13, 15];
  let b = '';
  N.forEach((r, i) =>
    r.forEach((n, j) => {
      const x = 110 + j * 44,
        y = 44 + i * 36;
      b +=
        `<rect x="${x}" y="${y}" width="44" height="36" class="w" fill="none"/>` +
        text(x + 22, y + 24, on.includes(n) ? '1' : '0', MIDDLE) +
        text(x + 5, y + 11, n, 'class="sm" opacity=".6"');
    }),
  );
  G.forEach((s, i) => {
    b += text(132 + i * 44, 38, s, MIDDLE) + text(102, 67 + i * 36, s, 'text-anchor="end"');
  });
  b +=
    text(198, 18, 'CD', MIDDLE) +
    text(62, 120, 'AB', MIDDLE) +
    '<rect x="157" y="83" width="82" height="66" rx="12" class="c1"/>' +
    path(
      'M110 72H140Q148 72 148 64V44M242 44V64Q242 72 250 72H286M110 156H140Q148 156 148 164V188M242 188V164Q242 156 250 156H286',
      'c2',
    ) +
    text(300, 120, 'BD', '') +
    text(300, 60, 'B′D′', '');
  figures['kmap'] = figure(
    360,
    196,
    b,
    'The four corners are neighbours (orange). The middle square (blue) is the other group.',
  );
}

// 4-to-1 multiplexer
{
  let b = '<path class="part" d="M140 16L220 40V126L140 150Z"/>' + text(180, 88, 'MUX', MIDDLE);
  [0, 1, 2, 3].forEach((i) => {
    const y = 38 + i * 30;
    b +=
      path(`M80 ${y}H140`, i === 2 ? 'c2' : 'w') +
      text(74, y + 4, `I<tspan dy="3" font-size="9">${i}</tspan>`, 'text-anchor="end"') +
      text(146, y + 4, ['00', '01', '10', '11'][i], 'class="sm"');
  });
  b +=
    path('M220 83H290', 'c2') +
    text(296, 87, 'Y') +
    path('M166 142V172M194 134V172') +
    text(166, 186, 'S<tspan dy="3" font-size="9">1</tspan> = 1', MIDDLE) +
    text(206, 186, 'S<tspan dy="3" font-size="9">0</tspan> = 0', MIDDLE);
  figures['mux'] = figure(360, 194, b, 'With select lines 1 0, input number 2 reaches the output.');
}

// Shift register
{
  let b = '';
  [0, 1, 2, 3].forEach((i) => {
    const x = 50 + i * 76;
    b +=
      `<rect class="part" x="${x}" y="24" width="48" height="50"/>` +
      text(x + 8, 42, 'D') +
      text(x + 34, 42, 'Q') +
      path(`M${x + 48} 38H${x + 76}M${x + 24} 74V96`) +
      text(x + 24, 64, ['1', '0', '1', '1'][i], MIDDLE + ' class="big"');
  });
  b +=
    path('M12 38H50M44 33l6 5-6 5M12 96H302') +
    text(12, 30, 'in') +
    text(346, 30, 'out', 'text-anchor="end"') +
    text(12, 90, 'clock');
  figures['shift-reg'] = figure(360, 108, b, 'At each clock pulse, every bit moves one place to the right.');
}

// SRAM and DRAM cells
{
  let b =
    '<rect class="part" x="46" y="44" width="92" height="56"/>' +
    text(92, 68, '6 transistors', MIDDLE) +
    text(92, 84, '(flip-flop)', MIDDLE) +
    path('M10 22H174M22 14V130M162 14V130M46 72H22M138 72H162') +
    text(92, 16, 'word line', MIDDLE) +
    text(92, 146, 'SRAM', MIDDLE) +
    text(16, 140, 'bit', 'class="sm"') +
    text(154, 140, 'bit', 'class="sm"');
  b +=
    path('M200 22H345M222 14V130M222 70H252M252 58V82M252 60H270M252 80H270M270 60V44M258 44H282') +
    path('M264 22V44') +
    path('M222 80H252M270 80V92M256 92H284M256 98H284M270 98V112') +
    ground(270, 112) +
    text(292, 100, 'capacitor') +
    text(272, 146, 'DRAM', MIDDLE) +
    text(300, 16, 'word line', MIDDLE) +
    text(214, 140, 'bit', 'class="sm"');
  b =
    '<rect class="part" x="46" y="44" width="92" height="56"/>' +
    text(92, 68, '6 transistors', MIDDLE) +
    text(92, 84, '(flip-flop)', MIDDLE) +
    path('M10 24H174M22 14V126M162 14V126M46 72H22M138 72H162M60 24V44M124 24V44') +
    text(92, 14, 'word line', MIDDLE) +
    text(92, 146, 'SRAM', MIDDLE);
  b +=
    path('M200 24H345M222 14V126M222 72H256V58M286 58V72H310V88M296 88H324M296 95H324M310 95V108') +
    path('M252 54H290M254 47H288M271 47V24') +
    ground(310, 108) +
    text(330, 95, 'C') +
    text(292, 44, '1 transistor') +
    text(300, 14, 'word line', MIDDLE) +
    text(262, 146, 'DRAM', MIDDLE);
  figures['ram-cells'] = figure(
    360,
    154,
    b,
    'SRAM holds the bit in a flip-flop. DRAM holds it as charge on one tiny capacitor, which leaks.',
  );
}

// R-2R ladder
{
  let b = '';
  const h = (x: number, n: string) =>
      `<rect class="part" x="${x}" y="33" width="34" height="14"/>` + text(x + 17, 28, n, MIDDLE),
    v = (x: number, n: string, y = 58) =>
      `<rect class="part" x="${x - 7}" y="${y}" width="14" height="32"/>` + text(x + 11, y + 20, n);
  b += path('M40 40H290M40 40V58M40 90V104');
  [
    ['LSB', 'b4'],
    ['', 'b3'],
    ['', 'b2'],
    ['MSB', 'b1'],
  ].forEach(([n, q], i) => {
    const x = 86 + i * 64;
    b +=
      path(`M${x} 40V58M${x} 90V112`) +
      v(x, '2R') +
      dot(x, 40) +
      text(x, 126, q, MIDDLE) +
      (n ? text(x, 141, n, MIDDLE + ' class="sm"') : '');
    if (i < 3) b += h(x + 15, 'R');
  });
  b += v(40, '2R') + ground(40, 104) + path('M278 40H330') + text(332, 32, 'output', 'text-anchor="end"');
  figures['r2r'] = figure(
    350,
    148,
    b,
    'An R-2R ladder needs only two resistor values, however many bits there are.',
  );
}

// Moore state machine
{
  const c = (x: number, y: number, n: string) =>
    `<circle class="part" cx="${x}" cy="${y}" r="26"/>` + text(x, y - 1, n, MIDDLE);
  let b =
    c(60, 70, '₹0') +
    c(180, 70, '₹10') +
    c(300, 70, '₹20') +
    text(60, 84, 'wait', MIDDLE + ' class="sm"') +
    text(180, 84, 'wait', MIDDLE + ' class="sm"') +
    text(300, 84, 'ticket', MIDDLE + ' class="sm"');
  b +=
    path('M86 62H152M146 57l6 5-6 5M206 62H272M266 57l6 5-6 5') +
    path('M284 92C240 142 120 142 76 92M78 100l-2-8 8 2') +
    text(119, 54, 'coin', MIDDLE) +
    text(239, 54, 'coin', MIDDLE) +
    text(180, 146, 'next clock', MIDDLE);
  figures['fsm'] = figure(
    360,
    154,
    b,
    'The ticket machine as a state diagram. The output depends only on the state, so it is a Moore machine.',
  );
}

// AND-OR arrays
{
  let b =
    '<rect class="part" x="110" y="20" width="76" height="96"/><rect class="part" x="226" y="20" width="76" height="96"/>' +
    text(148, 64, 'AND', MIDDLE) +
    text(148, 80, 'array', MIDDLE) +
    text(264, 64, 'OR', MIDDLE) +
    text(264, 80, 'array', MIDDLE);
  for (const y of [40, 68, 96]) b += path(`M66 ${y}H110M186 ${y}H226M302 ${y}H336`);
  b +=
    text(60, 72, 'inputs', 'text-anchor="end"') +
    text(206, 14, 'products', MIDDLE) +
    text(338, 14, 'outputs', 'text-anchor="end"') +
    text(148, 134, 'PAL, PLA: you choose', MIDDLE) +
    text(264, 134, 'PROM, PLA: you choose', MIDDLE + ' class="sm"');
  figures['pla'] = figure(
    360,
    142,
    b,
    'Every sum of products needs an AND array and an OR array. The devices differ in which one you can program.',
  );
}

// HDL flow
{
  const S = ['write HDL', 'simulate', 'synthesise', 'place, route', 'load chip'];
  let b = '';
  S.forEach((s, i) => {
    const x = 4 + i * 71;
    b +=
      `<rect class="part" x="${x}" y="20" width="62" height="36"/>` +
      text(x + 31, 42, s, MIDDLE + ' class="sm"') +
      (i < 4 ? path(`M${x + 62} 38h9`) : '');
  });
  b += path('M106 56V74H35V56M31 62l4-6 4 6') + text(70, 88, 'fix and repeat', MIDDLE);
  figures['hdl-flow'] = figure(
    360,
    96,
    b,
    'From words to a working chip. Most time is spent in the first loop.',
  );
}
