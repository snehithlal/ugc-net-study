import { figure, text, MIDDLE, path, type Figures } from './kit.ts';

export const figures: Figures = {};

// Teaching levels
{
  const st = (x: number, y: number, w: number, a: string, b2: string) =>
    `<rect class="part" x="${x}" y="${y}" width="${w}" height="${150 - y}"/>` +
    text(x + w / 2, y + 22, a, MIDDLE) +
    text(x + w / 2, y + 40, b2, MIDDLE + ' class="sm"');
  figures['teaching-levels'] = figure(
    384,
    160,
    st(10, 100, 116, 'Memory', 'recall facts') +
      st(130, 60, 116, 'Understanding', 'see the meaning') +
      st(250, 20, 124, 'Reflective', 'question and solve'),
    'Each level stands on the one below it. The learner does more of the thinking at every step up.',
  );
}

// Research steps
{
  const s = [
    'Problem',
    'Read what is known',
    'Hypothesis',
    'Design, sample',
    'Collect data',
    'Analyse',
    'Report',
  ];
  figures['research-steps'] = figure(
    330,
    214,
    s
      .map(
        (x, i) =>
          `<rect class="${i % 2 ? 'part' : 'nside'}" x="70" y="${8 + i * 29}" width="170" height="22" rx="4"/>` +
          text(155, 23 + i * 29, x, MIDDLE) +
          (i < 6 ? path(`M155 ${30 + i * 29}V${36 + i * 29}`, 'arrow') : ''),
      )
      .join('') +
      path('M240 193H290V19H246M252 14l-6 5 6 5', 'c2') +
      text(298, 104, 'new') +
      text(298, 118, 'questions', 'dx="-6"'),
    'Each answer opens the next question.',
  );
}

// Communication loop
{
  const bx = (x: number, y: number, w: number, a: string, b2: string, c = 'part') =>
    `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="40" rx="4"/>` +
    text(x + w / 2, y + (b2 ? 18 : 25), a, MIDDLE) +
    (b2 ? text(x + w / 2, y + 31, b2, MIDDLE) : '');
  const b =
    bx(8, 30, 74, 'sender', 'encodes', 'nside') +
    bx(128, 30, 90, 'message', 'channel') +
    bx(264, 30, 78, 'receiver', 'decodes', 'pside') +
    path('M82 50H124M118 45l6 5-6 5M218 50H260M254 45l6 5-6 5') +
    path('M303 70V108H45V74M40 80l5-6 5 6', 'c1') +
    text(174, 124, 'feedback', MIDDLE) +
    path('M166 6l8 8-6 4 8 8', 'c2') +
    text(186, 16, 'noise');
  figures['communication'] = figure(
    350,
    132,
    b,
    'Without feedback, the sender never knows what really arrived.',
  );
}

// Square of opposition
{
  const b =
    '<rect class="part" x="60" y="26" width="220" height="110" style="fill:none"/>' +
    path('M60 26L280 136M280 26L60 136', 'c2') +
    text(44, 24, 'A', MIDDLE) +
    text(296, 24, 'E', MIDDLE) +
    text(44, 146, 'I', MIDDLE) +
    text(296, 146, 'O', MIDDLE) +
    text(170, 18, 'contrary', MIDDLE) +
    text(170, 152, 'subcontrary', MIDDLE) +
    text(170, 62, 'contradictory', MIDDLE) +
    text(66, 84, 'subaltern') +
    text(274, 84, 'subaltern', 'text-anchor="end"') +
    text(8, 12, 'All S are P') +
    text(262, 12, 'No S is P') +
    text(8, 164, 'Some S are P') +
    text(236, 164, 'Some S are not P');
  figures['opposition'] = figure(
    345,
    170,
    b,
    'The two diagonals (orange) always have opposite truth values.',
  );
}

// Venn
{
  const c = (x: number, y: number, r: number, k: string) =>
    `<circle class="${k}" cx="${x}" cy="${y}" r="${r}" style="fill-opacity:.5"/>`;
  const b =
    c(66, 62, 50, 'nside') +
    c(56, 68, 24, 'pside') +
    text(56, 72, 'S', MIDDLE) +
    text(96, 48, 'P', MIDDLE) +
    text(66, 130, 'All S are P', MIDDLE) +
    c(152, 62, 32, 'pside') +
    c(222, 62, 32, 'nside') +
    text(152, 66, 'S', MIDDLE) +
    text(222, 66, 'P', MIDDLE) +
    text(187, 130, 'No S is P', MIDDLE) +
    c(288, 62, 34, 'pside') +
    c(324, 62, 34, 'nside') +
    text(276, 66, 'S', MIDDLE) +
    text(338, 66, 'P', MIDDLE) +
    text(306, 66, '×', MIDDLE) +
    text(306, 130, 'Some S are P', MIDDLE);
  figures['venn'] = figure(364, 138, b, 'Drawing circles makes a syllogism visible.');
}

// DI bars
{
  const d = [400, 500, 450, 600, 750];
  let b = path('M50 10V130H330');
  [200, 400, 600, 800].forEach((v) => {
    b += path(`M50 ${130 - v * 0.145}H330`, 'dash') + text(44, 134 - v * 0.145, v, 'text-anchor="end"');
  });
  d.forEach((v, i) => {
    b +=
      `<rect class="nside" x="${66 + i * 52}" y="${130 - v * 0.145}" width="32" height="${v * 0.145}"/>` +
      text(82 + i * 52, 125 - v * 0.145, v, MIDDLE) +
      text(82 + i * 52, 145, 2021 + i, MIDDLE);
  });
  figures['di-table'] = figure(340, 152, b, 'Students of a college.');
}

// Options sieve
{
  const o = [
    ['1', 'always, never, only …', 0],
    ['2', 'true in life, not in the passage', 0],
    ['3', 'first half right, second half wrong', 0],
    ['4', 'one sentence proves it', 1],
  ];
  figures['options'] = figure(
    330,
    150,
    o
      .map(
        ([n, a, ok], i) =>
          `<rect class="${ok ? 'nside' : 'part'}" x="20" y="${10 + i * 34}" width="290" height="27" rx="4"/>` +
          text(38, 28 + i * 34, n, MIDDLE) +
          text(56, 28 + i * 34, a) +
          path(
            ok ? `M284 ${24 + i * 34}l6 7 12-14` : `M286 ${17 + i * 34}l12 12M298 ${17 + i * 34}l-12 12`,
            ok ? 'c1' : 'c2',
          ),
      )
      .join(''),
    'Cross out three options. Do not search for the right one first.',
  );
}

// Greenhouse
{
  const b =
    '<rect class="nside" x="20" y="118" width="310" height="24"/>' +
    text(175, 134, 'warm earth', MIDDLE) +
    path('M20 54C100 40 250 40 330 54', 'dash') +
    text(262, 36, 'greenhouse gases').replace('x="262"', 'x="236"') +
    '<circle class="pside" cx="44" cy="22" r="14"/>' +
    path('M58 32L120 114M113 110l7 4 1-8', 'c2') +
    text(84, 90, 'sunlight', 'text-anchor="end"') +
    path('M170 114L200 52M193 57l7-5 2 8M212 52L240 114M232 110l8 4 2-9', 'c1') +
    path('M280 114V16M275 22l5-6 5 6', 'c1') +
    text(206, 100, 'heat', MIDDLE) +
    text(290, 78, 'some') +
    text(290, 92, 'escapes');
  figures['greenhouse'] = figure(
    345,
    150,
    b,
    'Light comes in, heat goes out slowly. More gas means a thicker blanket.',
  );
}

// GER
{
  const d: [string, number][] = [
    ['2014-15', 23.7],
    ['2022-23', 29.5],
    ['2023-24', 30],
    ['goal 2035', 50],
  ];
  figures['ger'] = figure(
    330,
    148,
    path('M40 10V118H320') +
      d
        .map(
          ([y, v], i) =>
            `<rect class="${i === 3 ? 'pside' : 'nside'}" x="${58 + i * 66}" y="${118 - v * 1.9}" width="40" height="${v * 1.9}"/>` +
            text(78 + i * 66, 112 - v * 1.9, v, MIDDLE) +
            text(78 + i * 66, 134, y, MIDDLE),
        )
        .join(''),
    'Gross enrolment ratio in higher education, per cent (AISHE), and the goal of NEP 2020.',
  );
}
