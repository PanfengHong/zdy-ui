import { defineConfig, type UserConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { readdirSync, readFileSync, statSync, existsSync } from 'fs';
import { execFileSync } from 'child_process';
import dts from 'vite-plugin-dts';

const dirname = import.meta.dirname;

// Shared logic: run `git log` and parse into commit objects
function getGitLogData(count: number = 50) {
  try {
    // 使用 execFileSync 直接传参数，避免 Windows cmd 对 | 和 %ad 的解析
    const output = execFileSync(
      'git',
      ['log', '--pretty=format:%H|%ad|%s|%an', '--date=short', '-n', String(count)],
      { cwd: dirname, encoding: 'utf-8' }
    );
    return output.trim().split('\n').map(line => {
      const [hash, date, message, author] = line.split('|');
      return {
        hash: hash?.substring(0, 7) || '',
        date: date || '',
        message: message || '',
        author: author || '',
      };
    }).filter(commit => commit.hash);
  } catch {
    return [];
  }
}

const gitLogPlugin = () => ({
  name: 'git-log-plugin',
  // Dev mode: serve as API middleware
  configureServer(server: any) {
    server.middlewares.use('/api/git-log', (req: any, res: any) => {
      res.setHeader('Content-Type', 'application/json');
      const count = parseInt(req.url?.split('?count=')[1] || '20', 10);
      res.end(JSON.stringify(getGitLogData(count)));
    });
  },
  // Build mode: provide git data via virtual module so it's baked into the bundle
  resolveId(id: string) {
    if (id === 'virtual:git-log') return '\0virtual:git-log';
    return null;
  },
  load(id: string) {
    if (id === '\0virtual:git-log') {
      const commits = getGitLogData(50);
      return `export default ${JSON.stringify(commits)}`;
    }
    return null;
  },
});

/**
 * CSS-in-JS 注入插件
 *
 * Vite library 模式下 cssCodeSplit: true 会把 CSS 提取为独立文件，
 * JS chunk 不会引用它们，导致业务侧 import 组件后样式丢失。
 *
 * 此插件在 generateBundle 阶段，利用 Vite 的 chunk.viteMetadata.importedCss
 * 将每个 chunk 关联的 CSS 内容作为字符串注入到 JS 前面，
 * 运行时自动创建 <style> 标签注入样式，实现"零手动 CSS 引入"。
 *
 * 同时处理 UMD 构建（cssCodeSplit: false）的情况：
 * 此时所有 CSS 在一个文件中，viteMetadata.importedCss 可能为空，
 * 需要手动查找 bundle 中的 CSS asset 并注入到唯一的 JS chunk。
 */
function injectCssIntoJs(): Plugin {
  return {
    name: 'inject-css-into-js',
    enforce: 'post',
    apply: 'build',
    generateBundle(_options, bundle) {
      // 组件样式不再各自内联令牌，构建时统一补一份令牌：
      // UMD 写入 CSS 资源，ES 在注入 JS 时前置（运行时去重，全局只出现一次）
      const tokensCss = readFileSync(
        path.resolve(dirname, 'src/styles/tokens.less'),
        'utf-8'
      )
        .replace(/^\s*\/\/.*$/gm, '')
        .trim();

      // 收集所有 CSS asset（用于 UMD fallback）
      const allCssAssets: Record<string, string> = {};
      for (const [fileName, asset] of Object.entries(bundle)) {
        if (fileName.endsWith('.css') && asset.type === 'asset') {
          let source = asset.source as string;
          // UMD 产物需要独立的 styles.css 也包含令牌；ES 产物统一在注入 JS 时补一次。
          // 注意：组件样式中的 var(--zdy-*) 引用不算令牌声明，需匹配 `--zdy-xxx:` 定义。
          const hasTokenDeclarations = /--zdy-[\w-]+\s*:/.test(source);
          if (isUMDBuild && !hasTokenDeclarations) {
            source = `${tokensCss}\n${source}`;
            asset.source = source;
          }
          allCssAssets[fileName] = source;
        }
      }

      let injectedCount = 0;
      const consumedCssFiles = new Set<string>();

      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== 'chunk') continue;

        // 入口 chunk 仅做 re-export，样式由其依赖的组件 chunk 各自注入。
        // 若在入口注入，Rolldown 会把全量 CSS 聚合进每个入口（单组件入口膨胀 360KB+）。
        if (chunk.isEntry && !isUMDBuild) continue;

        // 方式一：通过 viteMetadata.importedCss 查找（ES/CJS 构建，cssCodeSplit: true）
        const importedCss = (chunk as any).viteMetadata?.importedCss as Set<string> | undefined;
        const cssFiles = importedCss ? Array.from(importedCss) : [];

        // 方式二：UMD fallback — 单入口构建没有 importedCss，注入所有 CSS
        if (isUMDBuild && cssFiles.length === 0 && Object.keys(allCssAssets).length > 0) {
          if (chunk.facadeModuleId != null) {
            cssFiles.push(...Object.keys(allCssAssets));
          }
        }

        if (cssFiles.length === 0) continue;

        let cssText = '';
        for (const cssFile of cssFiles) {
          if (allCssAssets[cssFile]) {
            cssText += allCssAssets[cssFile] + '\n';
            consumedCssFiles.add(cssFile);
          }
        }

        if (cssText) {
          // SSR 安全：typeof document === 'undefined' 时跳过
          let injection = '';
          if (!isUMDBuild) {
            // 令牌全局只注入一次：多个组件 chunk 同时加载时共享同一份 :root 声明，
            // 避免 DevTools Elements 面板为每个元素序列化大量重复的继承规则
            injection += `(function(){if(typeof document==='undefined')return;if(document.querySelector('style[data-zdy-tokens]'))return;var s=document.createElement('style');s.setAttribute('data-zdy-tokens','');s.textContent=${JSON.stringify(tokensCss)};document.head.appendChild(s);})();\n`;
          }
          injection += `(function(){if(typeof document==='undefined')return;var s=document.createElement('style');s.setAttribute('data-zdy-css','');s.textContent=${JSON.stringify(cssText)};document.head.appendChild(s);})();\n`;
          // CJS 产物顶部有 "use strict" 指令，注入代码必须放在其后以保持严格模式
          const strictPrefix = '"use strict";';
          chunk.code = chunk.code.startsWith(strictPrefix)
            ? strictPrefix + injection + chunk.code.slice(strictPrefix.length)
            : injection + chunk.code;
          injectedCount++;
        }
      }

      if (injectedCount > 0) {
        console.log(`✓ [injectCssIntoJs] Injected CSS into ${injectedCount} JS chunk(s)`);
      }

      if (!isUMDBuild) {
        const unconsumedCss = Object.keys(allCssAssets).filter((f) => !consumedCssFiles.has(f));
        if (unconsumedCss.length > 0) {
          console.warn(`⚠ [injectCssIntoJs] CSS 未被任何 chunk 注入: ${unconsumedCss.join(', ')}`);
        }
      }
    },
  };
}

function getComponentEntries(dir: string, prefix: string): Record<string, string> {
  const entries: Record<string, string> = {};
  const fullDir = path.resolve(dirname, dir);
  try {
    const items = readdirSync(fullDir);
    for (const item of items) {
      const itemPath = path.join(fullDir, item);
      try {
        const stat = statSync(itemPath);
        if (stat.isDirectory() && existsSync(path.join(itemPath, 'index.ts'))) {
          entries[`${prefix}/${item}`] = itemPath;
        }
      } catch { }
    }
  } catch { }
  return entries;
}

const isUMDBuild = process.env.BUILD_FORMAT === 'umd';
const isCJSBuild = process.env.BUILD_FORMAT === 'cjs';
const isDemoBuild = process.env.BUILD_MODE === 'demo';

const pcComponentEntries = getComponentEntries('src/components/pc', 'pc');
const mobileComponentEntries = getComponentEntries('src/components/mobile', 'mobile');

const esEntry = {
  index: path.resolve(dirname, 'src/index.ts'),
  'pc/index': path.resolve(dirname, 'src/components/pc/index.ts'),
  'mobile/index': path.resolve(dirname, 'src/components/mobile/index.ts'),
  ...pcComponentEntries,
  ...mobileComponentEntries,
};

const umdEntry = path.resolve(dirname, 'src/index.ts');

// GitHub Pages base: <repo-name>/ (project site), auto-override via BASE_URL env in CI
// e.g. https://PanfengHong.github.io/zdy-ui/  =>  base = /zdy-ui/
const pagesBase = process.env.BASE_URL ||
  process.env.BASE ||
  (isDemoBuild ? '/zdy-ui/' : '/');

export default defineConfig((): UserConfig => {
  // ============== Demo (SPA) build for GitHub Pages ==============
  if (isDemoBuild) {
    return {
      plugins: [react(), gitLogPlugin()],
      base: pagesBase,
      resolve: {
        alias: {
          '@': path.resolve(dirname, './src'),
        },
      },
      build: {
        // 不清空目录，避免沙箱环境下删除旧静态页失败；SEO 脚本会覆盖全部已知路由。
        emptyOutDir: false,
        outDir: path.resolve(dirname, 'dist-demo'),
      },
    };
  }

  // ============== Library build ==============
  return {
    plugins: [
      react({
        jsxRuntime: 'automatic',
      }),
      gitLogPlugin(),
      injectCssIntoJs(),
      dts({
        tsconfigPath: './tsconfig.json',
        include: ['src/**/*'],
        exclude: ['src/**/*.test.tsx']
      })
    ],
    resolve: {
      alias: {
        '@': path.resolve(dirname, './src'),
      },
    },
    build: {
      // 仅 ES 首轮清空 dist；CJS 轮次需保留上一轮产物
      emptyOutDir: !isUMDBuild && !isCJSBuild,
      cssCodeSplit: !isUMDBuild,
      lib: {
        entry: isUMDBuild ? umdEntry : esEntry,
        name: 'ZdyDesign',
        fileName: (format: string, entryName: string) => {
          if (format === 'umd') return 'zdy-design.umd.js';
          if (format === 'cjs') {
            // 根入口产出 package.json 中 main 指向的固定文件名。
            // 扩展名必须是 .cjs：package.json 为 type: module，.js 会被当作 ESM。
            return entryName === 'index' ? 'zdy-design.cjs' : `${entryName}.cjs`;
          }
          return `${entryName}.js`;
        },
        formats: isUMDBuild ? ['umd'] : isCJSBuild ? ['cjs'] : ['es'],
      },
      rollupOptions: {
        external: [/^react(-dom)?(\/.+)?$/],
        output: {
          // 组件入口只有 default 导出，auto 让 CJS 侧直接 module.exports = 组件，
          // 根入口为具名导出时仍输出 exports.Button
          exports: 'auto' as const,
          globals: {
            react: 'React',
            'react-dom': 'ReactDOM',
          },
          assetFileNames: (assetInfo: { name?: string }) => {
            if (assetInfo.name && assetInfo.name.endsWith('.css')) {
              return assetInfo.name.replace(/assets\//, '');
            }
            return 'assets/[name]-[hash][extname]';
          },
        },
      },
    },
  };
});
