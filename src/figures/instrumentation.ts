import { figure, text, MIDDLE, path, dot, type Figures } from './kit.ts';

export const figures: Figures = {};

// Accelerometer
{
  const b =
    '<rect class="part" x="50" y="20" width="230" height="90" rx="4" style="fill:none"/><rect class="nside" x="150" y="44" width="56" height="42" rx="2"/>' +
    path(
      'M50 54H64L70 44L80 64L90 44L100 64L110 44L120 64L126 54H150M206 65H232M232 50V80M280 65H238M226 48H246V82H226',
      'w',
    ) +
    text(178, 69, 'mass m', MIDDLE) +
    text(96, 84, 'spring k', MIDDLE) +
    text(238, 98, 'damper', MIDDLE) +
    path('M300 36H336M328 30l8 6-8 6', 'c2') +
    text(318, 26, 'case moves', MIDDLE) +
    path('M178 86V118M168 118H188M178 118V126') +
    text(178, 140, 'the mass stays behind by x', MIDDLE);
  figures['accel'] = figure(
    350,
    146,
    b,
    'The case accelerates, the mass is late. The small shift x shows the acceleration.',
  );
}

// Orifice
{
  const b =
    path(
      'M20 44H160V64M160 84V104H20M170 44H330M170 104H330M170 44V64M170 84V104M160 44H170M160 104H170',
      'w',
    ) +
    path(
      'M26 58C100 58 140 70 176 71C220 72 260 60 326 58M26 74H326M26 90C100 90 140 78 176 77C220 76 260 88 326 90',
      'c1',
    ) +
    path('M130 44V22M200 44V34') +
    text(130, 16, 'high pressure', MIDDLE) +
    text(222, 28, 'low pressure', MIDDLE) +
    text(180, 122, 'fast here', MIDDLE) +
    text(50, 122, 'flow →', MIDDLE);
  figures['orifice'] = figure(
    350,
    130,
    b,
    'The narrow opening makes the fluid faster and its pressure lower. The difference shows the flow.',
  );
}

// Bridge
{
  const b =
    path('M175 16L85 86L175 156L265 86ZM85 86H150M200 86H265') +
    '<circle class="part" cx="175" cy="86" r="24"/>' +
    text(175, 84, 'detector', MIDDLE + ' class="sm"') +
    text(175, 96, '0', MIDDLE) +
    (
      [
        ['Z₁', 130, 51],
        ['Z₂', 220, 51],
        ['Z₃', 130, 121],
        ['Z₄', 220, 121],
      ] as [string, number, number][]
    )
      .map(
        ([a, x, y]) =>
          `<rect class="nside" x="${x - 17}" y="${y - 11}" width="34" height="22" rx="3"/>` +
          text(x, y + 5, a, MIDDLE),
      )
      .join('') +
    path('M175 16H40V74M40 98V156H175') +
    '<circle class="part" cx="40" cy="86" r="12"/>' +
    path('M33 86c4-8 6-8 7 0s4 8 7 0', 'w') +
    dot(175, 16) +
    dot(175, 156) +
    dot(85, 86) +
    dot(265, 86);
  figures['bridge'] = figure(
    330,
    172,
    b,
    'No current in the detector: Z₁/Z₃ = Z₂/Z₄, which is the same as Z₁Z₄ = Z₂Z₃.',
  );
}

// Meter range
{
  const m = (x: number, y: number) =>
    `<circle class="part" cx="${x}" cy="${y}" r="15"/>` + text(x, y + 5, 'M', MIDDLE);
  const b =
    path('M10 40H40V26H58M88 26H130V40H156M40 40V74H68M104 74H130V40') +
    m(73, 26) +
    '<rect class="nside" x="68" y="66" width="36" height="16"/>' +
    text(86, 98, 'shunt', MIDDLE) +
    dot(40, 40) +
    dot(130, 40) +
    text(86, 120, 'ammeter', MIDDLE) +
    path('M190 40H212M252 40H284M314 40H336') +
    '<rect class="pside" x="212" y="32" width="40" height="16"/>' +
    m(299, 40) +
    text(232, 66, 'multiplier', MIDDLE) +
    text(262, 120, 'voltmeter', MIDDLE);
  figures['meter-range'] = figure(
    346,
    128,
    b,
    'A small resistor beside the meter, or a large one in front of it.',
  );
}

// CRT
{
  const b =
    path('M20 60H150L230 24H300C314 50 314 98 300 124H230L150 88H20Z', 'w') +
    path('M30 74H170C200 72 240 56 306 46', 'c1') +
    path('M34 64V84', 'c2') +
    path('M50 62V70M50 78V86M72 62H90M72 86H90') +
    path('M108 66H138M108 82H138', 'c2') +
    path('M156 62L176 54M156 86L176 94', 'w') +
    `<circle class="elec" cx="307" cy="46" r="4"/>` +
    text(34, 104, 'cathode', MIDDLE) +
    text(52, 52, 'grid', MIDDLE) +
    text(82, 118, 'focus', MIDDLE) +
    path('M82 108V90') +
    text(122, 52, 'Y plates', MIDDLE) +
    text(178, 112, 'X plates', MIDDLE) +
    text(268, 140, 'screen', MIDDLE);
  figures['crt'] = figure(
    330,
    148,
    b,
    'The electron beam is made, focused, then bent up and down (Y) and sideways (X).',
  );
}

// Lissajous
{
  const l = (cx: number, fy: number, ph: number) => {
    let d = '';
    for (let i = 0; i <= 120; i++) {
      const a = (i / 120) * 2 * Math.PI;
      d +=
        (i ? 'L' : 'M') +
        (cx + 34 * Math.sin(a)).toFixed(1) +
        ' ' +
        (52 - 34 * Math.sin(fy * a + ph)).toFixed(1);
    }
    return path(d, 'c1');
  };
  figures['lissajous'] = figure(
    345,
    122,
    l(46, 1, 0) +
      l(130, 1, Math.PI / 4) +
      l(214, 1, Math.PI / 2) +
      l(298, 2, 0) +
      text(46, 106, '0°', MIDDLE) +
      text(130, 106, '45°', MIDDLE) +
      text(214, 106, '90°', MIDDLE) +
      text(298, 106, 'fᵧ = 2fₓ', MIDDLE),
    'Equal frequencies with three phase differences, and one figure with a doubled vertical frequency.',
  );
}

// ECG
{
  const beat = (x: number) =>
    `H${x + 14}C${x + 20} 84 ${x + 26} 84 ${x + 32} 96H${x + 44}L${x + 48} 102L${x + 56} 24L${x + 63} 114L${x + 68} 96H${x + 84}C${x + 92} 74 ${x + 104} 74 ${x + 112} 96`;
  const b =
    path('M14 96' + beat(14) + beat(160) + 'H332', 'c2') +
    text(37, 78, 'P', MIDDLE) +
    text(56, 112, 'Q', MIDDLE) +
    text(82, 30, 'R', MIDDLE) +
    text(84, 124, 'S', MIDDLE) +
    text(112, 72, 'T', MIDDLE) +
    path('M70 14V20M216 14V20M70 14H216') +
    text(143, 10, 'RR = one beat', MIDDLE);
  figures['ecg'] = figure(345, 132, b, 'P: atria work. QRS: ventricles work. T: ventricles recover.');
}

// Micromachining
{
  const b =
    '<path class="nside" d="M14 40H154V96H120L98 52H70L48 96H14Z"/>' +
    path('M48 96L70 52H98L120 96', 'w') +
    text(84, 32, 'thin membrane', MIDDLE) +
    text(84, 118, 'bulk: cut into the wafer', MIDDLE) +
    '<rect class="nside" x="190" y="70" width="140" height="26"/><path class="pside" d="M200 70V52H318V60H214V70Z"/>' +
    text(262, 46, 'free beam', MIDDLE) +
    path('M232 66H312', 'dash') +
    text(260, 118, 'surface: build on top,', MIDDLE) +
    text(260, 132, 'then remove what is below', MIDDLE);
  figures['micromachining'] = figure(345, 140, b, 'Two ways of making moving parts from silicon.');
}
