import { figure, text, MIDDLE, path, dot, ground, curve, type Figures } from './kit.ts';

export const figures: Figures = {};

// CMOS inverter VTC
{
  const VT = 1,
    D = 5;
  const f = (x: number) => {
    // equal-strength devices
    if (x <= VT) return D;
    if (x >= D - VT) return 0;
    if (x < 2.5) {
      const k = (x - VT) ** 2,
        a = D - x - VT;
      const u = a - Math.sqrt(Math.max(0, a * a - k));
      return D - u;
    }
    if (x > 2.5) {
      const k = (D - x - VT) ** 2,
        a = x - VT;
      return a - Math.sqrt(Math.max(0, a * a - k));
    }
    return 2.5;
  };
  const m = (x: number, y: number) => [50 + x * 56, 190 - y * 32];
  const b =
    path('M50 14V190H346') +
    path(curve(f, 0, 5, m, 500), 'c1') +
    path('M190 190V110M50 110H190', 'dash') +
    text(190, 206, 'V_DD / 2', MIDDLE) +
    text(330, 206, 'V_in', MIDDLE) +
    text(44, 24, 'V_out', 'text-anchor="end"') +
    text(62, 52, 'output high:') +
    text(62, 68, 'pMOS on') +
    text(226, 160, 'output low:') +
    text(226, 176, 'nMOS on') +
    text(204, 104, 'both on, both saturated');
  figures['cmos-vtc'] = figure(
    380,
    214,
    b,
    'Inverter curve for two equally strong transistors. The switch happens at half the supply, and current flows only near the middle.',
  );
}

// Inverter circuit
{
  const fet = (y: number, p: boolean, name: string) =>
    path(`M170 ${y}V${y + 44}M160 ${y + 6}V${y + 38}M170 ${y + 4}H200M170 ${y + 40}H200`) +
    (p
      ? `<circle class="part" cx="154" cy="${y + 22}" r="5"/>` + path(`M149 ${y + 22}H110`)
      : path(`M160 ${y + 22}H110`)) +
    text(212, y + 26, name);
  const b =
    path('M200 14V34M200 70V104M200 140V160M110 52V122M110 87H70M200 87H280') +
    fet(30, true, 'pMOS') +
    fet(100, false, 'nMOS') +
    dot(110, 87) +
    dot(200, 87) +
    ground(200, 158) +
    text(208, 18, 'V_DD') +
    text(64, 91, 'V_in', 'text-anchor="end"') +
    text(286, 91, 'V_out');
  figures['cmos-inverter'] = figure(
    340,
    184,
    b,
    'CMOS inverter. The pMOS pulls the output up, the nMOS pulls it down, and only one of them is on at rest.',
  );
}

// Czochralski puller
{
  let b =
    path('M120 60V170Q120 188 140 188H220Q240 188 240 170V60') +
    '<path class="pside" d="M126 104h108v64q0 14 -16 14h-76q-16 0 -16 -14z"/>' +
    '<path class="nside" d="M176 34h8v14l22 14v46h-52V62l22-14z"/>' +
    path('M180 8V34') +
    path('M198 22V6M192 12l6-6 6 6', 'arrow');
  b +=
    text(214, 14, 'pull up slowly') +
    text(214, 44, 'seed') +
    text(214, 82, 'single crystal') +
    text(180, 150, 'melted silicon', MIDDLE) +
    text(252, 130, 'quartz') +
    text(252, 145, 'crucible') +
    [70, 100, 130, 160].map((y) => `<circle class="hole" cx="102" cy="${y}" r="5"/>`).join('') +
    text(88, 118, 'heater', 'text-anchor="end"');
  figures['cz'] = figure(
    360,
    200,
    b,
    'Czochralski growth. The seed is pulled up while the crystal and the crucible turn in opposite directions.',
  );
}

// Photolithography
{
  const base = (x: number, top: string) =>
    `<rect class="part" x="${x}" y="110" width="96" height="34"/><rect class="nside" x="${x}" y="98" width="96" height="12"/>` +
    top;
  let b =
    base(10, '<rect class="pside" x="10" y="86" width="96" height="12"/>') +
    path('M10 58h32M74 58h32') +
    [50, 58, 66].map((x) => path(`M${x} 36V80`, 'arrow')).join('') +
    text(58, 28, 'UV light', MIDDLE) +
    text(58, 162, '1. expose', MIDDLE);
  b +=
    base(
      132,
      '<rect class="pside" x="132" y="86" width="32" height="12"/><rect class="pside" x="196" y="86" width="32" height="12"/>',
    ) +
    text(180, 76, 'positive resist', MIDDLE) +
    text(180, 162, '2. develop', MIDDLE);
  b +=
    `<rect class="part" x="254" y="110" width="96" height="34"/><rect class="nside" x="254" y="98" width="32" height="12"/><rect class="nside" x="318" y="98" width="32" height="12"/>` +
    text(302, 88, 'window in oxide', MIDDLE) +
    text(302, 162, '3. etch, strip', MIDDLE);
  figures['litho'] = figure(
    360,
    170,
    b,
    'With positive resist, the part that sees light washes away. Then the oxide below is etched.',
  );
}

// LOCOS and STI
{
  let b =
    '<rect class="part" x="10" y="70" width="160" height="60"/><path class="nside" d="M10 52H52C66 56 74 66 92 70 74 74 66 86 52 90H10zM170 52H140C130 56 122 66 108 70 122 74 130 86 140 90H170z"/><rect class="pside" x="78" y="56" width="44" height="10"/>';
  b +=
    text(100, 46, 'nitride', MIDDLE) +
    text(90, 150, 'LOCOS: bird’s beak', MIDDLE) +
    text(90, 112, 'silicon', MIDDLE);
  b +=
    '<rect class="part" x="190" y="60" width="160" height="70"/><path class="nside" d="M214 60h26l-4 46h-18zM300 60h26l-4 46h-18z"/>' +
    text(270, 150, 'STI: straight trenches', MIDDLE) +
    text(270, 90, 'device', MIDDLE) +
    text(227, 50, 'oxide', MIDDLE) +
    text(313, 50, 'oxide', MIDDLE);
  figures['locos-sti'] = figure(
    360,
    160,
    b,
    'LOCOS oxide creeps sideways under the nitride. A trench does not, so devices can sit closer.',
  );
}

// CCD charge transfer
{
  const row = (y: number, h: number[], label: string, q: number[][]) => {
    let r = `<rect class="part" x="40" y="${y}" width="240" height="6"/>`,
      d = `M40 ${y + 14}`;
    h.forEach((v: number, i: number) => {
      r += `<rect class="pside" x="${46 + i * 80}" y="${y - 8}" width="68" height="8"/>`;
      d += `V${y + 14 + v}H${120 + i * 80}`;
    });
    d += `V${y + 14}`;
    q.forEach(([i, a]) => {
      r += `<rect class="nside" x="${41 + i * 80}" y="${y + 14 + h[i] - a}" width="79" height="${a}"/>`;
    });
    return r + path(d) + text(290, y + 24, label);
  };
  const b =
    [0, 1, 2].map((i) => text(80 + i * 80, 12, `gate ${i + 1}`, MIDDLE)).join('') +
    row(26, [34, 6, 6], '1. stored', [[0, 22]]) +
    row(92, [34, 34, 6], '2. shared', [
      [0, 11],
      [1, 11],
    ]) +
    row(158, [6, 34, 6], '3. moved', [[1, 22]]);
  figures['ccd'] = figure(
    360,
    214,
    b,
    'Open the next well, then close the first. The packet of electrons (blue) moves one step to the right.',
  );
}

// CMOS inverter stick diagram
{
  const L = (d: string, c: string, w = 5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  let b =
    L('M60 24H300', '#2b7bea') +
    L('M60 176H300', '#2b7bea') +
    L('M100 66H250', '#d8a800') +
    L('M100 134H250', '#1f9d4d') +
    L('M175 46V154', '#e0342b') +
    L('M120 24V66M120 134V176M230 66V134M230 100H300', '#2b7bea') +
    L('M95 100H175', '#e0342b') +
    '<path d="M190 100H222" class="dash"/>';
  b +=
    [
      [120, 66],
      [120, 134],
      [230, 66],
      [230, 134],
      [120, 24],
      [120, 176],
    ]
      .map(([x, y]) => dot(x, y))
      .join('') +
    text(54, 28, 'VDD', 'text-anchor="end"') +
    text(54, 180, 'GND', 'text-anchor="end"') +
    text(88, 104, 'in', 'text-anchor="end"') +
    text(306, 104, 'out') +
    text(182, 58, 'pMOS') +
    text(182, 152, 'nMOS');
  figures['stick'] = figure(
    360,
    192,
    b,
    'Stick diagram of a CMOS inverter. Red gate over yellow makes the pMOS; red over green makes the nMOS.',
  );
}
