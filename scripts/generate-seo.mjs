/**
 * Demo 站点 SEO 构建脚本。
 * 读取菜单中声明的真实路由，在 Vite 构建产物里生成可抓取的静态 HTML、
 * robots.txt、sitemap.xml 与 GitHub Pages 的 SPA 404 回退页。
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptsDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(scriptsDir, '..');
const outDir = path.join(rootDir, 'dist-demo');
const templatePath = path.join(outDir, 'index.html');
const menuPath = path.join(rootDir, 'src', 'routes', 'menuConfig.ts');

if (!existsSync(templatePath)) {
  throw new Error('dist-demo/index.html not found. Run vite build first.');
}

const normalizeSiteUrl = value =>
  value.endsWith('/') ? value : `${value}/`;

const normalizeBase = value => {
  if (!value || value === '/') return '/';
  return value.endsWith('/') ? value : `${value}/`;
};

const siteUrl = normalizeSiteUrl(process.env.SITE_URL || 'https://panfenghong.github.io/zdy-ui/');
const base = normalizeBase(process.env.BASE_URL || process.env.BASE || '/zdy-ui/');
const siteName = 'Zdy Design';
const siteDescription =
  'Zdy Design 是面向 PC 与移动端场景的 React 组件库，提供按钮、表单、表格、弹窗、树形控件、图片预览等组件与完整文档。';

const escapeHtml = value =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const escapeXml = value =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const jsonForScript = value => JSON.stringify(value).replace(/</g, '\\u003c');

const routeUrl = route => {
  const pathname = route === '/' ? '' : `${route.replace(/^\//, '')}/`;
  return new URL(pathname, siteUrl).href;
};

const replaceSection = (html, startMarker, endMarker, content) => {
  const pattern = new RegExp(
    `${startMarker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[\\s\\S]*?${endMarker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`
  );
  return html.replace(pattern, `${startMarker}\n${content}\n    ${endMarker}`);
};

const routeMap = new Map();
routeMap.set('/', { label: `${siteName} - React PC 与移动端组件库`, kind: 'home' });
routeMap.set('/components/overview', { label: '组件总览', kind: 'overview' });

const menuSource = readFileSync(menuPath, 'utf8');
for (const line of menuSource.split(/\r?\n/)) {
  const match = line.match(
    /\{\s*id:\s*'[^']+',\s*label:\s*'([^']+)'[^\n]*path:\s*'([^']+)'/
  );
  if (!match) continue;
  const label = match[1];
  const route = match[2].split('?')[0];
  if (!routeMap.has(route)) {
    routeMap.set(route, { label, kind: route.startsWith('/components/') ? 'component' : 'page' });
  }
}

const componentLinks = [...routeMap.entries()]
  .filter(([route]) => route.startsWith('/components/') && route !== '/components/overview')
  .slice(0, 24)
  .map(
    ([route, info]) =>
      `<li><a href="${escapeHtml(routeUrl(route))}">${escapeHtml(info.label)}</a></li>`
  )
  .join('\n          ');

const getMeta = (route, info) => {
  if (info.kind === 'home') {
    return {
      title: `${siteName} - React PC 与移动端组件库`,
      description: siteDescription
    };
  }
  const title = `${info.label} - ${siteName} 文档`;
  return {
    title,
    description: `${info.label} 文档与示例，来自 ${siteName} React 组件库，包含属性说明、用法示例与移动端适配说明。`
  };
};

const buildHead = (route, info) => {
  const meta = getMeta(route, info);
  const url = routeUrl(route);
  const structuredData =
    info.kind === 'home'
      ? {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebSite',
              name: siteName,
              url: siteUrl,
              description: siteDescription,
              inLanguage: 'zh-CN'
            },
            {
              '@type': 'SoftwareApplication',
              name: 'zdy-design',
              applicationCategory: 'DeveloperApplication',
              operatingSystem: 'Web',
              url: siteUrl,
              description: siteDescription,
              offers: { '@type': 'Offer', 'price': '0', 'priceCurrency': 'USD' }
            }
          ]
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: meta.title,
          description: meta.description,
          url,
          inLanguage: 'zh-CN',
          publisher: { '@type': 'Organization', name: siteName, url: siteUrl }
        };

  return [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    '<meta name="robots" content="index,follow" />',
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    `<meta property="og:type" content="${info.kind === 'home' ? 'website' : 'article'}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<script type="application/ld+json">${jsonForScript(structuredData)}</script>`
  ].join('\n    ');
};

const buildRoot = (route, info) => {
  const homeUrl = routeUrl('/');
  const overviewUrl = routeUrl('/components/overview');
  const githubUrl = 'https://github.com/PanfengHong/zdy-ui';
  const npmUrl = 'https://www.npmjs.com/package/zdy-design';
  const style =
    "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:860px;margin:0 auto;padding:64px 24px;color:#0f172a;line-height:1.7";

  if (info.kind === 'home') {
    return `
      <noscript>
        <main class="seo-preboot" style="${style}">
          <h1>${escapeHtml(getMeta(route, info).title)}</h1>
          <p>${escapeHtml(siteDescription)}</p>
          <h2>快速开始</h2>
          <pre><code>npm install zdy-design</code></pre>
          <h2>组件导航</h2>
          <ul>
            <li><a href="${escapeHtml(overviewUrl)}">组件总览</a></li>
            ${componentLinks}
          </ul>
          <p><a href="${githubUrl}">GitHub 仓库</a> · <a href="${npmUrl}">npm 包</a></p>
        </main>
      </noscript>`;
  }

  return `
      <noscript>
        <main class="seo-preboot" style="${style}">
          <p><a href="${escapeHtml(homeUrl)}">Zdy Design 首页</a> / ${escapeHtml(info.label)}</p>
          <h1>${escapeHtml(getMeta(route, info).title)}</h1>
          <p>${escapeHtml(getMeta(route, info).description)}</p>
          <p><a href="${escapeHtml(overviewUrl)}">查看全部组件</a> · <a href="${githubUrl}">GitHub 仓库</a></p>
        </main>
      </noscript>`;
};

const restoreScript = `
    <script>
      (function () {
        var target = sessionStorage.getItem('zdy-redirect');
        if (!target) return;
        sessionStorage.removeItem('zdy-redirect');
        history.replaceState(null, '', ${JSON.stringify(base)} + target.replace(/^\\//, ''));
      })();
    </script>`;

const template = readFileSync(templatePath, 'utf8');

for (const [route, info] of routeMap) {
  let html = template;
  html = replaceSection(html, '<!-- SEO_HEAD:start -->', '<!-- SEO_HEAD:end -->', buildHead(route, info));
  html = replaceSection(html, '<!-- SEO_ROOT:start -->', '<!-- SEO_ROOT:end -->', buildRoot(route, info));
  html = html.replace('</head>', `${restoreScript}\n  </head>`);

  const segments = route === '/' ? [] : route.split('/').filter(Boolean);
  const outputPath = path.join(outDir, ...segments, 'index.html');
  mkdirSync(path.dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, html, 'utf8');
}

const homeHtml = readFileSync(path.join(outDir, 'index.html'), 'utf8');
const notFoundScript = `
    <script>
      (function () {
        var base = ${JSON.stringify(base)};
        if (location.pathname.indexOf(base) !== 0) return;
        var target = location.pathname.slice(base.length);
        sessionStorage.setItem('zdy-redirect', target);
        location.replace(base + '?/' + target.replace(/^\\//, ''));
      })();
    </script>`;
writeFileSync(
  path.join(outDir, '404.html'),
  homeHtml.replace('</head>', `${notFoundScript}\n  </head>`),
  'utf8'
);

const now = new Date().toISOString().slice(0, 10);
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...[...routeMap.keys()].map(route => {
    const priority =
      route === '/' ? '1.0' : route === '/components/overview' ? '0.9' : route.startsWith('/components/') ? '0.7' : '0.6';
    return [
      '  <url>',
      `    <loc>${escapeXml(routeUrl(route))}</loc>`,
      `    <lastmod>${now}</lastmod>`,
      `    <priority>${priority}</priority>`,
      '  </url>'
    ].join('\n');
  }),
  '</urlset>',
  ''
].join('\n');
writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap, 'utf8');

const robots = [
  'User-agent: *',
  'Allow: /',
  '',
  'User-agent: Googlebot',
  'Allow: /',
  '',
  'User-agent: Bingbot',
  'Allow: /',
  '',
  'User-agent: OAI-SearchBot',
  'Allow: /',
  '',
  'User-agent: ChatGPT-User',
  'Allow: /',
  '',
  'User-agent: Claude-SearchBot',
  'Allow: /',
  '',
  'User-agent: Claude-User',
  'Allow: /',
  '',
  'User-agent: PerplexityBot',
  'Allow: /',
  '',
  `Sitemap: ${siteUrl}sitemap.xml`,
  ''
].join('\n');
writeFileSync(path.join(outDir, 'robots.txt'), robots, 'utf8');

console.log(`SEO files generated for ${routeMap.size} routes.`);
