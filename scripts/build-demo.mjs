/**
 * 跨平台的 demo 构建入口。
 * 避免在 npm scripts 中使用 `BUILD_MODE=demo` 这类 Unix 内联环境变量语法。
 */
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptsDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(scriptsDir, '..');

const run = (file, args = []) => {
  const result = spawnSync(process.execPath, [file, ...args], {
    cwd: rootDir,
    stdio: 'inherit',
    env: process.env
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
};

process.env.BUILD_MODE = 'demo';
run(path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js'), ['build']);
run(path.join(scriptsDir, 'generate-seo.mjs'));
