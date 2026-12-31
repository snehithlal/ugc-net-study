// Helpers for the number problems.
// Every problem has a make(pick) function. It chooses fresh values with pick(), computes the answer
// and returns the question. Answers are never typed by hand.

export type Pick = <T>(choices: readonly T[]) => T;

export interface MadeProblem {
  q: string;
  ans: string | number;
  /** Wrong answers. The first three that differ from the right one are used. */
  wrong: (string | number)[];
  /** The solution, one step on each line. */
  sol: string;
}

export interface Problem {
  level: 'E' | 'M' | 'H';
  /** How many versions of this problem a lesson gets. Default: 5. */
  count?: number;
  /** Returns null when the chosen values do not make a good problem. */
  make(pick: Pick): MadeProblem | null;
}

/** Problems by lesson slug. */
export type ProblemSet = Record<string, Problem[]>;

/** The thermal voltage at room temperature, in volts. */
export const VT = 0.026;

/** A readable number: 0.00001 becomes 1 × 10⁻⁵, and the minus sign is a real one. */
export function f(value: number, digits = 2): string {
  const size = Math.abs(value);
  if (size !== 0 && (size >= 1e5 || size < 1e-3)) {
    const exponent = Math.floor(Math.log10(size));
    const front = +(value / 10 ** exponent).toFixed(2);
    return `${front} × 10<sup>${String(exponent).replace('-', '−')}</sup>`;
  }
  return String(+value.toFixed(digits)).replace('-', '−');
}

/** Makes a formatter that adds a unit: u('V')(5) is "5 V". */
export const u =
  (unit: string, digits?: number) =>
  (value: number): string =>
    `${f(value, digits)}${unit ? ' ' + unit : ''}`;

/** A power of ten: p10(3) is 10³. */
export const p10 = (exponent: number | string) => `10<sup>${exponent}</sup>`;

/** A hexadecimal number as written in assembly: hex(255, 2) is FFH. */
export const hex = (value: number, width = 4) => value.toString(16).toUpperCase().padStart(width, '0') + 'H';

type Values = Record<string, readonly unknown[]>;
type Picked<V extends Values> = { [K in keyof V]: V[K][number] };
type Answer = number | string;
/** [question, answer, unit, wrong answers, solution]. In the solution, @ stands for the answer. */
type Parts = readonly [string, Answer, string, readonly Answer[], string];

/**
 * The short way to write a problem:
 *   num('E', { a: [1, 2], b: [3, 4] }, ({ a, b }) => [question, answer, unit, wrong, solution], { n: 5, d: 2 })
 * n is the number of versions, d the number of digits. Return null to skip a set of values.
 * Close wrong answers are added by itself when fewer than three are given.
 */
export function num<const V extends Values>(
  level: Problem['level'],
  values: V,
  build: (picked: Picked<V>) => Parts | null | false | undefined,
  { n = 5, d = 2 }: { n?: number; d?: number } = {},
): Problem {
  return {
    level,
    count: n,
    make(pick) {
      const picked = Object.fromEntries(Object.entries(values).map(([name, list]) => [name, pick(list)]));
      const parts = build(picked as Picked<V>);
      if (!parts) return null;
      const [question, answer, unit, wrong, solution] = parts;
      const show = (value: Answer) => (typeof value === 'number' ? u(unit, d)(value) : String(value));
      return {
        q: question,
        ans: show(answer),
        wrong: [...wrong, ...closeValues(answer)].map(show),
        sol: solution.replace(/@/g, `<b>${show(answer)}</b>`),
      };
    },
  };
}

function closeValues(answer: Answer): number[] {
  if (typeof answer !== 'number') return [];
  const isSmallCount = Number.isInteger(answer) && answer < 12;
  return isSmallCount
    ? [answer + 1, answer + 2, Math.max(0, answer - 1), answer + 3]
    : [answer * 2, answer / 2, answer * 4, answer * 1.5];
}
