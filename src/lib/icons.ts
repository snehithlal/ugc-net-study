// Line icons from the Lucide set, written into the page.
import fs from 'node:fs';
import path from 'node:path';

const FOLDER = path.join(process.cwd(), 'node_modules/lucide-static/icons');

export const icon = (name: string, className = '') =>
  fs
    .readFileSync(path.join(FOLDER, `${name}.svg`), 'utf8')
    .replace(/<!--[\s\S]*?-->\s*/, '')
    .replace(/class="[^"]*"/, `class="ic ${className}" aria-hidden="true"`)
    .replace(/\s(width|height)="24"/g, '')
    .replace(/\n\s*/g, ' ');
