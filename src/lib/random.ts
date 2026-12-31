// Repeatable "random" choices. The same seed always gives the same result,
// so every build makes the same questions and saved progress stays correct.

export type Random = () => number;

/** A short text for any text. Used in question ids: do not change it, or saved progress is lost. */
export function hash(text: string): string {
  let h = 2166136261;
  for (const character of text) h = Math.imul(h ^ character.codePointAt(0)!, 16777619);
  return (h >>> 0).toString(36);
}

/** Like Math.random, but repeatable (the mulberry32 method). */
export function randomFrom(seed: string): Random {
  let state = parseInt(hash(seed), 36) >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const randomIndex = (random: Random, length: number) => Math.floor(random() * length);
export const pickFrom =
  (random: Random) =>
  <T>(list: readonly T[]): T =>
    list[randomIndex(random, list.length)];

export interface Shuffled<T> {
  value: T;
  /** The place of this item before the shuffle. */
  from: number;
}

/** A new order that still knows where each item came from. */
export function shuffle<T>(list: readonly T[], seed: string): Shuffled<T>[] {
  const random = randomFrom(seed);
  const result = list.map((value, from) => ({ value, from }));
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomIndex(random, i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export const shuffledValues = <T>(list: readonly T[], seed: string): T[] =>
  shuffle(list, seed).map((item) => item.value);

/** Mixes answer options. The right one stands first in the list that comes in. */
export function shuffleOptions(
  options: readonly string[],
  seed: string,
): { options: string[]; answer: number } {
  const mixed = shuffle(options, seed);
  return { options: mixed.map((item) => item.value), answer: mixed.findIndex((item) => item.from === 0) };
}
