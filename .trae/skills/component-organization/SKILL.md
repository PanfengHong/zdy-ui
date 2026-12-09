---
name: component-organization
description: 组件代码分层与放置规范，说明 public、shared、internal、hooks 的职责边界，以及公共逻辑该放 hook 还是 internal。当新增或迁移组件、判断文件应放哪一层时使用。不用于具体组件 API 设计。
---

# 组件分层与放置规范

新增或迁移组件代码前，先确定它属于哪一层，再创建文件。

## 目录职责

| 目录 | 放什么 | 不放什么 |
| --- | --- | --- |
| `src/components/pc/<Name>/`、`src/components/mobile/M<Name>/` | 对外导出的组件及其 `types`、样式、`demo.tsx` | 与公开 API 无关的内部实现 |
| `src/components/shared/` | PC 与移动端公开组件共用的实现：共享 `types`、`useXxx` hook，以及确实会随公开组件对外生效的子组件（如 `shared/Icon/Icon.tsx`） | 与具体公开组件无归属关系的通用组件或基础设施 |
| `src/components/internal/` | 不对外导出的组件、渲染结构、样式，以及仅供这些内部实现使用的能力（如 `internal/Sortable`、`internal/Picker`、`internal/FileViewer`） | 公开组件入口、demo |
| `src/hooks/` | 与具体组件解耦、可跨模块复用的通用 hook，并在 `src/hooks/index.ts` 导出 | JSX、组件样式 |

## 判定顺序

1. 该文件会作为公开组件或类型被使用者引用吗？是 → 放对应的 `pc/` 或 `mobile/`；若 PC 与移动端共用同一份公开实现，可放 `shared/`。
2. 会产出 JSX、Less，或必须依赖特定渲染结构才能工作吗？是 → `internal/`。
3. 只封装状态、计算或副作用，不产出任何 UI 吗？是 → hook。
4. 该 hook 只服务一个公开组件吗？是 → 放该组件目录内。
5. 该 hook 被 PC 与移动端公开组件共同使用吗？是 → `shared/<Domain>/useXxx.ts`。
6. 该 hook 与具体组件无关、可跨模块复用吗？是 → `src/hooks/` 并在 `index.ts` 导出。

## 关键约束

- 禁止把未对外导出的 TSX/Less 组件放进 `shared/`；这类代码放 `internal/`。
- `internal/` 可以引用 `shared/` 的 hook 与 types，也可以被多个公开组件引用。
- 公开组件目录不要直接依赖只服务其他组件的 `internal/` 实现；需要复用时先沉淀为 hook 或共享契约。
- 迁移目录后同步更新引用，并用 `rg "旧路径"` 确认无残留。

## 自检

- 新增组件是否在正确的 `pc/` / `mobile/` 目录，并补充了 demo 与 API 文档？
- `shared/` 中是否新增了未导出的 TSX？若有，移到 `internal/`。
- 这段逻辑是纯 hook 还是带 JSX？前者进 hook 层，后者进 `internal/`。
