/*
 * MIT License
 *
 * Copyright (c) 2026 TQuasar <https://github.com/TQuasar/>
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */

import { spawn, execSync } from 'node:child_process';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = resolve(__dirname, '..');
const VITE_PORT = 4287;
const PROXY_PORT = 4288;
const PORTS = [VITE_PORT, PROXY_PORT];

function killProcessOnPort(port) {
  try {
    if (process.platform === 'win32') {
      const output = execSync(`netstat -ano -p tcp | findstr :${port}`, { encoding: 'utf8' });
      const match = output.match(/\s(\d+)\s*$/m);
      const pid = match ? Number(match[1]) : null;
      if (pid) execSync(`taskkill /F /PID ${pid}`);
    } else {
      const output = execSync(`lsof -ti tcp:${port}`, { encoding: 'utf8' }).trim();
      for (const pid of output.split(/\s+/).filter(Boolean)) {
        execSync(`kill -9 ${pid}`);
      }
    }
  } catch {}
}

for (const port of PORTS) {
  killProcessOnPort(port);
}

const viteCommand = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const vite = spawn(viteCommand, ['vite', '--host', '0.0.0.0', '--port', String(VITE_PORT), '--strictPort'], {
  cwd: rootDir,
  stdio: 'inherit',
  shell: true,
});

const proxy = spawn(process.platform === 'win32' ? 'node.exe' : 'node', ['localServer.cjs', `--port=${PROXY_PORT}`], {
  cwd: rootDir,
  stdio: 'inherit',
  shell: true,
});

const cleanup = () => {
  vite.kill('SIGTERM');
  proxy.kill('SIGTERM');
  process.exit(0);
};

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);

vite.on('exit', (code) => {
  if (code !== 0) process.exit(code ?? 1);
});

proxy.on('exit', (code) => {
  if (code !== 0) process.exit(code ?? 1);
});

console.log(`Fast dev startup: Vite on http://127.0.0.1:${VITE_PORT}, proxy on http://127.0.0.1:${PROXY_PORT}`);
