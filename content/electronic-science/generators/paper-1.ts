import { f, num, type ProblemSet } from './kit.ts';
const yr = [2021, 2022, 2023, 2024, 2025],
  sum = (a: number[]) => a.reduce((x: number, y: number) => x + y, 0),
  gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const data = [
  [400, 500, 450, 600, 750],
  [120, 150, 180, 160, 200],
  [50, 60, 45, 90, 80],
  [200, 240, 300, 270, 360],
  [80, 100, 120, 150, 90],
  [250, 200, 320, 400, 500],
];
const row = (d: number[]) => yr.map((y, i) => `${y}: ${d[i]}`).join(', ');
const what = 'Books sold by a shop (in thousands): ';
export const problems: ProblemSet = {
  'data-interpretation': [
    num(
      'E',
      { d: data, i: [0, 1, 2, 3] },
      ({ d, i }) => {
        const c = ((d[i + 1] - d[i]) / d[i]) * 100;
        return [
          `${what}${row(d)}. The change from ${yr[i]} to ${yr[i + 1]} was`,
          `${f(Math.abs(c), 1)}% ${c > 0 ? 'more' : 'less'}`,
          '',
          [
            `${f((Math.abs(d[i + 1] - d[i]) / d[i + 1]) * 100, 1)}% ${c > 0 ? 'more' : 'less'}`,
            `${f(Math.abs(c), 1)}% ${c > 0 ? 'less' : 'more'}`,
            `${f(Math.abs(c) / 2, 1)}% ${c > 0 ? 'more' : 'less'}`,
          ],
          `Difference = ${d[i + 1]} − ${d[i]} = ${d[i + 1] - d[i]}.\nDivide by the old value: ${d[i + 1] - d[i]}/${d[i]}.\n= @.`,
        ];
      },
      { n: 6 },
    ),
    num(
      'E',
      { d: data },
      ({ d }) => [
        `${what}${row(d)}. The average for the five years is`,
        sum(d) / 5,
        'thousand',
        [sum(d) / 4, d[2], (d[0] + d[4]) / 2 === sum(d) / 5 ? d[1] : (d[0] + d[4]) / 2],
        `Sum = ${d.join(' + ')} = ${sum(d)}.\nDivide by 5: @.`,
      ],
      { n: 4 },
    ),
    num(
      'M',
      { d: data, i: [0, 1, 2, 3, 4] },
      ({ d, i }) => [
        `${what}${row(d)}. The share of ${yr[i]} in the total of the five years is about`,
        (d[i] / sum(d)) * 100,
        '%',
        [20, (d[i] / (sum(d) - d[i])) * 100, (d[i] / Math.max(...d)) * 100],
        `Total = ${sum(d)}.\n${d[i]}/${sum(d)} × 100 = @.`,
      ],
      { d: 1, n: 5 },
    ),
    num(
      'E',
      { d: data, i: [0, 1], j: [3, 4] },
      ({ d, i, j }) => {
        const g = gcd(d[i], d[j]);
        return [
          `${what}${row(d)}. The ratio of ${yr[i]} to ${yr[j]} is`,
          `${d[i] / g} : ${d[j] / g}`,
          '',
          [`${d[j] / g} : ${d[i] / g}`, `${d[i] / g + 1} : ${d[j] / g}`, `${d[i] / g} : ${d[j] / g + 2}`],
          `${d[i]} : ${d[j]}. Divide both by ${g}: @.`,
        ];
      },
      { n: 4 },
    ),
    num(
      'M',
      { t: [18000, 24000, 30000, 36000, 72000], a: [30, 45, 60, 72, 90, 120] },
      ({ t, a }) => [
        `A pie chart shows a family's spending of ₹${t.toLocaleString('en-IN')}. The part for food has an angle of ${a}°. The money for food is`,
        (t * a) / 360,
        '',
        [(t * a) / 100, (t * a) / 180, (t * a) / 360 + 1000],
        `Share = ${a}/360.\n₹${t.toLocaleString('en-IN')} × ${a}/360 = @ rupees.`,
      ],
      { d: 0, n: 5 },
    ),
    num(
      'M',
      { a: [10, 20, 25, 30, 40, 50], b: [10, 20, 30] },
      ({ a, b }) => [
        `Sales grow by ${a}% in one year and by ${b}% in the next. The total growth is`,
        a + b + (a * b) / 100,
        '%',
        [a + b, (a * b) / 10, a + b + (a * b) / 50],
        `Take 100 → ${100 + a} → ${f(((100 + a) * (100 + b)) / 100)}.\nGrowth = @.`,
      ],
      { n: 4 },
    ),
  ],
};
