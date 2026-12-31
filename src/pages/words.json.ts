// The word list and the symbols of the formulas, for a tap on a word or a formula.
import { symbolsForBrowser, unitIds, words } from '../data/index.ts';
import type { MeaningData } from '../browser/data.ts';

const data: MeaningData = { words, units: unitIds, ...symbolsForBrowser() };
export const GET = () => Response.json(data);
