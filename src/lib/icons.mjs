// Lucide line icons, inlined.
import fs from 'node:fs'; import path from 'node:path';
export const icon = (name, cls = '') => fs.readFileSync(path.join(process.cwd(), 'node_modules/lucide-static/icons', name + '.svg'), 'utf8').replace(/<!--[\s\S]*?-->\s*/, '').replace(/class="[^"]*"/, `class="ic ${cls}" aria-hidden="true"`).replace(/\s(width|height)="24"/g, '').replace(/\n\s*/g, ' ');
export const unitIcon = { u0: 'sprout', u1: 'atom', u2: 'microchip', u3: 'waypoints', u4: 'audio-waveform', u5: 'binary', u6: 'cpu', u7: 'radio-tower', u8: 'satellite-dish', u9: 'zap', u10: 'gauge', p1: 'graduation-cap' };
