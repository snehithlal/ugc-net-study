// Formula sheets, one for each unit.
import { inline } from '../lib/markdown.ts';
import { blocks, readIfThere } from './files.ts';
import { unitOfTopic, units } from './syllabus.ts';
import type { Unit } from './types.ts';

export interface FormulaRow {
  name: string;
  formula: string;
  note?: string;
}
export interface FormulaSheet {
  unit: Unit;
  groups: { slug: string; rows: FormulaRow[] }[];
}

/** formulas.txt: "# unit", "@lesson", then "name | formula | note" */
export const formulaSheets: FormulaSheet[] = blocks(readIfThere('formulas.txt'), '# ').map((block) => {
  const [id, ...lines] = block.split('\n');
  const groups: FormulaSheet['groups'] = [];
  for (const line of lines.filter((text) => text.trim())) {
    if (line.startsWith('@')) {
      const slug = line.slice(1).trim();
      if (!unitOfTopic[slug]) throw new Error(`Unknown lesson in formulas.txt: ${line}`);
      groups.push({ slug, rows: [] });
      continue;
    }
    const [name, formula, note] = line.split(' | ');
    if (!formula) throw new Error(`Bad formula line: ${line}`);
    // A wide space becomes a place where the line may break on a phone
    const breakable = formula.replace(/\\qquad|\\quad/g, '$ $');
    groups.at(-1)!.rows.push({ name: inline(name), formula: inline(breakable), note: note && inline(note) });
  }
  return { unit: units.find((unit) => unit.id === id)!, groups };
});

export const hasFormulas = (unitId: string) => formulaSheets.some((sheet) => sheet.unit.id === unitId);
