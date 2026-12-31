import { unitLabel, type FormulaSheet } from '../data/index.ts';

/** "Basics" or "Unit 3" */
export const sheetName = ({ unit }: FormulaSheet) => (unit.id === 'u0' ? 'Basics' : unitLabel(unit));
