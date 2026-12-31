// The cards on the "choose a subject" page.
import fs from 'node:fs';
import path from 'node:path';
import { contentFolder } from './files.ts';

export interface Subject {
  id: string;
  code: number | string;
  title: string;
  text: string;
  /** Where this subject is served, seen from the start page. */
  href: string;
}

export const subjects: Subject[] = JSON.parse(
  fs.readFileSync(path.join(contentFolder, 'subjects.json'), 'utf8'),
);
