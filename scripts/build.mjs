/**
 * 组件库构建入口（跨平台）
 *
 * 步骤：
 *   1. ES 构建：多入口，产出 dist/*.js + 每组件独立 CSS
 *   2. CJS 构建：多入口，产出 dist/*.cjs.js，兼容 require
 *   3. 生成类型声明（tsc）
 *   4. 生成 barrel 与 package.json exports
 *   5. 合并全量 CSS 为 dist/zdy-design.css（styles.css 入口）
 *
 * 用法：
 *   node scripts/build.mjs        # 完整构建
 *   node scripts/build.mjs es     # 仅 ES 构建
 *   node scripts/build.mjs cjs    # 仅 CJS 构建
 */
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';

const rootDir = resolve(import.meta.dirname, '..');
const distDir = resolve(rootDir, 'dist');

const step = process.argv[2] || 'all';

function runNode(script, args = [], env = {}) {
  execFileSync(process.execPath, [script, ...args], {
    cwd: rootDir,
    stdio: 'inherit',
    env: { ...process.env, ...env },
  });
}

function viteBuild(format) {
  const viteBin = resolve(rootDir, 'node_modules/vite/bin/vite.js');
  if (!existsSync(viteBin)) {
    throw new Error(`找不到 Vite 可执行文件：${viteBin}`);
  }
  runNode(viteBin, ['build'], { BUILD_FORMAT: format });
}

function buildTypes() {
  const tscBin = resolve(rootDir, 'node_modules/typescript/bin/tsc');
  runNode(tscBin, ['-p', 'tsconfig.types.json']);
}

function generateBarrels() {
  runNode(resolve(rootDir, 'scripts/generate-barrels.mjs'));
}

// 将 tokens + 所有组件 CSS 合并为单个全量 CSS，供 `zdy-design/styles.css` 使用
function bundleCss() {
  const tokensCss = readFileSync(resolve(rootDir, 'src/styles/tokens.less'), 'utf-8')
    .replace(/^\s*\/\/.*$/gm, '')
    .trim();

  const cssFiles = readdirSync(distDir)
    .filter((file) => file.endsWith('.css') && file !== 'zdy-design.css')
    .sort();

  const content = [tokensCss, ...cssFiles.map((file) => readFileSync(join(distDir, file), 'utf-8'))]
    .join('\n')
    .trim();

  writeFileSync(resolve(distDir, 'zdy-design.css'), content + '\n', 'utf-8');
  console.log(`✓ 已合并全量 CSS → dist/zdy-design.css（${cssFiles.length} 个样式文件）`);
}

if (step === 'es') {
  viteBuild('es');
} else if (step === 'cjs') {
  viteBuild('cjs');
} else {
  viteBuild('es');
  viteBuild('cjs');
  buildTypes();
  generateBarrels();
  bundleCss();
  console.log('✅ 构建完成：dist/index.js（ESM）+ dist/zdy-design.cjs（CJS）+ dist/zdy-design.css');
}
