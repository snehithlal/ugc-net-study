// Diagrams are drawn by code so they stay sharp, follow dark mode and are easy to edit.
const fig = (w, h, body, caption) => `<figure class="fig"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${caption.replace(/"/g, '')}">${body}</svg><figcaption>${caption}</figcaption></figure>`;
const sub = (s) => String(s).replace(/([VR])_(\w+)/g, '$1<tspan dy="3" font-size="9">$2</tspan><tspan dy="-3">\u200b</tspan>');
const t = (x, y, s, o = '') => `<text x="${x}" y="${y}" ${o}>${sub(s)}</text>`;
const mid = 'text-anchor="middle"';
const ln = (d, c = 'w') => `<path class="${c}" d="${d}"/>`;
const res = (x, y, name, v) => v // vertical or horizontal resistor box
  ? `<rect class="part" x="${x - 9}" y="${y}" width="18" height="44"/>${t(x + 15, y + 27, name)}`
  : `<rect class="part" x="${x}" y="${y - 9}" width="50" height="18"/>${t(x + 25, y - 15, name, mid)}`;
const dot = (x, y) => `<circle class="dot" cx="${x}" cy="${y}" r="3.2"/>`;
const gnd = (x, y) => ln(`M${x} ${y}v8M${x - 9} ${y + 8}h18M${x - 6} ${y + 12}h12M${x - 3} ${y + 16}h6`);
const src = (x, y, name) => `<circle class="part" cx="${x}" cy="${y}" r="16"/>${t(x, y - 1, '+', mid)}${t(x, y + 12, '−', mid)}${t(x - 22, y + 4, name, 'text-anchor="end"')}`;
function curve(f, x0, x1, map, n = 240) {
  let d = '';
  for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, [a, b] = map(x, f(x)); d += (i ? 'L' : 'M') + a.toFixed(1) + ' ' + b.toFixed(1); }
  return d;
}
const amp = (x, y) => `<path class="part" d="M${x} ${y - 38}V${y + 38}L${x + 66} ${y}Z"/>${t(x + 7, y - 15, '−')}${t(x + 7, y + 24, '+')}`;

export const figures = {};

{ // PN junction
  let b = '<rect class="pside" x="20" y="40" width="130" height="90"/><rect class="dep1" x="150" y="40" width="40" height="90"/><rect class="dep2" x="190" y="40" width="40" height="90"/><rect class="nside" x="230" y="40" width="130" height="90"/>';
  for (const x of [42, 76, 110, 134]) for (const y of [62, 88, 114]) b += `<circle class="hole" cx="${x}" cy="${y}" r="5"/>`;
  for (const x of [246, 270, 304, 338]) for (const y of [62, 88, 114]) b += `<circle class="elec" cx="${x}" cy="${y}" r="5"/>`;
  for (const y of [66, 92, 118]) b += t(170, y, '−', mid) + t(210, y, '+', mid);
  b += t(85, 30, 'P side (holes)', mid) + t(295, 30, 'N side (electrons)', mid) + t(190, 30, 'depletion', mid) + ln('M228 146H156M165 140L156 146L165 152', 'arrow') + t(190, 166, 'built-in field, N to P', mid);
  figures['pn-structure'] = fig(380, 176, b, 'Near the junction the moving charges are gone. Only fixed ions stay behind, and their field stops more carriers from crossing.');
}
{ // Diode curve
  const m = (x, y) => [190 + x * 150, 120 - y * 9];
  const b = ln('M20 120H360M190 16V214') + ln(curve((v) => Math.min(11, 2e-6 * (Math.exp(v / 0.05) - 1)), 0, 0.775, m), 'c1') + ln('M190 122H62Q50 123 49 212', 'c2')
    + t(352, 138, 'V', mid) + t(178, 26, 'I') + t(302, 138, '0.7 V', mid) + t(262, 60, 'forward', 'text-anchor="end"') + t(120, 112, 'tiny leakage', mid) + t(60, 200, 'breakdown');
  figures['diode-iv'] = fig(380, 224, b, 'Silicon diode curve (not to scale): almost nothing, then a sharp rise near 0.7 V. In reverse, only leakage flows until breakdown.');
}
{ // CMOS inverter VTC
  const VT = 1, D = 5;
  const f = (x) => { // equal-strength devices
    if (x <= VT) return D; if (x >= D - VT) return 0;
    if (x < 2.5) { const k = (x - VT) ** 2, a = D - x - VT; const u = a - Math.sqrt(Math.max(0, a * a - k)); return D - u; }
    if (x > 2.5) { const k = (D - x - VT) ** 2, a = x - VT; return a - Math.sqrt(Math.max(0, a * a - k)); }
    return 2.5; };
  const m = (x, y) => [50 + x * 56, 190 - y * 32];
  const b = ln('M50 14V190H346') + ln(curve(f, 0, 5, m, 500), 'c1') + ln('M190 190V110M50 110H190', 'dash') + t(190, 206, 'V_DD / 2', mid) + t(330, 206, 'V_in', mid) + t(44, 24, 'V_out', 'text-anchor="end"') + t(62, 52, 'output high:') + t(62, 68, 'pMOS on') + t(226, 160, 'output low:') + t(226, 176, 'nMOS on') + t(204, 104, 'both on, both saturated');
  figures['cmos-vtc'] = fig(380, 214, b, 'Inverter curve for two equally strong transistors. The switch happens at half the supply, and current flows only near the middle.');
}
{ // Inverter circuit
  const fet = (y, p, name) => ln(`M170 ${y}V${y + 44}M160 ${y + 6}V${y + 38}M170 ${y + 4}H200M170 ${y + 40}H200`) + (p ? `<circle class="part" cx="154" cy="${y + 22}" r="5"/>` + ln(`M149 ${y + 22}H110`) : ln(`M160 ${y + 22}H110`)) + t(212, y + 26, name);
  const b = ln('M200 14V34M200 70V104M200 140V160M110 52V122M110 87H70M200 87H280') + fet(30, true, 'pMOS') + fet(100, false, 'nMOS') + dot(110, 87) + dot(200, 87) + gnd(200, 158) + t(208, 18, 'V_DD') + t(64, 91, 'V_in', 'text-anchor="end"') + t(286, 91, 'V_out');
  figures['cmos-inverter'] = fig(340, 184, b, 'CMOS inverter. The pMOS pulls the output up, the nMOS pulls it down, and only one of them is on at rest.');
}
{ // Thevenin
  const b = `<rect class="part" x="20" y="34" width="110" height="96"/>${t(75, 78, 'any linear', mid)}${t(75, 94, 'circuit', mid)}` + ln('M130 50H172M130 114H172') + dot(172, 50) + dot(172, 114) + t(180, 54, 'A') + t(180, 118, 'B') + t(205, 86, '=', mid + ' class="big"') + ln('M260 66V50H282M332 50H372M260 98V114H372') + src(260, 82, 'V_TH') + res(282, 50, 'R_TH') + dot(372, 50) + dot(372, 114) + t(380, 54, 'A') + t(380, 118, 'B');
  figures.thevenin = fig(400, 140, b, 'Seen from terminals A and B, any mix of sources and resistors behaves like one source and one resistor.');
}
{ // Max power
  const m = (x, y) => [50 + x * 62, 180 - y * 560];
  const b = ln('M50 16V180H372') + ln(curve((x) => x / (1 + x) ** 2, 0, 5, m), 'c1') + ln('M112 180V40', 'dash') + t(112, 196, 'R_L = R_TH', mid) + t(364, 196, 'R_L', 'text-anchor="end"') + t(44, 26, 'P', 'text-anchor="end"') + t(122, 34, 'peak: V²/4R_TH');
  figures['max-power'] = fig(380, 206, b, 'Load power rises, peaks when the load equals the source resistance, then slowly falls.');
}
{ // Op-amp circuits
  const inv = ln('M30 82H60M110 82H200M160 82V30H190M240 30H300V97H266M300 97H330M200 112H180V130') + res(60, 82, 'R1') + res(190, 30, 'Rf') + amp(200, 97) + dot(160, 82) + dot(300, 97) + gnd(180, 130) + t(26, 86, 'V_in', 'text-anchor="end"') + t(336, 101, 'V_out') + t(118, 104, 'virtual ground');
  figures['opamp-inverting'] = fig(380, 154, `<g transform="translate(20 0)">${inv}</g>`, 'Inverting amplifier: gain is −Rf/R1. The − input sits at 0 V although it is not wired to ground.');
  const non = ln('M200 66H130M150 66V30H190M240 30H300V81H266M300 81H330M80 66H60V80M110 96H200') + res(80, 66, 'R1') + res(190, 30, 'Rf') + amp(200, 81) + dot(150, 66) + dot(300, 81) + gnd(60, 80) + t(104, 100, 'V_in', 'text-anchor="end"') + t(336, 85, 'V_out');
  figures['opamp-noninverting'] = fig(380, 130, non, 'Non-inverting amplifier: gain is 1 + Rf/R1. The signal goes straight into the + input.');
}
{ // Ripple counter waves
  const row = (y, per, name) => { let d = `M70 ${y}`, x = 70, hi = 0; while (x < 350) { x = Math.min(350, x + per / 2); d += `H${x}`; if (x < 350) { hi ^= 1; d += `V${y - hi * 20}`; } } return ln(d, 'c1') + t(62, y - 5, name, 'text-anchor="end"'); };
  figures['counter-waves'] = fig(380, 166, row(36, 35, 'clock') + row(74, 70, 'Q0 ÷2') + row(112, 140, 'Q1 ÷4') + row(150, 280, 'Q2 ÷8'), 'Each flip-flop toggles at half the rate of the one before it. Three flip-flops divide the clock by 8.');
}
{ // 8086 address
  const box = (x, y, w, s, c) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="30"/>` + t(x + w / 2, y + 20, s, mid);
  let b = t(20, 40, 'segment') + t(20, 80, 'offset') + t(20, 136, 'physical');
  '1234'.split('').forEach((c, i) => b += box(110 + i * 44, 20, 40, c, 'pside')); b += box(286, 20, 40, '0', 'dep1') + t(334, 40, '×10H');
  '0022'.split('').forEach((c, i) => b += box(154 + i * 44, 60, 40, c, 'nside')); b += ln('M100 104H330') + t(90, 86, '+');
  '12362'.split('').forEach((c, i) => b += box(110 + i * 44, 116, 40, c, 'part'));
  figures['segment-offset'] = fig(380, 156, b, '1234H : 0022H. Put a zero after the segment, then add the offset. The answer is 12362H, a 20-bit address.');
}
{ // Standing wave
  const m = (x, y) => [40 + x * 300, 150 - y * 60], W = 4 * Math.PI;
  const env = (g) => (x) => Math.sqrt(1 + g * g + 2 * g * Math.cos(W * (1 - x)));
  const b = ln('M40 16V150H352') + ln(curve(env(0), 0, 1, m), 'dash') + ln(curve(env(0.5), 0, 1, m), 'c1') + ln(curve(env(1), 0, 1, m), 'c2') + t(346, 168, 'load', mid) + t(40, 168, 'towards source') + t(34, 26, '|V|', 'text-anchor="end"') + t(60, 14, '') + ln('M60 184h20', 'dash') + t(84, 188, 'matched') + ln('M160 184h20', 'c1') + t(184, 188, 'VSWR 3') + ln('M250 184h20', 'c2') + t(274, 188, 'open end');
  figures['standing-wave'] = fig(380, 198, b, 'Voltage along one wavelength of line. Matched: flat. Mismatched: hills and valleys that repeat every half wavelength.');
}
{ // AM and FM
  const W = 2 * Math.PI, m = (y0, a) => (x, y) => [40 + x * 330, y0 - y * a];
  const msg = (x) => Math.sin(W * 2 * x);
  let b = ln(curve(msg, 0, 1, m(28, 16)), 'c2') + ln(curve((x) => (1 + 0.6 * msg(x)) * Math.sin(W * 36 * x), 0, 1, m(96, 22), 1400), 'c1') + ln(curve((x) => 1 + 0.6 * msg(x), 0, 1, m(96, 22)), 'dash') + ln(curve((x) => Math.sin(W * 30 * x - 7 * Math.cos(W * 2 * x)), 0, 1, m(174, 20), 1400), 'c1');
  b += t(0, 32, 'voice') + t(4, 100, 'AM') + t(4, 178, 'FM');
  figures['am-fm-waves'] = fig(380, 202, b, 'Same message, two ways. AM changes the height of the carrier. FM keeps the height and squeezes or stretches the spacing.');
}
{ // Step responses
  const m = (ox) => (x, y) => [ox + x * 100, 86 - y * 30];
  const p = (ox, f, name, c) => ln(`M${ox} 16V116H${ox + 106}`) + ln(curve(f, 0, 1, m(ox)), c) + t(ox + 52, 134, name, mid);
  const b = p(20, (x) => 1 - Math.exp(-6 * x) * Math.cos(20 * x), 'stable: settles', 'c1') + p(144, (x) => 1 - Math.cos(20 * x), 'marginal: swings', 'c1') + p(268, (x) => 1 - Math.exp(1.0 * x) * Math.cos(20 * x) * 0.6, 'unstable: grows', 'c2');
  figures['stability-types'] = fig(384, 144, b, 'Poles on the left settle, poles on the imaginary axis keep swinging, poles on the right run away.');
}
{ // Bridge
  const arm = (x1, y1, x2, y2, n, dx, dy) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return ln(`M${x1} ${y1}L${x2} ${y2}`) + `<rect class="part" x="${mx - 21}" y="${my - 8}" width="42" height="16" transform="rotate(${a} ${mx} ${my})"/>` + t(mx + dx, my + dy, n, mid); };
  const b = arm(210, 20, 130, 95, 'R1', -20, -12) + arm(210, 20, 290, 95, 'R3', 20, -12) + arm(130, 95, 210, 170, 'R2', -20, 22) + arm(290, 95, 210, 170, 'R4 (gauge)', 42, 22) + dot(130, 95) + dot(290, 95) + `<circle class="part" cx="210" cy="95" r="15"/>` + t(210, 100, 'V', mid) + ln('M130 95H195M225 95H290M210 20H50V79M50 111V170H210') + src(50, 95, 'E');
  figures.bridge = fig(380, 186, b, 'Wheatstone bridge. When R1/R2 equals R3/R4 the meter reads zero. A tiny change in the gauge upsets the balance.');
}
{ // Teaching levels
  const st = (x, y, w, a, b2) => `<rect class="part" x="${x}" y="${y}" width="${w}" height="${150 - y}"/>` + t(x + w / 2, y + 22, a, mid) + t(x + w / 2, y + 40, b2, mid + ' class="sm"');
  figures['teaching-levels'] = fig(384, 160, st(10, 100, 116, 'Memory', 'recall facts') + st(130, 60, 116, 'Understanding', 'see the meaning') + st(250, 20, 124, 'Reflective', 'question and solve'), 'Each level stands on the one below it. The learner does more of the thinking at every step up.');
}

{ // Capacitor charging
  const map = (x, y) => [40 + x * 58, 160 - y * 1.25], T = [1, 2, 3, 4, 5], v = (x) => 100 * (1 - Math.exp(-x));
  let b = ln('M40 20V160H345') + ln('M40 35H340', 'dash') + ln(curve(v, 0, 5.1, map), 'c1');
  for (const x of T) b += dot(...map(x, v(x))) + t(40 + x * 58, 176, `${x}τ`, mid);
  b += t(103, 74, '63%') + t(162, 45, '86%') + t(46, 28, 'full voltage') + t(300, 196, 'time', mid);
  figures['rc-charge'] = fig(360, 200, b, 'A capacitor filling through a resistor. It gets 63% of the way in each time constant.');
}

{ // Energy bands of three materials
  const col = (x, name, vy, cy, note) => `<rect class="nside" x="${x}" y="20" width="84" height="${cy - 20}"/><rect class="pside" x="${x}" y="${vy}" width="84" height="${170 - vy}"/>` + t(x + 42, 188, name, mid) + t(x + 42, 204, note, mid + ' class="sm"');
  let b = col(20, 'conductor', 90, 90, 'bands meet') + col(138, 'semiconductor', 112, 78, 'small gap') + col(256, 'insulator', 134, 50, 'large gap');
  b += t(180, 99, 'gap', mid) + t(298, 96, 'gap', mid) + t(298, 38, 'conduction', mid) + t(298, 156, 'valence', mid);
  figures.bands = fig(360, 210, b, 'Upper band: conduction. Lower band: valence. The gap decides how easily electrons can jump.');
}

{ // Position of the Fermi level
  const col = (x, name, y) => ln(`M${x} 30h84`, 'c1') + ln(`M${x} 150h84`, 'c1') + ln(`M${x} 90h84`, 'dash') + ln(`M${x} ${y}h84`, 'c2') + t(x + 42, 172, name, mid) + t(x + 42, y - 6, 'E<tspan dy="3" font-size="9">F</tspan>', mid);
  figures['fermi-pos'] = fig(360, 180, col(30, 'p-type', 132) + col(140, 'intrinsic', 90) + col(250, 'n-type', 48) + t(26, 34, 'Ec', 'text-anchor="end" class="sm"') + t(26, 154, 'Ev', 'text-anchor="end" class="sm"'), 'The Fermi level (orange) moves towards the band that has more carriers.');
}

{ // Zener regulator
  let b = src(40, 100, 'V_in') + ln('M40 84V40H80M130 40H320M40 116V160H320M200 40V76M200 112V160M290 40V78M290 122V160') + res(80, 40, 'R_S') + res(290, 78, 'R_L', 1) + dot(200, 40) + dot(200, 160);
  b += '<path class="part" d="M186 110h28l-14-24z"/>' + ln('M182 90l4-4h28l4-4') + t(222, 102, 'V_Z');
  figures['zener-reg'] = fig(350, 176, b, 'The Zener is reversed and parallel with the load, so the load always gets the Zener voltage.');
}
{ // Tunnel diode curve
  const F = (v) => 9.5 * (v / 0.07) * Math.exp(1 - v / 0.07) + 0.55 + 2e-7 * Math.exp(v / 0.028) - 0.55 * Math.exp(-v / 0.03);
  const map = (x, y) => [40 + x * 560, 160 - y * 12.5];
  let b = ln('M40 15V160H345') + ln(curve(F, 0, 0.5, map), 'c2') + dot(...map(0.075, F(0.075))) + dot(...map(0.36, F(0.36)));
  b += t(88, 26, 'peak') + t(236, 142, 'valley', mid) + t(168, 78, 'current falls') + t(300, 178, 'voltage', mid) + t(46, 14, 'current');
  figures['tunnel-iv'] = fig(360, 184, b, 'Between the peak and the valley, more voltage gives less current: negative resistance.');
}
{ // Schottky band diagram
  let b = '<rect class="nside" x="20" y="96" width="120" height="70"/>' + ln('M20 96H140') + ln('M140 46C175 72 200 78 330 78', 'c1') + ln('M140 128C175 154 200 160 330 160', 'c1') + ln('M140 96H330', 'dash') + ln('M140 46V166');
  b += t(80, 88, 'metal', mid) + t(270, 70, 'conduction band', mid) + t(270, 176, 'valence band', mid) + t(300, 92, 'E<tspan dy="3" font-size="9">F</tspan>') + t(132, 70, 'barrier', 'text-anchor="end"') + ln('M136 50V94', 'arrow');
  figures.schottky = fig(350, 184, b, 'Metal on n-type material with a larger metal work function: the bands bend up and make a barrier.');
}
{ // JFET drain curves
  const map = (x, y) => [40 + x * 27, 160 - y * 15]; let b = ln('M40 15V160H345');
  for (const [vg, i] of [[0, 8], [-1, 4.5], [-2, 2], [-3, 0.5]]) { const vs = vg + 4, F = (v) => (v < vs ? i * (1 - (1 - v / vs) ** 2) : i * (1 + (v - vs) * 0.004)); b += ln(curve(F, 0, 10.5, map), 'c1') + t(322, map(0, i)[1] - 6, `${vg} V`.replace('-', '−'), 'text-anchor="end"'); }
  b += t(75, 30, 'ohmic', mid) + t(210, 30, 'saturation', mid) + t(300, 178, 'V<tspan dy="3" font-size="9">DS</tspan>', mid) + t(46, 14, 'I<tspan dy="3" font-size="9">D</tspan>');
  figures['jfet-curve'] = fig(360, 184, b, 'Each curve is one gate voltage. More negative gate voltage gives less current.');
}

{ // MOSFET output curves
  const map = (x, y) => [40 + x * 44, 160 - y * 14]; let b = ln('M40 15V160H345');
  for (const o of [1, 2, 3, 4]) { const F = (v) => 1.1 * (v < o ? o * v - v * v / 2 : o * o / 2 * (1 + (v - o) * 0.02)); b += ln(curve(F, 0, 6.6, map), 'c1') + t(338, map(0, F(6.6))[1] - 5, `V<tspan dy="3" font-size="9">ov</tspan><tspan dy="-3"> = ${o} V</tspan>`, 'text-anchor="end"'); }
  b += ln(curve((v) => 1.1 * v * v / 2, 0, 4.15, map), 'dash') + t(66, 34, 'triode') + t(190, 178, 'V<tspan dy="3" font-size="9">DS</tspan>', mid) + t(46, 14, 'I<tspan dy="3" font-size="9">D</tspan>');
  figures['mos-curve'] = fig(360, 184, b, 'The dashed line joins the points where triode ends and saturation begins.');
}
{ // Density of states
  const box = (x, name, d) => ln(`M${x} 20V130h76`) + ln(d(x), 'c1') + t(x + 38, 148, name, mid);
  const b = box(10, 'bulk (3D)', (x) => curve((e) => Math.sqrt(e), 0, 1, (e, y) => [x + e * 74, 130 - y * 95]))
    + box(98, 'well (2D)', (x) => `M${x} 130h12v-30h22v-30h22v-30h18`) + box(186, 'wire (1D)', (x) => [10, 34, 58].map((o) => `M${x + o} 130V34C${x + o + 3} 100 ${x + o + 10} 112 ${x + o + 18} 116`).join('')) + box(274, 'dot (0D)', (x) => [14, 38, 62].map((o) => `M${x + o} 130V34`).join(''));
  figures.dos = fig(360, 158, b, 'Density of states against energy. Each lost direction makes the picture sharper.');
}
{ // Solar cell curve
  const F = (v) => 3.5 * (1 - (Math.exp(v / 0.04) - 1) / (Math.exp(0.6 / 0.04) - 1)), map = (x, y) => [44 + x * 420, 160 - y * 34], m = map(0.505, F(0.505));
  const b = ln('M44 15V160H345') + ln(curve(F, 0, 0.6, map), 'c1') + `<rect class="part" style="opacity:.55" x="44" y="${m[1]}" width="${m[0] - 44}" height="${160 - m[1]}"/>` + dot(...m) + t(m[0] + 8, m[1] - 8, 'best point') + t(50, 34, 'I<tspan dy="3" font-size="9">sc</tspan>') + t(296, 176, 'V<tspan dy="3" font-size="9">oc</tspan>', mid) + t(150, 110, 'largest power box', mid);
  figures['solar-iv'] = fig(360, 184, b, 'The shaded box is the maximum power. Fill factor compares it with the full box.');
}

{ // Twisted nematic LCD
  const plate = (x, n, v) => `<rect class="part" x="${x}" y="24" width="12" height="90"/>` + (v ? [36, 52, 68, 84, 100] : [30]).map((y) => (v ? ln(`M${x + 2} ${y}h8`) : ln(`M${x + 6} 30v78`))).join('') + t(x + 6, 130, n, mid + ' class="sm"');
  const mol = (x, y, w, h) => `<ellipse class="nside" cx="${x}" cy="${y}" rx="${w}" ry="${h}"/>`;
  let b = t(80, 14, 'no voltage: bright', mid) + plate(14, 'polariser', 0) + plate(134, 'polariser', 1) + [[44, 2.5, 13], [62, 6, 11], [80, 9, 9], [98, 11, 6], [116, 13, 2.5]].map(([x, w, h]) => mol(x, 69, w / 1.5, h)).join('') + ln('M0 69h12M148 69h22', 'arrow');
  b += t(280, 14, 'voltage on: dark', mid) + plate(204, 'polariser', 0) + plate(324, 'polariser', 1) + [234, 252, 270, 288, 306].map((x) => mol(x, 69, 8, 2.5)).join('') + ln('M190 69h12', 'arrow');
  figures.lcd = fig(360, 140, b, 'Without voltage the molecules twist the light by 90° and it passes. With voltage they stop twisting it, and it is blocked.');
}

{ // Czochralski puller
  let b = ln('M120 60V170Q120 188 140 188H220Q240 188 240 170V60') + '<path class="pside" d="M126 104h108v64q0 14 -16 14h-76q-16 0 -16 -14z"/>' + '<path class="nside" d="M176 34h8v14l22 14v46h-52V62l22-14z"/>' + ln('M180 8V34') + ln('M198 22V6M192 12l6-6 6 6', 'arrow');
  b += t(214, 14, 'pull up slowly') + t(214, 44, 'seed') + t(214, 82, 'single crystal') + t(180, 150, 'melted silicon', mid) + t(252, 130, 'quartz') + t(252, 145, 'crucible') + [70, 100, 130, 160].map((y) => `<circle class="hole" cx="102" cy="${y}" r="5"/>`).join('') + t(88, 118, 'heater', 'text-anchor="end"');
  figures.cz = fig(360, 200, b, 'Czochralski growth. The seed is pulled up while the crystal and the crucible turn in opposite directions.');
}
{ // Photolithography
  const base = (x, top) => `<rect class="part" x="${x}" y="110" width="96" height="34"/><rect class="nside" x="${x}" y="98" width="96" height="12"/>` + top;
  let b = base(10, '<rect class="pside" x="10" y="86" width="96" height="12"/>') + ln('M10 58h32M74 58h32') + [50, 58, 66].map((x) => ln(`M${x} 36V80`, 'arrow')).join('') + t(58, 28, 'UV light', mid) + t(58, 162, '1. expose', mid);
  b += base(132, '<rect class="pside" x="132" y="86" width="32" height="12"/><rect class="pside" x="196" y="86" width="32" height="12"/>') + t(180, 76, 'positive resist', mid) + t(180, 162, '2. develop', mid);
  b += `<rect class="part" x="254" y="110" width="96" height="34"/><rect class="nside" x="254" y="98" width="32" height="12"/><rect class="nside" x="318" y="98" width="32" height="12"/>` + t(302, 88, 'window in oxide', mid) + t(302, 162, '3. etch, strip', mid);
  figures.litho = fig(360, 170, b, 'With positive resist, the part that sees light washes away. Then the oxide below is etched.');
}

{ // LOCOS and STI
  let b = '<rect class="part" x="10" y="70" width="160" height="60"/><path class="nside" d="M10 52H52C66 56 74 66 92 70 74 74 66 86 52 90H10zM170 52H140C130 56 122 66 108 70 122 74 130 86 140 90H170z"/><rect class="pside" x="78" y="56" width="44" height="10"/>';
  b += t(100, 46, 'nitride', mid) + t(90, 150, 'LOCOS: bird’s beak', mid) + t(90, 112, 'silicon', mid);
  b += '<rect class="part" x="190" y="60" width="160" height="70"/><path class="nside" d="M214 60h26l-4 46h-18zM300 60h26l-4 46h-18z"/>' + t(270, 150, 'STI: straight trenches', mid) + t(270, 90, 'device', mid) + t(227, 50, 'oxide', mid) + t(313, 50, 'oxide', mid);
  figures['locos-sti'] = fig(360, 160, b, 'LOCOS oxide creeps sideways under the nitride. A trench does not, so devices can sit closer.');
}

{ // CCD charge transfer
  const row = (y, h, label, q) => { let r = `<rect class="part" x="40" y="${y}" width="240" height="6"/>`, d = `M40 ${y + 14}`; h.forEach((v, i) => { r += `<rect class="pside" x="${46 + i * 80}" y="${y - 8}" width="68" height="8"/>`; d += `V${y + 14 + v}H${120 + i * 80}`; }); d += `V${y + 14}`; q.forEach(([i, a]) => { r += `<rect class="nside" x="${41 + i * 80}" y="${y + 14 + h[i] - a}" width="79" height="${a}"/>`; }); return r + ln(d) + t(290, y + 24, label); };
  const b = [0, 1, 2].map((i) => t(80 + i * 80, 12, `gate ${i + 1}`, mid)).join('') + row(26, [34, 6, 6], '1. stored', [[0, 22]]) + row(92, [34, 34, 6], '2. shared', [[0, 11], [1, 11]]) + row(158, [6, 34, 6], '3. moved', [[1, 22]]);
  figures.ccd = fig(360, 214, b, 'Open the next well, then close the first. The packet of electrons (blue) moves one step to the right.');
}
{ // CMOS inverter stick diagram
  const L = (d, c, w = 5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  let b = L('M60 24H300', '#2b7bea') + L('M60 176H300', '#2b7bea') + L('M100 66H250', '#d8a800') + L('M100 134H250', '#1f9d4d') + L('M175 46V154', '#e0342b') + L('M120 24V66M120 134V176M230 66V134M230 100H300', '#2b7bea') + L('M95 100H175', '#e0342b') + '<path d="M190 100H222" class="dash"/>';
  b += [[120, 66], [120, 134], [230, 66], [230, 134], [120, 24], [120, 176]].map(([x, y]) => dot(x, y)).join('') + t(54, 28, 'VDD', 'text-anchor="end"') + t(54, 180, 'GND', 'text-anchor="end"') + t(88, 104, 'in', 'text-anchor="end"') + t(306, 104, 'out') + t(182, 58, 'pMOS') + t(182, 152, 'nMOS');
  figures.stick = fig(360, 192, b, 'Stick diagram of a CMOS inverter. Red gate over yellow makes the pMOS; red over green makes the nMOS.');
}

{ // Node with three resistors
  const b = src(40, 100, '12 V') + ln('M40 84V40H90M140 40H300M40 116V160H300M200 40V78M200 122V160M300 40V78M300 122V160') + res(90, 40, '2 Ω') + res(200, 78, '4 Ω', 1) + res(300, 78, '4 Ω', 1) + dot(200, 40) + dot(200, 160) + t(200, 28, 'V = ?', mid) + gnd(120, 160);
  figures['two-node'] = fig(360, 186, b, 'One unknown node. Write the three currents that leave it and add them to zero.');
}
{ // Graph, tree and co-tree
  const P = [[20, 80], [65, 20], [110, 80], [65, 140]], E = [[0, 1], [1, 2], [2, 3], [3, 0], [1, 3], [0, 2]];
  const draw = (o, tw, name) => E.map(([a, c], i) => ln(`M${P[a][0] + o} ${P[a][1]}L${P[c][0] + o} ${P[c][1]}`, !tw ? 'w' : tw.includes(i) ? 'c1' : 'dash')).join('') + P.map(([x, y]) => dot(x + o, y)).join('') + t(65 + o, 168, name, mid);
  figures['graph-tree'] = fig(360, 176, draw(0, null, 'graph') + draw(118, [0, 1, 2], 'one tree') + draw(236, [0, 4, 1], 'another tree'), 'Blue lines are twigs. Dashed lines are links. One graph has many trees.');
}

{ // Building a square wave
  const map = (x, y) => [20 + x * 26, 88 - y * 52], sum = (n) => (x) => { let y = 0; for (let k = 1; k <= n; k += 2) y += 4 / Math.PI * Math.sin(k * x) / k; return y; };
  const b = ln('M20 88H350') + ln(curve(sum(1), 0, 12.57, map), 'dash') + ln(curve(sum(5), 0, 12.57, map), 'c2') + ln(curve(sum(29), 0, 12.57, map, 700), 'c1') + t(26, 14, 'dashed: 1 sine') + t(130, 14, 'orange: 3 sines') + t(246, 14, 'blue: 15 sines');
  figures['square-build'] = fig(360, 162, b, 'Add more odd harmonics and the sum comes closer to a square wave. The small spikes at the edges stay.');
}
{ // Aliasing: 9 samples of a fast wave also fit a slow one
  const map = (x, y) => [20 + x * 320, 70 - y * 42], F = 7, S = 8;
  let b = ln('M20 70H346') + ln(curve((x) => Math.sin(2 * Math.PI * F * x), 0, 1, map, 600), 'w') + ln(curve((x) => -Math.sin(2 * Math.PI * (S - F) * x), 0, 1, map), 'c1');
  for (let k = 0; k <= S; k++) { const [x, y] = map(k / S, Math.sin(2 * Math.PI * F * k / S)); b += dot(x, y); }
  figures.aliasing = fig(360, 130, b, 'Seven fast waves, but only eight samples (dots). The slow blue wave passes through the same dots, so the computer believes it is the slow one.');
}
{ // s-plane to z-plane
  let b = '<rect class="nside" x="20" y="20" width="60" height="120" opacity=".7"/>' + ln('M20 80H150M80 16V146') + t(50, 84, 'stable', mid) + t(80, 160, 's-plane', mid) + ln('M166 80H200M193 74l7 6-7 6', 'arrow') + t(183, 66, 'z = e<tspan dy="-4" font-size="9">sT</tspan>', mid);
  b += '<circle class="nside" cx="280" cy="80" r="46" opacity=".7"/>' + ln('M220 80H345M280 16V146') + '<circle cx="280" cy="80" r="46" class="c1"/>' + t(280, 100, 'stable', mid) + t(330, 74, '1', mid) + t(280, 160, 'z-plane', mid);
  figures['s-to-z'] = fig(360, 168, b, 'The left half of the s-plane becomes the inside of the unit circle.');
}
{ // Damping
  const map = (x, y) => [40 + x * 21, 160 - y * 88], R = (z) => (x) => { if (z < 1) { const w = Math.sqrt(1 - z * z); return 1 - Math.exp(-z * x) * (Math.cos(w * x) + z / w * Math.sin(w * x)); } if (z === 1) return 1 - Math.exp(-x) * (1 + x); const r = Math.sqrt(z * z - 1), a = z - r, c = z + r; return 1 - (c * Math.exp(-a * x) - a * Math.exp(-c * x)) / (c - a); };
  const b = ln('M40 15V160H345') + ln('M40 72H345', 'dash') + ln(curve(R(0.2), 0, 14.5, map), 'c2') + ln(curve(R(1), 0, 14.5, map), 'c1') + ln(curve(R(2.5), 0, 14.5, map), 'w') + t(116, 20, 'underdamped') + t(148, 96, 'critical') + t(200, 116, 'overdamped') + t(300, 176, 'time', mid);
  figures.damping = fig(360, 184, b, 'Step response. Critical damping is the quickest way to settle without swinging past.');
}
{ // Series resonance
  const map = (x, y) => [40 + x * 145, 160 - y * 125], I = (q) => (x) => 1 / Math.sqrt(1 + q * q * (x - 1 / x) ** 2);
  const b = ln('M40 15V160H345') + ln(curve(I(12), 0.15, 2.05, map, 400), 'c1') + ln(curve(I(2), 0.15, 2.05, map, 400), 'c2') + ln('M185 30V160', 'dash') + t(185, 176, 'f<tspan dy="3" font-size="9">0</tspan>', mid) + t(206, 52, 'high Q: sharp') + t(262, 92, 'low Q: wide') + t(46, 14, 'current');
  figures.resonance = fig(360, 184, b, 'Current in a series RLC circuit. It is largest at the resonant frequency.');
}

{ // Two-port box
  const b = '<rect class="part" x="120" y="30" width="120" height="100"/>' + ln('M30 50H120M30 110H120M240 50H330M240 110H330') + ln('M62 50H92M84 44l8 6-8 6M298 50H268M276 44l-8 6 8 6', 'arrow') + t(76, 38, 'I<tspan dy="3" font-size="9">1</tspan>', mid) + t(284, 38, 'I<tspan dy="3" font-size="9">2</tspan>', mid) + t(40, 84, 'V<tspan dy="3" font-size="9">1</tspan>', mid) + t(320, 84, 'V<tspan dy="3" font-size="9">2</tspan>', mid) + t(40, 64, '+', mid) + t(40, 106, '−', mid) + t(320, 64, '+', mid) + t(320, 106, '−', mid) + t(180, 84, 'network', mid);
  figures['two-port-box'] = fig(360, 142, b, 'Both currents are drawn entering the box.');
}
{ // Bode plot of one pole
  const X = (d) => 50 + d * 72, M = (dB) => 24 + -dB * 1.9, P = (a) => 124 + -a * 0.72;
  const mag = (d) => -10 * Math.log10(1 + 10 ** (2 * (d - 2))), ph = (d) => -Math.atan(10 ** (d - 2)) * 180 / Math.PI;
  let b = ln('M50 14V100H345M50 116V196H345') + ln(`M${X(0)} ${M(0)}H${X(2)}L${X(3.95)} ${M(-39)}`, 'dash') + ln(curve(mag, 0, 3.95, (d, y) => [X(d), M(y)]), 'c1') + ln(curve(ph, 0, 3.95, (d, y) => [X(d), P(y)]), 'c2') + ln(`M${X(2)} 14V196`, 'dash');
  b += t(44, 28, '0 dB', 'text-anchor="end" class="sm"') + t(44, 100, '−40', 'text-anchor="end" class="sm"') + t(44, 128, '0°', 'text-anchor="end" class="sm"') + t(44, 192, '−90°', 'text-anchor="end" class="sm"') + t(X(2) + 6, 24, '3 dB below') + t(X(2) + 8, 154, '−45°') + t(286, 46, '−20 dB/decade', mid) + ['0.01', '0.1', '1', '10'].map((s, i) => t(X(i), 210, s, mid + ' class="sm"')).join('') + t(196, 224, 'frequency ÷ corner frequency', mid);
  figures['bode-one'] = fig(360, 230, b, 'One pole. The dashed ruler lines are close to the real curve everywhere except near the corner.');
}

{ // Power supply chain
  const w = (x, f0, n) => ln(curve(f0, 0, 1, (u, y) => [x + u * 58, 50 - y * 24], 160), 'c1') + ln(`M${x} 50h58`, 'dash') + t(x + 29, 96, n, mid);
  const s = (u) => Math.sin(u * 4 * Math.PI);
  let b = w(8, s, 'mains') + w(98, (u) => Math.abs(s(u)), 'rectified') + w(188, (u) => { const p = (u * 4 + 0.5) % 1; return p > 0.8 ? 0.72 + (p - 0.8) * 1.4 : 1 - p * 0.35; }, 'filtered') + w(278, () => 0.8, 'regulated');
  for (const x of [74, 164, 254]) b += ln(`M${x} 50h14m-6 -5l6 5-6 5`, 'arrow');
  figures['psu-chain'] = fig(345, 104, b, 'From mains to clean DC. Each block makes the line a little calmer.');
}
{ // Load line
  const map = (x, y) => [40 + x * 23, 160 - y * 21]; let b = ln('M40 12V160H345');
  [1.2, 2.4, 3.6, 4.8].forEach((i, k) => { b += ln(curve((v) => i * (1 - Math.exp(-v / 0.25)) * (1 + v * 0.006), 0, 12.6, map), 'w') + t(334, map(0, i)[1] - 7, `I<tspan dy="3" font-size="9">B${k + 1}</tspan>`, 'text-anchor="end"'); });
  const q = map(6, 3); b += ln(`M${map(0, 6).join(' ')}L${map(12, 0).join(' ')}`, 'c2') + dot(...q) + t(q[0] + 8, q[1] - 6, 'Q') + t(48, 34, 'V<tspan dy="3" font-size="9">CC</tspan><tspan dy="-3">/R</tspan><tspan dy="3" font-size="9">C</tspan>') + t(316, 176, 'V<tspan dy="3" font-size="9">CC</tspan>', mid) + t(170, 176, 'V<tspan dy="3" font-size="9">CE</tspan>', mid);
  figures['load-line'] = fig(360, 184, b, 'The load line joins cut-off and saturation. Rest at Q near its middle, so the signal can swing both ways.');
}
{ // Amplifier frequency response
  const F = (d) => -10 * Math.log10(1 + 10 ** (2 * (1.6 - d))) - 10 * Math.log10(1 + 10 ** (2 * (d - 5))), map = (d, y) => [40 + d * 46, 34 - y * 4];
  const b = ln('M40 14V160H345') + ln(curve(F, 0.2, 6.4, map), 'c1') + ln(`M${map(1.6, 0)[0]} 46V160M${map(5, 0)[0]} 46V160`, 'dash') + t(map(1.6, 0)[0], 176, 'f<tspan dy="3" font-size="9">L</tspan>', mid) + t(map(5, 0)[0], 176, 'f<tspan dy="3" font-size="9">H</tspan>', mid) + t(192, 24, 'mid band: steady gain', mid) + t(192, 104, 'bandwidth', mid) + ln('M124 110H262M130 105l-6 5 6 5M256 105l6 5-6 5') + t(44, 50, 'coupling') + t(44, 64, 'capacitors', 'class="sm"') + t(300, 50, 'internal') + t(300, 64, 'capacitance', 'class="sm"');
  figures['amp-response'] = fig(360, 184, b, 'Gain against frequency (log scale). At the two cut-off points the gain is 3 dB lower.');
}
{ // Feedback loop
  const b = '<circle class="part" cx="90" cy="50" r="13"/><rect class="part" x="150" y="30" width="70" height="40"/><rect class="part" x="150" y="105" width="70" height="36"/>' + t(185, 55, 'A', mid + ' class="big"') + t(185, 128, 'β', mid + ' class="big"') + ln('M20 50H77M103 50H150M220 50H330M280 50V123H220M150 123H90V63') + ln('M66 45l10 5-10 5M139 45l10 5-10 5M85 74l5-10 5 10') + t(72, 40, '+') + t(98, 78, '−') + t(20, 42, 'input') + t(330, 42, 'output', 'text-anchor="end"') + dot(280, 50);
  figures['feedback-loop'] = fig(350, 150, b, 'A part β of the output returns and is subtracted from the input.');
}

{ // Oscillator loop with growing wave
  let b = '<rect class="part" x="40" y="26" width="86" height="40"/><rect class="part" x="40" y="104" width="86" height="40"/>' + t(83, 50, 'amplifier A', mid) + t(83, 122, 'frequency', mid) + t(83, 135, 'network β', mid) + ln('M126 46H150V124H126M40 124H16V46H40M34 41l6 5-6 5M132 119l-6 5 6 5') + ln('M150 84H178M172 79l6 5-6 5');
  b += ln(curve((x) => Math.sin(x * 34) * Math.min(1, 0.03 * Math.exp(x * 7)), 0, 1, (x, y) => [190 + x * 160, 84 - y * 34], 420), 'c1') + t(222, 136, 'noise grows') + t(302, 136, 'steady');
  figures['osc-loop'] = fig(360, 152, b, 'No input is needed. Noise goes round the loop, grows, and settles when the loop gain is 1.');
}
{ // Schmitt trigger circuit and loop
  let b = amp(70, 62) + ln('M20 47H70M136 62H170M170 62V130H140M90 130H46V77H70') + res(90, 130, 'R_2') + ln('M46 130V136') + `<rect class="part" x="37" y="136" width="18" height="34"/>` + t(30, 156, 'R<tspan dy="3" font-size="9">1</tspan>', 'text-anchor="end"') + gnd(46, 170) + t(14, 42, 'input') + t(160, 54, 'output') + dot(46, 130) + dot(170, 62);
  b += ln('M210 100H345M278 30V170') + ln('M222 50H318V150H338', 'c1') + ln('M334 150H238V50', 'c1') + ln('M313 96l5 8 5-8M233 108l5-8 5 8', 'c1') + t(326, 114, 'V<tspan dy="3" font-size="9">UT</tspan>') + t(230, 114, 'V<tspan dy="3" font-size="9">LT</tspan>', 'text-anchor="end"') + t(286, 28, 'output') + t(345, 92, 'in', 'text-anchor="end"');
  figures.schmitt = fig(360, 194, b, 'Two switching levels make a loop. Between them, the output keeps its old value.');
}
{ // Instrumentation amplifier
  const A = (x, y, up) => `<path class="part" d="M${x} ${y - 24}V${y + 24}L${x + 42} ${y}Z"/>` + t(x + 5, y - 9, up ? '+' : '−') + t(x + 5, y + 16, up ? '−' : '+');
  const R = (x, y, n, v) => (v ? `<rect class="part" x="${x - 7}" y="${y}" width="14" height="30"/>${t(x + 12, y + 19, n)}` : `<rect class="part" x="${x}" y="${y - 7}" width="36" height="14"/>${t(x + 18, y - 11, n, mid)}`);
  let b = A(50, 34, 1) + A(50, 180) + ln('M14 25H50M14 189H50M50 43H40V68H104V34H92M104 34H150M50 171H40V146H104V180H92M104 180H150') + ln('M40 92V68M40 122V146') + R(40, 92, 'R_G', 1).replace(/[_]/g, '');
  b = A(50, 34, 1) + A(50, 180) + ln('M14 25H50M14 189H50M92 34H150M92 180H150M112 34V40M112 70V92M112 122V144M112 174V180M50 43H40V81H112M50 171H40V133H112') + `<rect class="part" x="105" y="40" width="14" height="30"/><rect class="part" x="105" y="92" width="14" height="30"/><rect class="part" x="105" y="144" width="14" height="30"/>` + t(124, 59, 'R') + t(124, 111, 'R<tspan dy="3" font-size="9">G</tspan>') + t(124, 163, 'R') + [[112, 34], [112, 81], [112, 133], [112, 180]].map(([x, y]) => dot(x, y)).join('');
  b += R(150, 34, 'R_2') + R(150, 180, 'R_2') + ln('M186 34H200V98H230M186 180H200V116H230') + A(230, 107) + ln('M200 34H218M254 34H300V107H272M300 107H340M200 180H218M254 180H270') + R(218, 34, 'R_3') + R(218, 180, 'R_3') + gnd(270, 180) + dot(200, 34) + dot(200, 180) + dot(300, 107) + t(14, 18, 'V<tspan dy="3" font-size="9">1</tspan>') + t(14, 204, 'V<tspan dy="3" font-size="9">2</tspan>') + t(340, 100, 'V<tspan dy="3" font-size="9">o</tspan>', 'text-anchor="end"');
  figures['in-amp'] = fig(350, 212, b, 'Two buffers take the weak signals. The third op-amp keeps only their difference.');
}
{ // 555 capacitor and output waveforms
  const X = (u) => 60 + u * 280; let d1 = `M${X(0)} 90`, d2 = `M${X(0)} 160`; const N = 3, on = 0.6;
  for (let k = 0; k < N; k++) for (let i = 0; i <= 40; i++) { const u = i / 40, x = X((k + u) / N), v = u < on ? 1 - (2 / 3) * Math.exp(-u / on * Math.LN2) : (2 / 3) * Math.exp(-(u - on) / (1 - on) * Math.LN2); d1 += `L${x.toFixed(1)} ${(110 - v * 90).toFixed(1)}`; d2 += `L${x.toFixed(1)} ${u < on ? 134 : 160}`; }
  const b = ln('M60 14V110H345M60 124V166H345') + ln(`M60 80H345M60 50H345`, 'dash') + ln(d1.replace('M60 90', `M${X(0)} 80`), 'c1') + ln(d2, 'c2') + t(54, 54, '⅔ Vcc', 'text-anchor="end"') + t(54, 84, '⅓ Vcc', 'text-anchor="end"') + t(54, 150, 'output', 'text-anchor="end"') + t(54, 24, 'capacitor', 'text-anchor="end"');
  figures['timer-555'] = fig(360, 174, b, 'Astable 555. The capacitor moves between one third and two thirds of the supply. Rising: output high. Falling: output low.');
}

{ // PLL loop
  const B = (x, y, a, c) => `<rect class="part" x="${x}" y="${y}" width="76" height="42"/>` + t(x + 38, y + (c ? 18 : 25), a, mid) + (c ? t(x + 38, y + 32, c, mid) : '');
  const b = B(60, 24, 'phase', 'detector') + B(170, 24, 'low-pass', 'filter') + B(170, 104, 'VCO') + B(60, 104, '÷ N', '(optional)') + ln('M10 45H60M136 45H170M246 45H300V125H246M170 125H136M98 104V66M300 125H345') + ln('M54 40l6 5-6 5M164 40l6 5-6 5M252 120l-6 5 6 5M142 120l-6 5 6 5M93 72l5-6 5 6') + dot(300, 125) + t(10, 38, 'input') + t(306, 40, 'error') + t(306, 53, 'voltage') + t(345, 118, 'output', 'text-anchor="end"');
  figures['pll-loop'] = fig(360, 156, b, 'The loop moves the VCO until its phase follows the input. With a divider N, the output is N times the input.');
}
{ // Filter shapes
  const map = (x, y) => [40 + x * 122, 150 - y * 118], T = (n, x) => (Math.abs(x) <= 1 ? Math.cos(n * Math.acos(x)) : Math.cosh(n * Math.acosh(x)));
  const b = ln('M40 14V150H345') + ln(curve((x) => 1 / Math.sqrt(1 + x ** 8), 0, 2.4, map), 'c1') + ln(curve((x) => 1 / Math.sqrt(1 + 0.35 * T(4, x) ** 2), 0, 2.4, map, 500), 'c2') + ln(curve((x) => Math.exp(-0.347 * x * x), 0, 2.4, map), 'dash') + ln('M162 40V150', 'dash') + t(162, 166, 'f<tspan dy="3" font-size="9">c</tspan>', mid) + t(200, 34, 'blue: Butterworth') + t(200, 50, 'orange: Chebyshev') + t(200, 66, 'dashed: Bessel');
  figures['filter-shapes'] = fig(360, 174, b, 'Fourth-order low-pass shapes. Chebyshev cuts sharper but has ripple. Bessel is gentle but keeps pulse shapes.');
}
{ // V/F and back
  const B = (x, a, c) => `<rect class="part" x="${x}" y="30" width="66" height="42"/>` + t(x + 33, 48, a, mid) + t(x + 33, 62, c, mid);
  const p = (x, n, w, gap) => { let d = `M${x} 116`; for (let i = 0; i < n; i++) d += `h${gap}v-20h${w}v20`; return d + 'h6'; };
  const b = B(40, 'V/F', 'converter') + B(148, 'long', 'cable') + B(256, 'F/V', 'converter') + ln('M8 51H40M106 51H148M214 51H256M322 51H352M34 46l6 5-6 5M142 46l6 5-6 5M250 46l6 5-6 5') + ln(p(30, 5, 4, 14), 'c1') + ln(p(200, 11, 4, 7), 'c2') + t(76, 136, 'low voltage: few pulses', mid) + t(266, 136, 'high voltage: many pulses', mid) + t(8, 42, 'volts') + t(352, 42, 'volts', 'text-anchor="end"');
  figures['vf-chain'] = fig(360, 146, b, 'The information is in the number of pulses, not in their height.');
}

{ // Noise margins
  const col = (x, a, name) => `<rect class="part" x="${x}" y="20" width="76" height="150"/>` + a.map(([y0, y1, c]) => `<rect class="${c}" x="${x}" y="${y0}" width="76" height="${y1 - y0}"/>`).join('') + t(x + 38, 188, name, mid);
  let b = col(80, [[20, 58, 'nside'], [146, 170, 'pside']], 'output gives') + col(204, [[20, 80, 'nside'], [122, 170, 'pside']], 'input accepts');
  b += t(118, 42, 'high', mid) + t(118, 162, 'low', mid) + t(242, 52, 'high', mid) + t(242, 150, 'low', mid) + ln('M156 58H204M156 80H204M156 122H204M156 146H204', 'dash') + t(180, 73, 'NM<tspan dy="3" font-size="9">H</tspan>', mid) + t(180, 138, 'NM<tspan dy="3" font-size="9">L</tspan>', mid);
  b += t(74, 62, 'V<tspan dy="3" font-size="9">OH</tspan>', 'text-anchor="end"') + t(74, 150, 'V<tspan dy="3" font-size="9">OL</tspan>', 'text-anchor="end"') + t(286, 84, 'V<tspan dy="3" font-size="9">IH</tspan>') + t(286, 126, 'V<tspan dy="3" font-size="9">IL</tspan>');
  figures['noise-margin'] = fig(360, 196, b, 'The gaps between what the output gives and what the input accepts are the noise margins.');
}
{ // K-map
  const G = ['00', '01', '11', '10'], N = [[0, 1, 3, 2], [4, 5, 7, 6], [12, 13, 15, 14], [8, 9, 11, 10]], on = [0, 2, 8, 10, 5, 7, 13, 15]; let b = '';
  N.forEach((r, i) => r.forEach((n, j) => { const x = 110 + j * 44, y = 44 + i * 36; b += `<rect x="${x}" y="${y}" width="44" height="36" class="w" fill="none"/>` + t(x + 22, y + 24, on.includes(n) ? '1' : '0', mid) + t(x + 5, y + 11, n, 'class="sm" opacity=".6"'); }));
  G.forEach((s, i) => { b += t(132 + i * 44, 38, s, mid) + t(102, 67 + i * 36, s, 'text-anchor="end"'); });
  b += t(198, 18, 'CD', mid) + t(62, 120, 'AB', mid) + '<rect x="157" y="83" width="82" height="66" rx="12" class="c1"/>' + ln('M110 72H140Q148 72 148 64V44M242 44V64Q242 72 250 72H286M110 156H140Q148 156 148 164V188M242 188V164Q242 156 250 156H286', 'c2') + t(300, 120, 'BD', '') + t(300, 60, 'B′D′', '');
  figures.kmap = fig(360, 196, b, 'The four corners are neighbours (orange). The middle square (blue) is the other group.');
}
{ // 4-to-1 multiplexer
  let b = '<path class="part" d="M140 16L220 40V126L140 150Z"/>' + t(180, 88, 'MUX', mid);
  [0, 1, 2, 3].forEach((i) => { const y = 38 + i * 30; b += ln(`M80 ${y}H140`, i === 2 ? 'c2' : 'w') + t(74, y + 4, `I<tspan dy="3" font-size="9">${i}</tspan>`, 'text-anchor="end"') + t(146, y + 4, ['00', '01', '10', '11'][i], 'class="sm"'); });
  b += ln('M220 83H290', 'c2') + t(296, 87, 'Y') + ln('M166 142V172M194 134V172') + t(166, 186, 'S<tspan dy="3" font-size="9">1</tspan> = 1', mid) + t(206, 186, 'S<tspan dy="3" font-size="9">0</tspan> = 0', mid);
  figures.mux = fig(360, 194, b, 'With select lines 1 0, input number 2 reaches the output.');
}
{ // Shift register
  let b = ''; [0, 1, 2, 3].forEach((i) => { const x = 50 + i * 76; b += `<rect class="part" x="${x}" y="24" width="48" height="50"/>` + t(x + 8, 42, 'D') + t(x + 34, 42, 'Q') + ln(`M${x + 48} 38H${x + 76}M${x + 24} 74V96`) + t(x + 24, 64, ['1', '0', '1', '1'][i], mid + ' class="big"'); });
  b += ln('M12 38H50M44 33l6 5-6 5M12 96H302') + t(12, 30, 'in') + t(346, 30, 'out', 'text-anchor="end"') + t(12, 90, 'clock');
  figures['shift-reg'] = fig(360, 108, b, 'At each clock pulse, every bit moves one place to the right.');
}

{ // SRAM and DRAM cells
  let b = '<rect class="part" x="46" y="44" width="92" height="56"/>' + t(92, 68, '6 transistors', mid) + t(92, 84, '(flip-flop)', mid) + ln('M10 22H174M22 14V130M162 14V130M46 72H22M138 72H162') + t(92, 16, 'word line', mid) + t(92, 146, 'SRAM', mid) + t(16, 140, 'bit', 'class="sm"') + t(154, 140, 'bit', 'class="sm"');
  b += ln('M200 22H345M222 14V130M222 70H252M252 58V82M252 60H270M252 80H270M270 60V44M258 44H282') + ln('M264 22V44') + ln('M222 80H252M270 80V92M256 92H284M256 98H284M270 98V112') + gnd(270, 112) + t(292, 100, 'capacitor') + t(272, 146, 'DRAM', mid) + t(300, 16, 'word line', mid) + t(214, 140, 'bit', 'class="sm"');
  b = '<rect class="part" x="46" y="44" width="92" height="56"/>' + t(92, 68, '6 transistors', mid) + t(92, 84, '(flip-flop)', mid) + ln('M10 24H174M22 14V126M162 14V126M46 72H22M138 72H162M60 24V44M124 24V44') + t(92, 14, 'word line', mid) + t(92, 146, 'SRAM', mid);
  b += ln('M200 24H345M222 14V126M222 72H256V58M286 58V72H310V88M296 88H324M296 95H324M310 95V108') + ln('M252 54H290M254 47H288M271 47V24') + gnd(310, 108) + t(330, 95, 'C') + t(292, 44, '1 transistor') + t(300, 14, 'word line', mid) + t(262, 146, 'DRAM', mid);
  figures['ram-cells'] = fig(360, 154, b, 'SRAM holds the bit in a flip-flop. DRAM holds it as charge on one tiny capacitor, which leaks.');
}
{ // R-2R ladder
  let b = ''; const h = (x, n) => `<rect class="part" x="${x}" y="33" width="34" height="14"/>` + t(x + 17, 28, n, mid), v = (x, n, y = 58) => `<rect class="part" x="${x - 7}" y="${y}" width="14" height="32"/>` + t(x + 11, y + 20, n);
  b += ln('M40 40H290M40 40V58M40 90V104');
  [['LSB', 'b4'], ['', 'b3'], ['', 'b2'], ['MSB', 'b1']].forEach(([n, q], i) => { const x = 86 + i * 64; b += ln(`M${x} 40V58M${x} 90V112`) + v(x, '2R') + dot(x, 40) + t(x, 126, q, mid) + (n ? t(x, 141, n, mid + ' class="sm"') : ''); if (i < 3) b += h(x + 15, 'R'); });
  b += v(40, '2R') + gnd(40, 104) + ln('M278 40H330') + t(332, 32, 'output', 'text-anchor="end"');
  figures.r2r = fig(350, 148, b, 'An R-2R ladder needs only two resistor values, however many bits there are.');
}
{ // Moore state machine
  const c = (x, y, n) => `<circle class="part" cx="${x}" cy="${y}" r="26"/>` + t(x, y - 1, n, mid) ;
  let b = c(60, 70, '₹0') + c(180, 70, '₹10') + c(300, 70, '₹20') + t(60, 84, 'wait', mid + ' class="sm"') + t(180, 84, 'wait', mid + ' class="sm"') + t(300, 84, 'ticket', mid + ' class="sm"');
  b += ln('M86 62H152M146 57l6 5-6 5M206 62H272M266 57l6 5-6 5') + ln('M284 92C240 142 120 142 76 92M78 100l-2-8 8 2') + t(119, 54, 'coin', mid) + t(239, 54, 'coin', mid) + t(180, 146, 'next clock', mid);
  figures.fsm = fig(360, 154, b, 'The ticket machine as a state diagram. The output depends only on the state, so it is a Moore machine.');
}
{ // AND-OR arrays
  let b = '<rect class="part" x="110" y="20" width="76" height="96"/><rect class="part" x="226" y="20" width="76" height="96"/>' + t(148, 64, 'AND', mid) + t(148, 80, 'array', mid) + t(264, 64, 'OR', mid) + t(264, 80, 'array', mid);
  for (const y of [40, 68, 96]) b += ln(`M66 ${y}H110M186 ${y}H226M302 ${y}H336`);
  b += t(60, 72, 'inputs', 'text-anchor="end"') + t(206, 14, 'products', mid) + t(338, 14, 'outputs', 'text-anchor="end"') + t(148, 134, 'PAL, PLA: you choose', mid) + t(264, 134, 'PROM, PLA: you choose', mid + ' class="sm"');
  figures.pla = fig(360, 142, b, 'Every sum of products needs an AND array and an OR array. The devices differ in which one you can program.');
}
{ // HDL flow
  const S = ['write HDL', 'simulate', 'synthesise', 'place, route', 'load chip']; let b = '';
  S.forEach((s, i) => { const x = 4 + i * 71; b += `<rect class="part" x="${x}" y="20" width="62" height="36"/>` + t(x + 31, 42, s, mid + ' class="sm"') + (i < 4 ? ln(`M${x + 62} 38h9`) : ''); });
  b += ln('M106 56V74H35V56M31 62l4-6 4 6') + t(70, 88, 'fix and repeat', mid);
  figures['hdl-flow'] = fig(360, 96, b, 'From words to a working chip. Most time is spent in the first loop.');
}

{ // DMA handshake
  const B = (x, y, a) => `<rect class="part" x="${x}" y="${y}" width="84" height="40"/>` + t(x + 42, y + 24, a, mid);
  const b = B(10, 20, 'processor') + B(262, 20, 'DMA controller').replace('DMA controller', 'DMA') + B(10, 104, 'memory') + B(262, 104, 'device') + ln('M262 32H94M100 27l-6 5 6 5M94 48H262M256 43l6 5-6 5') + t(178, 27, '1. HOLD', mid) + t(178, 62, '2. HLDA: buses are yours', mid) + ln('M94 124H262M100 119l-6 5 6 5M256 119l6 5-6 5', 'c2') + t(178, 116, '3. data go directly', mid);
  figures['dma-flow'] = fig(360, 152, b, 'DMA. The processor steps aside and data move straight between memory and the device.');
}
{ // 8051 RAM map
  const R = (y, h, c, a, n) => `<rect class="${c}" x="110" y="${y}" width="130" height="${h}"/>` + t(104, y + 12, a, 'text-anchor="end" class="sm"') + t(175, y + h / 2 + 4, n, mid);
  const b = R(16, 34, 'dep1', '80H to FFH', 'SFR') + R(56, 44, 'part', '30H to 7FH', 'general, 80 bytes') + R(100, 26, 'nside', '20H to 2FH', '128 single bits') + R(126, 18, 'pside', '18H', 'bank 3') + R(144, 18, 'pside', '10H', 'bank 2') + R(162, 18, 'pside', '08H', 'bank 1') + R(180, 18, 'pside', '00H', 'bank 0') + t(248, 176, 'stack starts here', '') + t(248, 190, 'after reset', '');
  figures['ram-map'] = fig(360, 206, b, 'Internal memory of the 8051, from the lowest address at the bottom.');
}
{ // Addressing modes
  const cell = (x, y, s, w = 52) => `<rect class="part" x="${x}" y="${y}" width="${w}" height="24"/>` + t(x + w / 2, y + 16, s, mid);
  let b = t(10, 30, 'MOV A,#40H') + cell(120, 14, '40H') + t(182, 30, 'the number itself') + t(10, 74, 'MOV A,40H') + cell(196, 58, '55H') + ln('M88 70H196M190 65l6 5-6 5') + t(222, 98, 'RAM 40H', mid + ' class="sm"') + t(10, 134, 'MOV A,@R0') + cell(100, 118, '40H') + t(126, 156, 'R0', mid + ' class="sm"') + ln('M152 130H196M190 125l6 5-6 5') + cell(196, 118, '55H') + t(222, 156, 'RAM 40H', mid + ' class="sm"') + t(262, 74, 'look once') + t(262, 134, 'look twice');
  figures['addr-modes'] = fig(360, 164, b, 'Immediate, direct and register indirect. All that changes is where the data is found.');
}

{ // Timer overflow
  const b = ln('M40 20V130H345') + ln('M60 92L200 30V130L345 66', 'c1') + ln('M40 30H345', 'dash') + t(34, 34, 'FFFFH', 'text-anchor="end" class="sm"') + t(34, 134, '0000H', 'text-anchor="end" class="sm"') + dot(60, 92) + t(66, 108, 'you load EC78H') + t(206, 24, 'overflow: TF = 1') + ln('M60 146H200M66 141l-6 5 6 5M194 141l6 5-6 5') + t(130, 162, 'the delay you want', mid);
  figures['timer-count'] = fig(360, 170, b, 'The timer only counts up. Start it nearer to the top for a shorter delay.');
}
{ // Matrix keypad
  let b = ''; [0, 1, 2, 3].forEach((i) => { b += ln(`M60 ${30 + i * 32}H220`, i === 1 ? 'c2' : 'w') + t(52, 34 + i * 32, i === 1 ? 'row 2 = 0' : `row ${i + 1} = 1`, 'text-anchor="end" class="sm"') + ln(`M${88 + i * 36} 14V146`, i === 2 ? 'c1' : 'w') + t(88 + i * 36, 160, i === 2 ? '0' : '1', mid); });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) b += `<circle class="${r === 1 && c === 2 ? 'nside' : 'part'}" cx="${88 + c * 36}" cy="${30 + r * 32}" r="9"/>`;
  b += t(240, 62, 'this key is pressed') + t(240, 78, '(row 2, column 3)') + t(158, 176, 'columns are read here', mid);
  figures.keypad = fig(360, 184, b, 'Make one row 0 at a time and read the columns. A 0 in a column shows the pressed key.');
}
{ // Field lines
  let b = ''; for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6, c = Math.cos(a), s = Math.sin(a), X = (r) => (70 + r * c).toFixed(1) + ' ' + (75 + r * s).toFixed(1); b += ln(`M${X(15)}L${X(56)}`, 'c2'); }
  b += '<circle class="pside" cx="70" cy="75" r="14"/>' + t(70, 80, '+', mid) + `<circle cx="70" cy="75" r="36" class="dash"/>` + t(70, 148, 'point: 1/r²', mid);
  b += '<rect class="pside" x="176" y="20" width="8" height="110"/>' + [36, 58, 80, 102, 118].map((y) => ln(`M186 ${y}H222M174 ${y}H138`, 'c2')).join('') + t(180, 148, 'sheet: constant', mid);
  b += '<rect class="pside" x="268" y="20" width="8" height="110"/><rect class="nside" x="330" y="20" width="8" height="110"/>' + [36, 58, 80, 102, 118].map((y) => ln(`M278 ${y}H328M322 ${y - 4}l6 4-6 4`, 'c2')).join('') + t(303, 148, 'two plates: uniform', mid);
  figures['field-lines'] = fig(360, 158, b, 'Where lines spread out, the field becomes weaker. The dashed circle has the same potential everywhere.');
}
{ // Field of a wire
  const b = [22, 42, 62].map((r) => `<circle cx="100" cy="78" r="${r}" class="c1"/>`).join('') + ln('M118 65l4 9 5-8M138 60l4 9 5-8M157 55l4 9 6-8', 'c1') + '<circle class="part" cx="100" cy="78" r="9"/>' + '<circle class="dot" cx="100" cy="78" r="3"/>' + t(100, 158, 'current towards you', mid) + ln('M210 20V140H345') + ln(curve((x) => 1 / x, 0.42, 4, (x, y) => [210 + x * 33, 140 - y * 46]), 'c2') + t(216, 18, 'H') + t(345, 156, 'distance', 'text-anchor="end"') + t(262, 80, 'H = I/2πr');
  figures['wire-field'] = fig(360, 164, b, 'Field lines are circles round the wire. They get further apart, because H falls as 1/r.');
}

{ // Displacement current
  const b = ln('M20 80H140M220 80H340') + '<rect class="part" x="138" y="34" width="8" height="92"/><rect class="part" x="214" y="34" width="8" height="92"/>' + [50, 70, 90, 110].map((y) => ln(`M150 ${y}H208M202 ${y - 4}l6 4-6 4`, 'c1')).join('') + ln('M40 66H110M104 61l6 5-6 5M250 66H320M314 61l6 5-6 5', 'arrow') + t(76, 56, 'charges move', mid) + t(286, 56, 'charges move', mid) + t(180, 146, 'E grows: displacement current', mid) + t(180, 26, 'gap', mid);
  figures.displacement = fig(360, 154, b, 'No charge crosses the gap, but the growing field there acts exactly like the same current.');
}
{ // EM wave
  const P = (z, x, y) => [40 + z * 24 + y * 0.45, 86 - x + y * 0.42]; let e = '', h = '', eb = '', hb = '';
  for (let i = 0; i <= 200; i++) { const z = i / 200 * 11.5, s = Math.sin(z * 1.1); const a = P(z, s * 52, 0), c = P(z, 0, s * 60); e += (i ? 'L' : 'M') + a.map((q) => q.toFixed(1)).join(' '); h += (i ? 'L' : 'M') + c.map((q) => q.toFixed(1)).join(' '); if (i % 8 === 0) { const o = P(z, 0, 0); eb += `M${o.join(' ')}L${a.join(' ')}`; hb += `M${o.join(' ')}L${c.join(' ')}`; } }
  const b = `<path class="c1" d="${eb}" style="stroke-width:1;opacity:.5"/><path class="c2" d="${hb}" style="stroke-width:1;opacity:.5"/>` + ln('M30 86H345M338 81l7 5-7 5') + ln(e, 'c1') + ln(h, 'c2') + t(60, 26, 'E') + t(100, 124, 'H') + t(345, 76, 'direction of travel', 'text-anchor="end"');
  figures['em-wave'] = fig(360, 144, b, 'E (blue) and H (orange) are at right angles. They grow and fall together while the pattern moves forward.');
}
{ // Polarisation shapes
  const ax = (x) => ln(`M${x - 48} 64H${x + 48}M${x} 16V112`);
  const b = ax(62) + ln('M30 96L94 32M88 33l6-1-1 6', 'c1') + ax(180) + '<circle cx="180" cy="64" r="36" class="c1"/>' + ln('M211 38l5 8 4-9', 'c1') + ax(298) + '<ellipse cx="298" cy="64" rx="42" ry="22" class="c1"/>' + ln('M334 46l5 8 3-9', 'c1') + t(62, 132, 'linear', mid) + t(180, 132, 'circular', mid) + t(298, 132, 'elliptical', mid) + t(62, 146, 'in phase', mid + ' class="sm"') + t(180, 146, 'equal and 90° apart', mid + ' class="sm"') + t(298, 146, 'all other cases', mid + ' class="sm"');
  figures.polar = fig(360, 152, b, 'The path of the tip of E, seen from the front.');
}
{ // TE10 field
  let b = '<rect class="part" x="40" y="30" width="180" height="90"/>'; for (let i = 1; i < 12; i++) { const x = 40 + i * 15, h = 40 * Math.sin(i * Math.PI / 12); b += ln(`M${x} ${75 + h}V${75 - h}M${x - 3} ${75 - h + 5}l3-5 3 5`, 'c1'); }
  b += ln('M40 134H220M46 129l-6 5 6 5M214 129l6 5-6 5M236 30V120M231 36l5-6 5 6M231 114l5 6 5-6') + t(130, 150, 'a (wide side)', mid) + t(244, 79, 'b') + t(268, 60, 'E is strongest') + t(268, 76, 'in the middle and') + t(268, 92, 'zero at the walls');
  figures.te10 = fig(370, 158, b, 'Front view of the TE₁₀ mode: one half-wave of E fits across the wide side.');
}

{ // Dipole pattern
  let d = ''; for (let i = 0; i <= 120; i++) { const a = i / 120 * 2 * Math.PI, r = Math.abs(Math.sin(a)) < 0.01 ? 0 : 78 * (Math.cos(Math.PI / 2 * Math.cos(a)) / Math.sin(a)); d += (i ? 'L' : 'M') + (180 + Math.abs(r) * Math.sin(a)).toFixed(1) + ' ' + (92 - Math.abs(r) * Math.cos(a)).toFixed(1); }
  const b = ln(d, 'c1') + ln('M180 30V88M180 96V154', 'c2') + t(188, 34, 'antenna') + t(290, 88, 'strongest') + t(290, 102, 'sideways') + t(196, 170, 'nothing along the wire') + ln('M264 92H284M278 87l6 5-6 5');
  figures['dipole-pattern'] = fig(360, 178, b, 'Side view of a half-wave dipole pattern. Turned round the wire, it is a doughnut.');
}
{ // Reflex klystron
  const b = '<rect class="part" x="30" y="62" width="16" height="50"/><rect class="part" x="130" y="30" width="60" height="40"/><rect class="part" x="130" y="104" width="60" height="40"/><rect class="pside" x="312" y="50" width="12" height="74"/>' + ln('M46 87H290C306 87 306 79 290 79H200M208 74l-8 5 8 5', 'c1') + [220, 232, 262].map((x) => `<circle class="elec" cx="${x}" cy="87" r="3.500"/>`).join('') + t(38, 128, 'cathode', mid) + t(160, 160, 'one cavity', mid) + t(318, 142, 'repeller (−)', mid) + t(160, 24, 'gap', mid);
  figures.reflex = fig(360, 168, b, 'The negative repeller turns the electrons back. They return in bunches and feed the same cavity.');
}
{ // Radar pulses
  const b = ln('M20 100H345M338 95l7 5-7 5') + ln('M40 100V30H50V100M250 100V30H260V100', 'c1') + ln('M134 100V74H144V100', 'c2') + t(45, 22, 'pulse', mid) + t(255, 22, 'next pulse', mid) + t(139, 66, 'echo', mid) + ln('M45 116H139M51 111l-6 5 6 5M133 111l6 5-6 5') + t(92, 132, 't: R = ct/2', mid) + ln('M45 146H255M51 141l-6 5 6 5M249 141l6 5-6 5') + t(180, 162, 'T = 1/PRF: the echo must return within this time', mid);
  figures['radar-pulse'] = fig(360, 170, b, 'A short pulse goes out, then the radar listens.');
}

{ // Superhet
  const bx = (x, y, w, a, c = 'part') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="34" rx="3"/>` + t(x + w / 2, y + 21, a, mid);
  const b = ln('M14 34V20M6 12L14 20L22 12M14 34V47H30', 'w') + bx(30, 30, 50, 'RF amp') + ln('M80 47H98') + bx(98, 30, 50, 'mixer', 'nside') + ln('M148 47H166') + bx(166, 30, 56, 'IF amp', 'pside') + ln('M222 47H240') + bx(240, 30, 56, 'detector') + ln('M268 64V90') + bx(240, 90, 56, 'audio') + ln('M296 107H320M320 100V114L334 124V90Z') + bx(88, 90, 70, 'oscillator') + ln('M123 90V64') + t(194, 22, 'fixed 455 kHz', mid) + t(55, 22, 'station', mid);
  figures.superhet = fig(350, 134, b, 'The oscillator and mixer move every station to the same IF, where the sharp filter is.');
}
{ // Friis chain
  const amp2 = (x, w, a, b2) => `<path class="part" d="M${x} 24L${x + 60} 54L${x} 84Z"/>` + t(x + 20, 58, a, mid) + t(x + 28, 102, b2, mid);
  const b = ln('M20 54H50') + amp2(50, 60, '1', 'F₁ = 2, G₁ = 10') + ln('M110 54H160') + amp2(160, 60, '2', 'F₂ = 6') + ln('M220 54H250') + t(262, 50, 'F = 2 + 5/10') + t(262, 66, '= 2.5');
  figures.friis = fig(350, 112, b, 'The noise of stage 2 is divided by the gain of stage 1.');
}
{ // Entropy curve
  const H = (p) => p <= 0 || p >= 1 ? 0 : -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p)); let d = ''; for (let i = 0; i <= 60; i++) d += (i ? 'L' : 'M') + (60 + i * 4) + ' ' + (130 - 96 * H(i / 60)).toFixed(1);
  const b = ln('M60 20V130H320') + ln(d, 'c1') + ln('M180 34V130M60 34H180', 'dash') + t(52, 38, '1', 'text-anchor="end"') + t(52, 134, '0', 'text-anchor="end"') + t(180, 146, '0.5', mid) + t(300, 146, '1', mid) + t(316, 124, 'p') + t(68, 18, 'H (bits)') + t(188, 28, 'most uncertain');
  figures.entropy = fig(350, 152, b, 'Entropy of a yes/no source. A fair coin is the hardest to guess.');
}
{ // Hamming distance
  const b = '<circle class="nside" cx="90" cy="64" r="62"/><circle class="pside" cx="250" cy="64" r="62"/>' + ln('M90 64H250') + [90, 143, 197, 250].map((x, i) => `<circle class="dot" cx="${x}" cy="64" r="4"/>` + t(x, 52, ['000', '001', '011', '111'][i], mid)).join('') + t(90, 108, 'read as 000', mid) + t(250, 108, 'read as 111', mid) + t(170, 84, 'd = 3', mid);
  figures.hamming = fig(340, 136, b, 'Code words 000 and 111. One error stays nearer to the right word, so it can be corrected.');
}

{ // Sampling
  let d = ''; const y = (x) => 66 - 34 * Math.sin((x - 30) / 42) - 10 * Math.sin((x - 30) / 17); for (let x = 30; x <= 320; x += 4) d += (x > 30 ? 'L' : 'M') + x + ' ' + y(x).toFixed(1);
  let s = ''; for (let x = 44; x <= 320; x += 20) s += ln(`M${x} 122V${y(x).toFixed(1)}`, 'c2') + `<circle class="dot" cx="${x}" cy="${y(x).toFixed(1)}" r="3"/>`;
  figures.sampling = fig(350, 146, ln('M24 122H332') + ln(d, 'c1') + s + t(180, 140, 'time', mid), 'Sampling: only the height at each orange line is kept and sent as a number.');
}
{ // Constellations
  const ax = (x) => ln(`M${x - 44} 60H${x + 44}M${x} 16V104`), p = (x, y) => `<circle class="dot" cx="${x}" cy="${y}" r="4"/>`; const q = []; for (const i of [-30, -10, 10, 30]) for (const j of [-30, -10, 10, 30]) q.push(p(296 + i, 60 + j));
  const b = ax(60) + p(30, 60) + p(90, 60) + ax(178) + [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => p(178 + 21 * i, 60 + 21 * j)).join('') + ax(296) + q.join('') + t(60, 124, 'BPSK', mid) + t(60, 138, '1 bit', mid) + t(178, 124, 'QPSK', mid) + t(178, 138, '2 bits', mid) + t(296, 124, '16-QAM', mid) + t(296, 138, '4 bits', mid) + t(30, 48, '0', mid) + t(90, 48, '1', mid);
  figures.constellation = fig(350, 146, b, 'Each point is one symbol. More points carry more bits, but they are closer together.');
}
{ // FDM and TDM
  const c = ['pside', 'nside', 'part', 'dep1']; let b = ln('M30 20V110H165M190 20V110H330'); [0, 1, 2, 3].forEach((i) => { b += `<rect class="${c[i]}" x="34" y="${88 - i * 21}" width="124" height="17"/>` + t(96, 101 - i * 21, 'user ' + (i + 1), mid); }); [0, 1, 2, 3, 4, 5].forEach((i) => { b += `<rect class="${c[i % 4]}" x="${194 + i * 22}" y="26" width="19" height="80"/>` + t(203.5 + i * 22, 70, i % 4 + 1, mid); });
  b += t(98, 126, 'time', mid) + t(260, 126, 'time', mid) + t(30, 14, 'frequency', mid + ' dx="14"') + t(204, 14, 'frequency', mid) + t(98, 142, 'FDM', mid) + t(260, 142, 'TDM', mid);
  figures['fdm-tdm'] = fig(350, 148, b, 'FDM: everyone has a part of the band all the time. TDM: everyone has the whole band for a short time.');
}
{ // OSI
  const n = ['Application', 'Presentation', 'Session', 'Transport', 'Network', 'Data link', 'Physical'], e = ['web, mail', 'format, secrecy', 'open and close', 'TCP, UDP', 'router, IP', 'switch, MAC', 'cable, hub'];
  figures.osi = fig(330, 176, n.map((x, i) => `<rect class="${i < 3 ? 'pside' : i < 4 ? 'dep1' : 'nside'}" x="50" y="${6 + i * 24}" width="120" height="21" rx="3"/>` + t(36, 21 + i * 24, 7 - i, mid) + t(110, 21 + i * 24, x, mid) + t(184, 21 + i * 24, e[i])).join(''), 'Data goes down the floors at the sender and up again at the receiver.');
}

{ // Cells
  const hx = (x, y, r = 24) => 'M' + [0, 1, 2, 3, 4, 5].map((k) => (x + r * Math.cos(k * Math.PI / 3)).toFixed(1) + ' ' + (y + r * Math.sin(k * Math.PI / 3)).toFixed(1)).join('L') + 'Z'; let b = ''; const w = 36, h = 41.6, cl = ['pside', 'nside', 'dep1'];
  for (let c = 0; c < 8; c++) for (let r = 0; r < 3; r++) { const x = 44 + c * w, y = 30 + r * h + (c % 2 ? h / 2 : 0), k = (((r - Math.floor(c / 2) + c * 2) % 3) + 3) % 3; const kk = ((c + 2 * r + (c % 2 ? 1 : 0)) % 3 + 3) % 3; b += `<path class="${cl[(c % 2 ? (2 * r + 1 + 0) : 2 * r) % 3]}" style="stroke:currentColor;stroke-width:1" d="${hx(x, y)}"/>` + t(x, y + 4, 'ABC'[(c % 2 ? (2 * r + 1) : 2 * r) % 3], mid); }
  figures.cells = fig(345, 158, b, 'Cluster of 3: cells with the same letter use the same frequencies. They never touch each other.');
}
{ // Fibre
  const b = '<rect class="pside" x="40" y="24" width="280" height="96"/><rect class="nside" x="40" y="48" width="280" height="48"/>' + ln('M8 92L40 72L88 49L136 95L184 49L232 95L280 49L320 88', 'c2') + ln('M4 72H336', 'dash') + t(180, 40, 'cladding, n₂ (smaller)', mid) + t(180, 112, 'cladding', mid) + t(184, 88, 'core, n₁', mid);
  figures.fibre = fig(345, 130, b, 'A ray that enters within the acceptance angle is reflected again and again inside the core.');
}
{ // IoT chain
  const bx = (x, c, a, b2) => `<rect class="${c}" x="${x}" y="24" width="68" height="44" rx="4"/>` + t(x + 34, 43, a, mid) + t(x + 34, 57, b2, mid);
  const ar = (x) => ln(`M${x} 46H${x + 17}M${x + 11} 41l6 5-6 5`);
  figures.iot = fig(350, 104, bx(6, 'nside', 'sensor', 'node') + ar(75) + bx(94, 'part', 'gateway', 'radio, IP') + ar(163) + bx(182, 'dep1', 'cloud', 'or edge') + ar(251) + bx(270, 'pside', 'app', 'people') + ln('M304 68V88H40V68M35 75l5-7 5 7') + t(172, 102, 'command to an actuator', mid), 'Data goes up, decisions come back.');
}

{ // SCR characteristic
  const b = ln('M20 100H340M170 10V180') + ln('M174 98C220 96 262 94 276 88', 'c1') + ln('M276 88C250 74 206 66 196 58L188 48C196 40 202 24 206 12', 'c2') + ln('M166 102C110 104 60 106 48 108C42 112 40 140 40 172', 'c1') + ln('M276 88V104M186 48H160', 'dash') + t(276, 118, 'breakover voltage', mid) + t(246, 88, '', mid) + t(218, 18, 'on: 1 to 2 V, large current') + t(156, 52, 'holding', 'text-anchor="end"') + t(156, 64, 'current', 'text-anchor="end"') + t(228, 134, 'forward blocking', mid) + t(52, 150, 'reverse breakdown') + t(336, 94, 'V', 'text-anchor="end"') + t(162, 18, 'I', 'text-anchor="end"');
  figures['scr-iv'] = fig(350, 188, b, 'The SCR blocks (blue) until the gate or a high voltage switches it to the on state (orange).');
}
{ // Thyristor symbols
  const v = (x) => ln(`M${x} 16V44M${x} 68V100`);
  const b = v(60) + ln('M46 44H74L60 68ZM46 68H74', 'w') + ln('M60 68L36 88', 'c2') + t(30, 92, 'G', mid) + t(68, 22, 'A') + t(68, 98, 'K')
    + v(176) + ln('M152 44H200M152 68H200M156 44L166 68L176 44M176 68L186 44L196 68', 'w') + ln('M196 68L212 88', 'c2') + t(220, 92, 'G', mid)
    + v(292) + ln('M268 44H316M268 68H316M272 44L282 68L292 44M292 68L302 44L312 68', 'w') + t(60, 122, 'SCR: one way', mid) + t(176, 122, 'TRIAC: both ways', mid) + t(292, 122, 'DIAC: no gate', mid);
  figures.thyristors = fig(350, 130, b, 'Three symbols to know by sight.');
}
{ // UJT trigger
  const b = ln('M30 18H200M70 18V32') + res(63, 32, 70, 46) .replace(/^/, '') ;
  const c = ln('M30 18H176M66 18V34M66 78V92M176 18V34M176 78V88M176 124V132M176 168V176M30 176H176M66 92H146M66 106V176') + ln('M54 100H78M54 106H78', 'w') + `<rect class="part" x="59" y="34" width="14" height="44"/><rect class="part" x="169" y="34" width="14" height="44"/><rect class="part" x="169" y="132" width="14" height="36"/>` + ln('M160 88V124', 'w') + ln('M176 88H160M176 124H160', 'w') + ln('M146 92L160 102M152 101l8 1-3-7', 'c1') + ln('M176 128H214M208 123l6 5-6 5', 'c2') + dot(66, 92) + t(48, 60, 'R', mid) + t(88, 118, 'C') + t(20, 14, '+V') + t(128, 82, 'E') + t(192, 154, 'R₁') + t(222, 132, 'to the gate') + ln('M224 62L244 30V62L264 30V62L284 30V62', 'c1') + t(300, 48, 'C') + ln('M224 100H243V80V100H263V80V100H283V80V100H300', 'c2') + t(306, 98, 'R₁');
  figures['ujt-trigger'] = fig(350, 184, c, 'C charges through R. At the peak voltage the UJT fires and gives a sharp pulse on R₁.');
}
{ // Snubber
  const b = ln('M24 30H60M108 30H176M176 30V62M176 86V140M24 140H176M176 48H246V60M246 92V100M246 106V126H176') + `<path class="w" d="M60 30c0-14 16-14 16 0c0-14 16-14 16 0c0-14 16-14 16 0"/>` + ln('M162 62H190L176 86ZM162 86H190', 'w') + ln('M176 86L156 104', 'c2') + `<rect class="part" x="239" y="60" width="14" height="32"/>` + ln('M234 100H258M234 106H258', 'w') + dot(176, 48) + dot(176, 126) + t(84, 52, 'L: limits di/dt', mid) + t(264, 80, 'R') + t(264, 108, 'C') + t(290, 90, 'snubber:') + t(290, 104, 'dv/dt') + t(146, 110, 'G', mid) + t(18, 90, 'supply');
  figures.snubber = fig(350, 152, b, 'A coil in series against fast current, an RC snubber across against fast voltage.');
}
{ // DC motor curves
  const b = ln('M50 14V130H320') + ln('M50 44L300 62', 'c1') + ln('M66 16C76 74 140 104 300 112', 'c2') + t(304, 66, 'shunt') + t(304, 116, 'series') + t(56, 12, 'speed') + t(200, 146, 'load (torque)', mid) + t(84, 28, 'danger without load');
  figures['dc-motors'] = fig(350, 152, b, 'The shunt motor keeps its speed. The series motor slows down under load and races without it.');
}
{ // Choppers
  const L = (x, y) => `<path class="w" d="M${x} ${y}c0-10 10-10 10 0c0-10 10-10 10 0c0-10 10-10 10 0"/>`, S = (x, y) => ln(`M${x} ${y}L${x + 20} ${y - 9}`, 'c2') + dot(x, y) + dot(x + 22, y), Dn = (x, y) => ln(`M${x - 7} ${y + 12}H${x + 7}L${x} ${y}ZM${x - 7} ${y}H${x + 7}`, 'w'), C = (x, y) => ln(`M${x - 8} ${y}H${x + 8}M${x - 8} ${y + 5}H${x + 8}`, 'w');
  const buck = ln('M10 30H28M50 30H76M106 30H150M62 30V52M62 64V90M130 30V56M130 61V90M10 90H150') + S(28, 30) + L(76, 30) + Dn(62, 52) + C(130, 56) + t(80, 112, 'buck: DVᵢ', mid);
  const o = 180, boost = ln(`M${o} 30H${o + 18}M${o + 48} 30H${o + 80}M${o + 92} 30H${o + 150}M${o + 62} 30V48M${o + 62} 70V90M${o + 126} 30V56M${o + 126} 61V90M${o} 90H${o + 150}`) + L(o + 18, 30) + ln(`M${o + 62} 48L${o + 53} 68`, 'c2') + dot(o + 62, 48) + dot(o + 62, 70) + ln(`M${o + 80} 23V37L${o + 92} 30ZM${o + 92} 23V37`, 'w') + C(o + 126, 56) + t(o + 76, 112, 'boost: Vᵢ/(1 − D)', mid);
  figures.choppers = fig(340, 120, buck + boost, 'The same four parts (switch in orange, coil, diode, capacitor) in a different order.');
}
{ // UPS
  const bx = (x, y, w, a, c = 'part') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="32" rx="3"/>` + t(x + w / 2, y + 20, a, mid), ar = (x, y, e) => ln(`M${x} ${y}H${e}M${e - 6} ${y - 5}l6 5-6 5`);
  const b = t(26, 50, 'mains', mid) + ar(46, 46, 70) + bx(70, 30, 68, 'rectifier') + ln('M138 46H200') + ar(170, 46, 200) + bx(200, 30, 62, 'inverter', 'nside') + ar(262, 46, 292) + t(316, 50, 'load', mid) + ln('M170 46V82') + bx(138, 82, 64, 'battery', 'dep1') + dot(170, 46);
  figures.ups = fig(340, 122, b, 'Online UPS: the load always runs from the inverter, so a mains failure is not felt at all.');
}

{ // Feedback loop
  const b = ln('M14 44H54M48 39l6 5-6 5M78 44H130M124 39l6 5-6 5M200 44H320M314 39l6 5-6 5M270 44V108H200M206 103l-6 5 6 5M130 108H66V56M61 62l5-6 5 6') + '<circle class="part" cx="66" cy="44" r="12"/><rect class="nside" x="130" y="26" width="70" height="36" rx="3"/><rect class="pside" x="130" y="90" width="70" height="36" rx="3"/>' + dot(270, 44) + t(165, 49, 'G', mid) + t(165, 113, 'H', mid) + t(24, 36, 'R') + t(104, 36, 'E', mid) + t(300, 36, 'C') + t(48, 34, '+', mid) + t(54, 68, '−', mid);
  figures.feedback = fig(340, 134, b, 'The output C comes back through H and is compared with the wanted value R.');
}
{ // Signal flow graph
  const n = [30, 100, 170, 240, 310]; let b = ''; n.forEach((x, i) => { if (i < 4) b += ln(`M${x} 70H${x + 70}M${x + 32} 65l7 5-7 5`); }); b += ln('M170 70C160 110 110 110 100 70M138 96l-7 4 6 5', 'c2') + ln('M310 70C300 110 250 110 240 70M278 96l-7 4 6 5', 'c2') + n.map((x) => `<circle class="dot" cx="${x}" cy="70" r="5"/>`).join('') + ['1', 'G₁', 'G₂', 'G₃'].map((a, i) => t(65 + i * 70, 58, a, mid)).join('') + t(135, 120, '−H₁', mid) + t(275, 120, '−H₃', mid) + t(30, 52, 'R', mid) + t(310, 52, 'C', mid);
  figures.sfg = fig(340, 130, b, 'Two loops (orange) with no common node: they do not touch each other.');
}
{ // Second order steps
  let b = ln('M36 12V130H330') + ln('M36 62H326', 'dash') + t(30, 66, '1', 'text-anchor="end"'); const c = ['c2', 'c1', 'w'];
  [0.2, 0.7, 1.6].forEach((z, k) => { let d = ''; for (let i = 0; i <= 140; i++) { const T = i / 140 * 16; let y; if (z < 1) { const w = Math.sqrt(1 - z * z); y = 1 - Math.exp(-z * T) * (Math.cos(w * T) + z / w * Math.sin(w * T)); } else { const q = Math.sqrt(z * z - 1), a = z - q, e = z + q; y = 1 - (e * Math.exp(-a * T) - a * Math.exp(-e * T)) / (e - a); } d += (i ? 'L' : 'M') + (36 + i * 2.05).toFixed(1) + ' ' + (130 - 68 * y).toFixed(1); } b += ln(d, c[k]); });
  b += t(92, 20, 'ζ = 0.2') + t(140, 92, 'ζ = 1.6: slow') + t(182, 146, 'time', mid) + t(262, 40, 'ζ = 0.7: good', mid);
  figures['second-order'] = fig(345, 152, b, 'Step response for three damping ratios.');
}
{ // P, PI, PID responses
  let b = ln('M36 12V130H330') + ln('M36 52H326', 'dash') + t(322, 46, 'set point', 'text-anchor="end"'); const mk = (fn, c) => { let d = ''; for (let i = 0; i <= 140; i++) { const T = i / 140 * 14; d += (i ? 'L' : 'M') + (36 + i * 2.05).toFixed(1) + ' ' + (130 - 78 * fn(T)).toFixed(1); } return ln(d, c); };
  b += mk((x) => 0.74 * (1 - Math.exp(-0.6 * x) * (Math.cos(1.5 * x) + 0.4 * Math.sin(1.5 * x))), 'w') + mk((x) => 1 - Math.exp(-0.33 * x) * (Math.cos(1.05 * x) + 0.3 * Math.sin(1.05 * x)), 'c2') + mk((x) => 1 - Math.exp(-1.1 * x) * (Math.cos(0.7 * x) + 1.2 * Math.sin(0.7 * x)), 'c1') + t(260, 88, 'P: offset stays') + t(108, 16, 'PI: no offset, overshoot') + t(150, 112, 'PID (blue): quick and calm') + t(182, 146, 'time', mid);
  figures['pid-response'] = fig(345, 152, b, 'The same oven with three controllers.');
}

{ // Accelerometer
  const b = '<rect class="part" x="50" y="20" width="230" height="90" rx="4" style="fill:none"/><rect class="nside" x="150" y="44" width="56" height="42" rx="2"/>' + ln('M50 54H64L70 44L80 64L90 44L100 64L110 44L120 64L126 54H150M206 65H232M232 50V80M280 65H238M226 48H246V82H226', 'w') + t(178, 69, 'mass m', mid) + t(96, 84, 'spring k', mid) + t(238, 98, 'damper', mid) + ln('M300 36H336M328 30l8 6-8 6', 'c2') + t(318, 26, 'case moves', mid) + ln('M178 86V118M168 118H188M178 118V126') + t(178, 140, 'the mass stays behind by x', mid);
  figures.accel = fig(350, 146, b, 'The case accelerates, the mass is late. The small shift x shows the acceleration.');
}
{ // Orifice
  const b = ln('M20 44H160V64M160 84V104H20M170 44H330M170 104H330M170 44V64M170 84V104M160 44H170M160 104H170', 'w') + ln('M26 58C100 58 140 70 176 71C220 72 260 60 326 58M26 74H326M26 90C100 90 140 78 176 77C220 76 260 88 326 90', 'c1') + ln('M130 44V22M200 44V34') + t(130, 16, 'high pressure', mid) + t(222, 28, 'low pressure', mid) + t(180, 122, 'fast here', mid) + t(50, 122, 'flow →', mid);
  figures.orifice = fig(350, 130, b, 'The narrow opening makes the fluid faster and its pressure lower. The difference shows the flow.');
}
{ // Bridge
  const b = ln('M175 16L85 86L175 156L265 86ZM85 86H150M200 86H265') + '<circle class="part" cx="175" cy="86" r="24"/>' + t(175, 84, 'detector', mid + ' class="sm"') + t(175, 96, '0', mid) + [['Z₁', 130, 51], ['Z₂', 220, 51], ['Z₃', 130, 121], ['Z₄', 220, 121]].map(([a, x, y]) => `<rect class="nside" x="${x - 17}" y="${y - 11}" width="34" height="22" rx="3"/>` + t(x, y + 5, a, mid)).join('') + ln('M175 16H40V74M40 98V156H175') + '<circle class="part" cx="40" cy="86" r="12"/>' + ln('M33 86c4-8 6-8 7 0s4 8 7 0', 'w') + dot(175, 16) + dot(175, 156) + dot(85, 86) + dot(265, 86);
  figures.bridge = fig(330, 172, b, 'No current in the detector: Z₁/Z₃ = Z₂/Z₄, which is the same as Z₁Z₄ = Z₂Z₃.');
}
{ // Meter range
  const m = (x, y) => `<circle class="part" cx="${x}" cy="${y}" r="15"/>` + t(x, y + 5, 'M', mid);
  const b = ln('M10 40H40V26H58M88 26H130V40H156M40 40V74H68M104 74H130V40') + m(73, 26) + '<rect class="nside" x="68" y="66" width="36" height="16"/>' + t(86, 98, 'shunt', mid) + dot(40, 40) + dot(130, 40) + t(86, 120, 'ammeter', mid) + ln('M190 40H212M252 40H284M314 40H336') + '<rect class="pside" x="212" y="32" width="40" height="16"/>' + m(299, 40) + t(232, 66, 'multiplier', mid) + t(262, 120, 'voltmeter', mid);
  figures['meter-range'] = fig(346, 128, b, 'A small resistor beside the meter, or a large one in front of it.');
}

{ // CRT
  const b = ln('M20 60H150L230 24H300C314 50 314 98 300 124H230L150 88H20Z', 'w') + ln('M30 74H170C200 72 240 56 306 46', 'c1') + ln('M34 64V84', 'c2') + ln('M50 62V70M50 78V86M72 62H90M72 86H90') + ln('M108 66H138M108 82H138', 'c2') + ln('M156 62L176 54M156 86L176 94', 'w') + `<circle class="elec" cx="307" cy="46" r="4"/>` + t(34, 104, 'cathode', mid) + t(52, 52, 'grid', mid) + t(82, 118, 'focus', mid) + ln('M82 108V90') + t(122, 52, 'Y plates', mid) + t(178, 112, 'X plates', mid) + t(268, 140, 'screen', mid);
  figures.crt = fig(330, 148, b, 'The electron beam is made, focused, then bent up and down (Y) and sideways (X).');
}
{ // Lissajous
  const l = (cx, fy, ph) => { let d = ''; for (let i = 0; i <= 120; i++) { const a = i / 120 * 2 * Math.PI; d += (i ? 'L' : 'M') + (cx + 34 * Math.sin(a)).toFixed(1) + ' ' + (52 - 34 * Math.sin(fy * a + ph)).toFixed(1); } return ln(d, 'c1'); };
  figures.lissajous = fig(345, 122, l(46, 1, 0) + l(130, 1, Math.PI / 4) + l(214, 1, Math.PI / 2) + l(298, 2, 0) + t(46, 106, '0°', mid) + t(130, 106, '45°', mid) + t(214, 106, '90°', mid) + t(298, 106, 'fᵧ = 2fₓ', mid), 'Equal frequencies with three phase differences, and one figure with a doubled vertical frequency.');
}
{ // ECG
  const beat = (x) => `H${x + 14}C${x + 20} 84 ${x + 26} 84 ${x + 32} 96H${x + 44}L${x + 48} 102L${x + 56} 24L${x + 63} 114L${x + 68} 96H${x + 84}C${x + 92} 74 ${x + 104} 74 ${x + 112} 96`;
  const b = ln('M14 96' + beat(14) + beat(160) + 'H332', 'c2') + t(37, 78, 'P', mid) + t(56, 112, 'Q', mid) + t(82, 30, 'R', mid) + t(84, 124, 'S', mid) + t(112, 72, 'T', mid) + ln('M70 14V20M216 14V20M70 14H216') + t(143, 10, 'RR = one beat', mid);
  figures.ecg = fig(345, 132, b, 'P: atria work. QRS: ventricles work. T: ventricles recover.');
}
{ // Micromachining
  const b = '<path class="nside" d="M14 40H154V96H120L98 52H70L48 96H14Z"/>' + ln('M48 96L70 52H98L120 96', 'w') + t(84, 32, 'thin membrane', mid) + t(84, 118, 'bulk: cut into the wafer', mid) + '<rect class="nside" x="190" y="70" width="140" height="26"/><path class="pside" d="M200 70V52H318V60H214V70Z"/>' + t(262, 46, 'free beam', mid) + ln('M232 66H312', 'dash') + t(260, 118, 'surface: build on top,', mid) + t(260, 132, 'then remove what is below', mid);
  figures.micromachining = fig(345, 140, b, 'Two ways of making moving parts from silicon.');
}

{ // Research steps
  const s = ['Problem', 'Read what is known', 'Hypothesis', 'Design, sample', 'Collect data', 'Analyse', 'Report'];
  figures['research-steps'] = fig(330, 214, s.map((x, i) => `<rect class="${i % 2 ? 'part' : 'nside'}" x="70" y="${8 + i * 29}" width="170" height="22" rx="4"/>` + t(155, 23 + i * 29, x, mid) + (i < 6 ? ln(`M155 ${30 + i * 29}V${36 + i * 29}`, 'arrow') : '')).join('') + ln('M240 193H290V19H246M252 14l-6 5 6 5', 'c2') + t(298, 104, 'new') + t(298, 118, 'questions', 'dx="-6"'), 'Each answer opens the next question.');
}
{ // Communication loop
  const bx = (x, y, w, a, b2, c = 'part') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="40" rx="4"/>` + t(x + w / 2, y + (b2 ? 18 : 25), a, mid) + (b2 ? t(x + w / 2, y + 31, b2, mid) : '');
  const b = bx(8, 30, 74, 'sender', 'encodes', 'nside') + bx(128, 30, 90, 'message', 'channel') + bx(264, 30, 78, 'receiver', 'decodes', 'pside') + ln('M82 50H124M118 45l6 5-6 5M218 50H260M254 45l6 5-6 5') + ln('M303 70V108H45V74M40 80l5-6 5 6', 'c1') + t(174, 124, 'feedback', mid) + ln('M166 6l8 8-6 4 8 8', 'c2') + t(186, 16, 'noise');
  figures.communication = fig(350, 132, b, 'Without feedback, the sender never knows what really arrived.');
}
{ // Square of opposition
  const b = '<rect class="part" x="60" y="26" width="220" height="110" style="fill:none"/>' + ln('M60 26L280 136M280 26L60 136', 'c2') + t(44, 24, 'A', mid) + t(296, 24, 'E', mid) + t(44, 146, 'I', mid) + t(296, 146, 'O', mid) + t(170, 18, 'contrary', mid) + t(170, 152, 'subcontrary', mid) + t(170, 62, 'contradictory', mid) + t(66, 84, 'subaltern') + t(274, 84, 'subaltern', 'text-anchor="end"') + t(8, 12, 'All S are P') + t(262, 12, 'No S is P') + t(8, 164, 'Some S are P') + t(236, 164, 'Some S are not P');
  figures.opposition = fig(345, 170, b, 'The two diagonals (orange) always have opposite truth values.');
}
{ // Venn
  const c = (x, y, r, k) => `<circle class="${k}" cx="${x}" cy="${y}" r="${r}" style="fill-opacity:.5"/>`;
  const b = c(66, 62, 50, 'nside') + c(56, 68, 24, 'pside') + t(56, 72, 'S', mid) + t(96, 48, 'P', mid) + t(66, 130, 'All S are P', mid) + c(152, 62, 32, 'pside') + c(222, 62, 32, 'nside') + t(152, 66, 'S', mid) + t(222, 66, 'P', mid) + t(187, 130, 'No S is P', mid) + c(288, 62, 34, 'pside') + c(324, 62, 34, 'nside') + t(276, 66, 'S', mid) + t(338, 66, 'P', mid) + t(306, 66, '×', mid) + t(306, 130, 'Some S are P', mid);
  figures.venn = fig(364, 138, b, 'Drawing circles makes a syllogism visible.');
}
{ // DI bars
  const d = [400, 500, 450, 600, 750]; let b = ln('M50 10V130H330'); [200, 400, 600, 800].forEach((v) => { b += ln(`M50 ${130 - v * 0.145}H330`, 'dash') + t(44, 134 - v * 0.145, v, 'text-anchor="end"'); });
  d.forEach((v, i) => { b += `<rect class="nside" x="${66 + i * 52}" y="${130 - v * 0.145}" width="32" height="${v * 0.145}"/>` + t(82 + i * 52, 125 - v * 0.145, v, mid) + t(82 + i * 52, 145, 2021 + i, mid); });
  figures['di-table'] = fig(340, 152, b, 'Students of a college.');
}

{ // Options sieve
  const o = [['1', 'always, never, only …', 0], ['2', 'true in life, not in the passage', 0], ['3', 'first half right, second half wrong', 0], ['4', 'one sentence proves it', 1]];
  figures.options = fig(330, 150, o.map(([n, a, ok], i) => `<rect class="${ok ? 'nside' : 'part'}" x="20" y="${10 + i * 34}" width="290" height="27" rx="4"/>` + t(38, 28 + i * 34, n, mid) + t(56, 28 + i * 34, a) + ln(ok ? `M284 ${24 + i * 34}l6 7 12-14` : `M286 ${17 + i * 34}l12 12M298 ${17 + i * 34}l-12 12`, ok ? 'c1' : 'c2')).join(''), 'Cross out three options. Do not search for the right one first.');
}
{ // Greenhouse
  const b = '<rect class="nside" x="20" y="118" width="310" height="24"/>' + t(175, 134, 'warm earth', mid) + ln('M20 54C100 40 250 40 330 54', 'dash') + t(262, 36, 'greenhouse gases') .replace('x="262"', 'x="236"') + '<circle class="pside" cx="44" cy="22" r="14"/>' + ln('M58 32L120 114M113 110l7 4 1-8', 'c2') + t(84, 90, 'sunlight', 'text-anchor="end"') + ln('M170 114L200 52M193 57l7-5 2 8M212 52L240 114M232 110l8 4 2-9', 'c1') + ln('M280 114V16M275 22l5-6 5 6', 'c1') + t(206, 100, 'heat', mid) + t(290, 78, 'some') + t(290, 92, 'escapes');
  figures.greenhouse = fig(345, 150, b, 'Light comes in, heat goes out slowly. More gas means a thicker blanket.');
}
{ // GER
  const d = [['2014-15', 23.7], ['2022-23', 29.5], ['2023-24', 30], ['goal 2035', 50]];
  figures.ger = fig(330, 148, ln('M40 10V118H320') + d.map(([y, v], i) => `<rect class="${i === 3 ? 'pside' : 'nside'}" x="${58 + i * 66}" y="${118 - v * 1.9}" width="40" height="${v * 1.9}"/>` + t(78 + i * 66, 112 - v * 1.9, v, mid) + t(78 + i * 66, 134, y, mid)).join(''), 'Gross enrolment ratio in higher education, per cent (AISHE), and the goal of NEP 2020.');
}

{ // Assertion and reason tree
  const bx = (x, y, w, a, c) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="26" rx="4"/>` + t(x + w / 2, y + 17, a, mid);
  const b = bx(120, 8, 100, 'Is A true?', 'nside') + ln('M120 34L70 54M220 34L240 54') + t(76, 42, 'no', mid) + t(246, 44, 'yes', mid) + bx(14, 56, 110, 'A false. Is R true?', 'part') + bx(190, 56, 100, 'Is R true?', 'nside') + ln('M206 82L176 102M270 82L282 102') + t(176, 92, 'no', mid) + t(296, 92, 'yes', mid) + bx(116, 104, 106, 'A true, R false', 'part') + bx(234, 104, 106, '"A because R"?', 'nside') + ln('M256 130L222 150M306 130V150') + t(224, 140, 'no', mid) + t(322, 144, 'yes', mid) + bx(120, 152, 126, 'R does not explain A', 'part') + bx(256, 152, 86, 'R explains A', 'pside');
  figures.ar = fig(350, 186, b, 'Three small questions, always in the same order.');
}
