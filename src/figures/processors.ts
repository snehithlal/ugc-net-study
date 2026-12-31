import { figure, text, MIDDLE, path, dot, type Figures } from './kit.ts';

export const figures: Figures = {};

// 8086 address
{
  const box = (x: number, y: number, w: number, s: string, c: string) =>
    `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="30"/>` + text(x + w / 2, y + 20, s, MIDDLE);
  let b = text(20, 40, 'segment') + text(20, 80, 'offset') + text(20, 136, 'physical');
  '1234'.split('').forEach((c, i) => (b += box(110 + i * 44, 20, 40, c, 'pside')));
  b += box(286, 20, 40, '0', 'dep1') + text(334, 40, '×10H');
  '0022'.split('').forEach((c, i) => (b += box(154 + i * 44, 60, 40, c, 'nside')));
  b += path('M100 104H330') + text(90, 86, '+');
  '12362'.split('').forEach((c, i) => (b += box(110 + i * 44, 116, 40, c, 'part')));
  figures['segment-offset'] = figure(
    380,
    156,
    b,
    '1234H : 0022H. Put a zero after the segment, then add the offset. The answer is 12362H, a 20-bit address.',
  );
}

// DMA handshake
{
  const B = (x: number, y: number, a: string) =>
    `<rect class="part" x="${x}" y="${y}" width="84" height="40"/>` + text(x + 42, y + 24, a, MIDDLE);
  const b =
    B(10, 20, 'processor') +
    B(262, 20, 'DMA controller').replace('DMA controller', 'DMA') +
    B(10, 104, 'memory') +
    B(262, 104, 'device') +
    path('M262 32H94M100 27l-6 5 6 5M94 48H262M256 43l6 5-6 5') +
    text(178, 27, '1. HOLD', MIDDLE) +
    text(178, 62, '2. HLDA: buses are yours', MIDDLE) +
    path('M94 124H262M100 119l-6 5 6 5M256 119l6 5-6 5', 'c2') +
    text(178, 116, '3. data go directly', MIDDLE);
  figures['dma-flow'] = figure(
    360,
    152,
    b,
    'DMA. The processor steps aside and data move straight between memory and the device.',
  );
}

// 8051 RAM map
{
  const R = (y: number, h: number, c: string, a: string, n: string) =>
    `<rect class="${c}" x="110" y="${y}" width="130" height="${h}"/>` +
    text(104, y + 12, a, 'text-anchor="end" class="sm"') +
    text(175, y + h / 2 + 4, n, MIDDLE);
  const b =
    R(16, 34, 'dep1', '80H to FFH', 'SFR') +
    R(56, 44, 'part', '30H to 7FH', 'general, 80 bytes') +
    R(100, 26, 'nside', '20H to 2FH', '128 single bits') +
    R(126, 18, 'pside', '18H', 'bank 3') +
    R(144, 18, 'pside', '10H', 'bank 2') +
    R(162, 18, 'pside', '08H', 'bank 1') +
    R(180, 18, 'pside', '00H', 'bank 0') +
    text(248, 176, 'stack starts here', '') +
    text(248, 190, 'after reset', '');
  figures['ram-map'] = figure(
    360,
    206,
    b,
    'Internal memory of the 8051, from the lowest address at the bottom.',
  );
}

// Addressing modes
{
  const cell = (x: number, y: number, s: string, w = 52) =>
    `<rect class="part" x="${x}" y="${y}" width="${w}" height="24"/>` + text(x + w / 2, y + 16, s, MIDDLE);
  let b =
    text(10, 30, 'MOV A,#40H') +
    cell(120, 14, '40H') +
    text(182, 30, 'the number itself') +
    text(10, 74, 'MOV A,40H') +
    cell(196, 58, '55H') +
    path('M88 70H196M190 65l6 5-6 5') +
    text(222, 98, 'RAM 40H', MIDDLE + ' class="sm"') +
    text(10, 134, 'MOV A,@R0') +
    cell(100, 118, '40H') +
    text(126, 156, 'R0', MIDDLE + ' class="sm"') +
    path('M152 130H196M190 125l6 5-6 5') +
    cell(196, 118, '55H') +
    text(222, 156, 'RAM 40H', MIDDLE + ' class="sm"') +
    text(262, 74, 'look once') +
    text(262, 134, 'look twice');
  figures['addr-modes'] = figure(
    360,
    164,
    b,
    'Immediate, direct and register indirect. All that changes is where the data is found.',
  );
}

// Timer overflow
{
  const b =
    path('M40 20V130H345') +
    path('M60 92L200 30V130L345 66', 'c1') +
    path('M40 30H345', 'dash') +
    text(34, 34, 'FFFFH', 'text-anchor="end" class="sm"') +
    text(34, 134, '0000H', 'text-anchor="end" class="sm"') +
    dot(60, 92) +
    text(66, 108, 'you load EC78H') +
    text(206, 24, 'overflow: TF = 1') +
    path('M60 146H200M66 141l-6 5 6 5M194 141l6 5-6 5') +
    text(130, 162, 'the delay you want', MIDDLE);
  figures['timer-count'] = figure(
    360,
    170,
    b,
    'The timer only counts up. Start it nearer to the top for a shorter delay.',
  );
}

// Matrix keypad
{
  let b = '';
  [0, 1, 2, 3].forEach((i) => {
    b +=
      path(`M60 ${30 + i * 32}H220`, i === 1 ? 'c2' : 'w') +
      text(52, 34 + i * 32, i === 1 ? 'row 2 = 0' : `row ${i + 1} = 1`, 'text-anchor="end" class="sm"') +
      path(`M${88 + i * 36} 14V146`, i === 2 ? 'c1' : 'w') +
      text(88 + i * 36, 160, i === 2 ? '0' : '1', MIDDLE);
  });
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 4; c++)
      b += `<circle class="${r === 1 && c === 2 ? 'nside' : 'part'}" cx="${88 + c * 36}" cy="${30 + r * 32}" r="9"/>`;
  b +=
    text(240, 62, 'this key is pressed') +
    text(240, 78, '(row 2, column 3)') +
    text(158, 176, 'columns are read here', MIDDLE);
  figures['keypad'] = figure(
    360,
    184,
    b,
    'Make one row 0 at a time and read the columns. A 0 in a column shows the pressed key.',
  );
}
