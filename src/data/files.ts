// Finds and reads the content files of the subject.
// Each subject is one folder in /content. Build another one with SUBJECT=<folder> npm run build.
import fs from 'node:fs';
import path from 'node:path';

export const subject = process.env.SUBJECT || 'electronic-science';
export const contentFolder = path.join(process.cwd(), 'content');
export const subjectFolder = path.join(contentFolder, subject);

const inSubject = (parts: string[]) => path.join(subjectFolder, ...parts);

export const exists = (...parts: string[]) => fs.existsSync(inSubject(parts));
export const read = (...parts: string[]) => fs.readFileSync(inSubject(parts), 'utf8');
/** The text of a file, or nothing when the subject does not have it. */
export const readIfThere = (...parts: string[]) => (exists(...parts) ? read(...parts) : '');
export const readJson = <T>(...parts: string[]) => JSON.parse(read(...parts)) as T;
export const list = (...parts: string[]) => (exists(...parts) ? fs.readdirSync(inSubject(parts)).sort() : []);

/** Cuts a text into blocks at every line that starts with the mark. The mark itself is removed. */
export const blocks = (text: string, mark: string) =>
  text
    .split(new RegExp(`^${mark}`, 'm'))
    .slice(1)
    .map((block) => block.trim());
