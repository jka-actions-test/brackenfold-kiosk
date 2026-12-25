import { readFileSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';

const pages = resolve(join(import.meta.dirname, '..', 'files'));

export async function openFile(name) {
  const filePath = resolve(pages, name);
  if (filePath !== pages && !filePath.startsWith(pages + sep)) {
    throw new Error('Invalid file path');
  }
  return readFileSync(filePath, 'utf8');
}
