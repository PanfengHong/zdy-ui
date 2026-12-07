# DevTools Elements 面板选中卡顿排查记录

> 现象：文档站（以及其他使用本组件库的项目）打开 Chrome / Edge 开发者工具后，在 Elements 面板点选元素明显卡顿，其他项目无此问题。

## 结论（根因）

设计令牌 `tokens.less` 中的 `:root { --zdy-* }` 声明，被 `variables.less` 以普通 `@import` 引入，而 `variables.less` 又被每个组件的 Less 引用。

结果：**每份组件样式都会内联一遍完整的令牌**，页面上出现多份完全相同的 `:root` 规则。

DevTools 选中元素时会调用 `CSS.getMatchedStylesForNode`，为元素及其每个祖先节点序列化**全部匹配规则（含继承规则）**。Signature 页的 html 继承链里出现了 **9 份 `:root`**（CDP 中每份序列化为 94 个 `cssProperties` 条目），Styles 面板每次选中要渲染约 750 行重复令牌，因此越选越卡。其他项目没有这种重复，所以不卡。

## 修复方案

### 1. 令牌只输出一次

`src/styles/variables.less`：改为 `reference` 引入，只保留 Less 编译期能力，不产生 CSS 输出。

```less
// tokens.less 仅包含 :root 上的 CSS 令牌输出，此处使用 reference 引入避免每个组件样式重复输出；
// 令牌由 global.less 统一输出一次，组件样式只保留 LESS 编译期变量。
@import (reference) './tokens.less';
```

`src/styles/global.less`：由全局样式统一输出令牌。

```less
@import "./variables.less";
@import "./tokens.less";
```

> 约定：**组件 Less 不得直接 `@import './tokens.less'`**，令牌只在全局样式输出一次。

### 2. 库构建补偿令牌并去重（`vite.config.ts` 的 `injectCssIntoJs` 插件）

组件样式不再内联令牌后，需要保证发布产物仍然可用：

- **ES 产物**：每个 JS chunk 注入 CSS 前，先判断 `style[data-zdy-tokens]` 是否存在，全局只注入一份令牌；
- **UMD 产物**：令牌写入 CSS 资源（`zdy-design.css`），可独立引入样式；
- 判断令牌是否已存在时不能用 `source.includes('--zdy-color-primary')`——组件里的 `var(--zdy-color-primary)` 引用也会命中，导致 UMD 实际没有注入令牌；应匹配声明定义：

```ts
const hasTokenDeclarations = /--zdy-[\w-]+\s*:/.test(source);
```

ES 注入示例：

```ts
let injection = '';
if (!isUMDBuild) {
  injection += `(function(){if(typeof document==='undefined')return;if(document.querySelector('style[data-zdy-tokens]'))return;var s=document.createElement('style');s.setAttribute('data-zdy-tokens','');s.textContent=${JSON.stringify(tokensCss)};document.head.appendChild(s);})();\n`;
}
injection += `(function(){if(typeof document==='undefined')return;var s=document.createElement('style');s.setAttribute('data-zdy-css','');s.textContent=${JSON.stringify(cssText)};document.head.appendChild(s);})();\n`;
chunk.code = injection + chunk.code;
```

## 验证数据

Dev 页面（Signature 页，选中 `.zdy-signature`）：

| 指标 | 修复前 | 修复后 |
| --- | --- | --- |
| html 继承链中 `:root` 份数 | 9 | 1 |
| 继承规则总数 | 67 | 59 |
| `CSS.getMatchedStylesForNode` 平均耗时 | 约 40ms | 约 31ms |

- Styles 面板的重复令牌行消失（体感改善主要来自这里）。
- ES 构建：每个入口 JS 中令牌声明 1 次（带运行时去重）；每个入口注入 1 份 CSS。
- UMD 构建：`dist/zdy-design.css` 与 `zdy-design.umd.js` 均只含 1 份令牌（`:root` 仅 1 个）。
- `npx tsc --noEmit` 通过；组件渲染逻辑未改动，视觉无回归。

## 排查方法（可复现）

1. 启动文档站（`npm run dev`）。
2. 用 CDP 连接浏览器，对目标元素调用：
   - `CSS.getMatchedStylesForNode`：观察返回结果中 `inherited` 链里 `:root` 规则的数量；
   - `CSS.getComputedStyleForNode`、`Overlay.highlightNode`：辅助观察高亮耗时。
3. 若发现同一份 `:root` 出现多次，检查是否有组件 Less 以普通 `@import` 引入了 `tokens.less`（或间接通过 `variables.less`）。
4. 构建产物检查（Node 一行统计）：

```bash
node -e "const fs=require('fs');const s=fs.readFileSync('dist/pc/Button.js','utf8');console.log((s.match(/--zdy-color-primary:/g)||[]).length,(s.match(/data-zdy-tokens/g)||[]).length)"
```

## 回归检查清单

- [ ] `src/styles/tokens.less` 只被 `global.less` 普通引入，其余位置一律 `(reference)` 或直接不引入。
- [ ] Style 面板中同一元素只出现 1 份 `:root` 令牌规则。
- [ ] ES 产物：每个入口 JS 令牌声明 1 次；`style[data-zdy-tokens]` 运行时只创建一次。
- [ ] UMD 产物：`zdy-design.css` 含 1 份令牌，且组件 `var(--zdy-*)` 引用正常生效。
- [ ] 单独引入 `zdy-design/styles.css` 时主题变量完整。

## 相关文件

- `src/styles/tokens.less`：令牌定义（`--zdy-*`）
- `src/styles/variables.less`：Less 变量与令牌引入方式
- `src/styles/global.less`：全局样式与令牌唯一输出点
- `vite.config.ts`：`injectCssIntoJs` 插件（令牌补偿与运行时去重）
