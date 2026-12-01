import { createHash } from 'node:crypto';
import { resolve, relative, isAbsolute } from 'node:path';

export function safePath(root, path) {
  if (!path || path.includes('\\') || path.split('/').some((part) => !part || part === '.' || part === '..')) throw new Error(`Invalid allowlist path: ${path}`);
  const result = resolve(root, path);
  const rel = relative(root, result);
  if (isAbsolute(path) || rel.startsWith('..') || isAbsolute(rel)) throw new Error('Path escaped allowed directory');
  return result;
}
export const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');

