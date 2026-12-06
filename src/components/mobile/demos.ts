import type { DemoConfig } from '../../pages/Components/Demo/types';

// 文档站按需加载各组件 demo，避免进入任意组件页时一次性加载全部示例
const demoModules = import.meta.glob<{ default: DemoConfig }>('./*/demo.tsx');

export const mobileDemoLoaders: Record<string, () => Promise<DemoConfig>> = Object.fromEntries(
  Object.entries(demoModules).map(([path, load]) => {
    const name = path.split('/')[1] ?? '';
    return [name, () => load().then(module => module.default)];
  })
);
