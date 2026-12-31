// "(A) ... (B) ... (C) ..." is hard to read in one block.
// This puts each statement on its own line, and the two sides of a matching question next to each other.

interface Label {
  at: number;
  length: number;
  name: string;
}
type Item = [name: string, text: string];

const LABEL_SETS = [
  { left: ['A', 'B', 'C', 'D', 'E'], right: ['I', 'II', 'III', 'IV', 'V'] },
  { left: ['a', 'b', 'c', 'd', 'e'], right: ['i', 'ii', 'iii', 'iv', 'v'] },
];

/** Finds (A), (B), (C) ... in this order. Stops at the first one that is missing. */
function findLabels(text: string, names: string[]): Label[] {
  const found: Label[] = [];
  let from = 0;
  for (const name of names) {
    const match = new RegExp(`(^|\\s)\\(${name}\\)\\s`).exec(text.slice(from));
    if (!match) break;
    found.push({ at: from + match.index + match[1].length, length: match[0].length - match[1].length, name });
    from += match.index + match[0].length - 1;
  }
  return found;
}

const cutAt = (text: string, labels: Label[]): Item[] =>
  labels.map(({ at, length, name }, i) => [
    name,
    text
      .slice(at + length, labels[i + 1]?.at)
      .trim()
      .replace(/[,;]$/, ''),
  ]);

const listOf = (items: Item[]) =>
  `<ul class="st">${items.map(([name, text]) => `<li><b>${name}</b><span>${text}</span></li>`).join('')}</ul>`;

export function layoutStatements(text: string): string {
  for (const set of LABEL_SETS) {
    const labels = findLabels(text, set.left);
    if (labels.length < 3) continue;

    const intro = text.slice(0, labels[0].at).trim();
    const items = cutAt(text, labels);
    const last = items.at(-1)!;

    // A matching question: the last item on the left is followed by (I), (II), (III) ...
    const rightLabels = findLabels(last[1], set.right);
    if (rightLabels.length > 2) {
      const right = cutAt(last[1], rightLabels);
      last[1] = last[1].slice(0, rightLabels[0].at).replace(/[\s,;:]*(with|and)?[\s:]*$/, '');
      right.at(-1)![1] = right.at(-1)![1].replace(/\.$/, '');
      return `${intro}<div class="pair">${listOf(items)}${listOf(right)}</div>`;
    }

    // Statements, often followed by a sentence such as "Correct are"
    const sentence = /^(.*?[^.])\.\s+([A-Z].*)$/s.exec(last[1]);
    last[1] = sentence ? sentence[1] : last[1].replace(/\.$/, '');
    return `${intro}${listOf(items)}${sentence ? sentence[2] : ''}`;
  }
  return text;
}
