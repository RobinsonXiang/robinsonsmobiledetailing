/**
 * Runs the Next.js CLI in a child process with NODE_OPTIONS stripped.
 *
 * Fixes crashes when the shell/global env sets Node's experimental
 * `--localstorage-file` without a valid path (broken localStorage shim:
 * "localStorage.getItem is not a function").
 */
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const nextCli = path.join(repoRoot, 'node_modules', 'next', 'dist', 'bin', 'next');

const nextArgs = process.argv.slice(2);
if (nextArgs.length === 0) {
  console.error('Usage: node scripts/run-next.mjs <next-args...>');
  process.exit(1);
}

const env = { ...process.env };
delete env.NODE_OPTIONS;

const child = spawn(process.execPath, [nextCli, ...nextArgs], {
  cwd: repoRoot,
  env,
  stdio: 'inherit',
});

child.on('error', (err) => {
  console.error(err);
  process.exit(1);
});

child.on('exit', (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code === null || code === undefined ? 1 : code);
});
