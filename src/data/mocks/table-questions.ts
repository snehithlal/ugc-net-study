// Data interpretation: one table with random numbers and five questions about it.
import { pickFrom, randomFrom, randomIndex, shuffleOptions } from '../../lib/random.ts';
import type { Question } from '../types.ts';
import { addQuestion } from './collection.ts';

const SUBJECTS = [
  { caption: 'Books sold by four shops', name: 'Shop' },
  { caption: 'Students in four departments', name: 'Department' },
  { caption: 'Mobile phones made by four companies (thousands)', name: 'Company' },
  { caption: 'Rice grown in four districts (thousand tonnes)', name: 'District' },
  { caption: 'Visitors in four museums (thousands)', name: 'Museum' },
];
const YEARS = [2021, 2022, 2023, 2024, 2025];
const ROWS = ['P', 'Q', 'R', 'S'];

const sum = (numbers: number[]) => numbers.reduce((total, n) => total + n, 0);
const percent = (value: number) => `${value.toFixed(1)}%`;
const divisor = (a: number, b: number): number => (b ? divisor(b, a % b) : a);
const ratio = (a: number, b: number) => `${a / divisor(a, b)} : ${b / divisor(a, b)}`;

function tableHtml(subject: (typeof SUBJECTS)[number], data: number[][]): string {
  const head = YEARS.map((year) => `<th>${year}</th>`).join('');
  const rows = data
    .map((row, i) => `<tr><th>${ROWS[i]}</th>${row.map((value) => `<td>${value}</td>`).join('')}</tr>`)
    .join('');
  return (
    `<div class="scroll"><table><caption>${subject.caption}</caption>` +
    `<thead><tr><th>${subject.name}</th>${head}</tr></thead><tbody>${rows}</tbody></table></div>`
  );
}

export function tableQuestions(exam: number): Question[] {
  const random = randomFrom(`table${exam}`);
  const pick = pickFrom(random);
  const subject = SUBJECTS[exam % SUBJECTS.length];
  const subjectName = subject.name.toLowerCase();

  // Every row needs a different total, and must change between the first and the last year
  let data: number[][];
  do {
    data = ROWS.map(() => YEARS.map(() => 20 * (3 + randomIndex(random, 18))));
  } while (new Set(data.map(sum)).size < ROWS.length || data.some((row) => row[0] === row[4]));

  const table = tableHtml(subject, data);
  const totals = data.map(sum);
  const questions: Question[] = [];
  const ask = (q: string, right: string | number, candidates: (string | number)[], solution: string[]) => {
    const wrong = [...new Set(candidates.map(String))]
      .filter((option) => option !== String(right))
      .slice(0, 3);
    if (wrong.length < 3) throw new Error(`Too few options for table ${exam}: ${q}`);
    questions.push(
      addQuestion({
        topic: 'data-interpretation',
        q: table + q,
        ...shuffleOptions([String(right), ...wrong], `t${exam}${questions.length + 1}`),
        solution,
        hint: 'Take only the numbers that you need from the table. Round them to compare quickly.',
      }),
    );
  };

  // 1. Change in per cent
  const row = pick([0, 1, 2, 3]);
  const [first, last] = [data[row][0], data[row][4]];
  const difference = Math.abs(last - first);
  const change = (difference / first) * 100;
  ask(
    `What was the ${last > first ? 'rise' : 'fall'} of ${subjectName} ${ROWS[row]} from 2021 to 2025, in per cent of 2021?`,
    percent(change),
    [percent((difference / last) * 100), percent(change / 2), percent(change + 12), percent(change * 1.5)],
    [
      `2021: ${first}. 2025: ${last}. Difference: ${difference}.`,
      `Divide by the old value: ${difference}/${first} = ${percent(change)}.`,
    ],
  );

  // 2. Largest total
  const best = totals.indexOf(Math.max(...totals));
  ask(`Which ${subjectName} has the largest total for the five years?`, ROWS[best], ROWS, [
    `Totals: ${ROWS.map((name, i) => `${name} ${totals[i]}`).join(', ')}.`,
    `The largest is ${ROWS[best]}.`,
  ]);

  // 3. Ratio
  const year = pick([1, 2, 3]);
  const [p, q] = [data[0][year], data[1][year]];
  ask(
    `What is the ratio of P to Q in ${YEARS[year]}?`,
    ratio(p, q),
    [ratio(q, p), ratio(p + 20, q), ratio(p, q + 20), ratio(p + 40, q)],
    [`P: ${p}. Q: ${q}.`, `Divide both by ${divisor(p, q)}: ${ratio(p, q)}.`],
  );

  // 4. Share of a year
  const shareYear = pick([0, 1, 2, 3, 4]);
  const column = data.map((values) => values[shareYear]);
  const yearTotal = sum(column);
  const part = column[2];
  const share = (part / yearTotal) * 100;
  ask(
    `What part of the total of ${YEARS[shareYear]} belongs to R?`,
    percent(share),
    [
      percent((part / (yearTotal - part)) * 100),
      percent(share + 6),
      percent(Math.abs(share - 5) + 1),
      percent(share * 1.4),
    ],
    [
      `Total of ${YEARS[shareYear]}: ${column.join(' + ')} = ${yearTotal}.`,
      `${part}/${yearTotal} = ${percent(share)}.`,
    ],
  );

  // 5. Average
  const averageRow = pick([0, 1, 3]);
  const total = totals[averageRow];
  const average = total / 5;
  ask(
    `What is the yearly average of ${ROWS[averageRow]} over the five years?`,
    average,
    [average + 12, average - 8, total / 4, average + 20],
    [`Sum: ${data[averageRow].join(' + ')} = ${total}.`, `${total} ÷ 5 = ${average}.`],
  );
  return questions;
}
