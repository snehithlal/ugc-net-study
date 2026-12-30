// Lucide line icons, inlined.
import fs from 'node:fs'; import path from 'node:path';
export const icon = (name, cls = '') => fs.readFileSync(path.join(process.cwd(), 'node_modules/lucide-static/icons', name + '.svg'), 'utf8').replace(/<!--[\s\S]*?-->\s*/, '').replace(/class="[^"]*"/, `class="ic ${cls}" aria-hidden="true"`).replace(/\s(width|height)="24"/g, '').replace(/\n\s*/g, ' ');
