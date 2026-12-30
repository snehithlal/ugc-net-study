// Diagrams are drawn by code so they stay sharp, follow dark mode and are easy to edit.
const fig = (w, h, body, caption) => `<figure class="fig"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${caption.replace(/"/g, '')}">${body}</svg><figcaption>${caption}</figcaption></figure>`;
const sub = (s) => s.replace(/([VR])_(\w+)/g, '$1<tspan dy="3" font-size="9">$2</tspan><tspan dy="-3">\u200b</tspan>');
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
