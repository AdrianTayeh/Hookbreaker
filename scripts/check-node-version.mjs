import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export function isSupportedNodeVersion(version) {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
  if (!match) return false;

  const [, major, minor] = match.map(Number);
  return major > 24 || (major === 24 && minor >= 15);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!isSupportedNodeVersion(process.versions.node)) {
    console.error(`Node.js 24.15.0 or later is required; found ${process.versions.node}.`);
    process.exitCode = 1;
  }
}
