import { mobileDemoLoaders } from '../../../components/mobile/demos';
import { pcDemoLoaders } from '../../../components/pc/demos';
import type { DemoConfig } from './types';

// 缓存已加载的 demo 配置，避免在组件间切换时重复异步加载导致预览区闪烁
const demoConfigCache = new Map<string, DemoConfig>();

export const getDemoCacheKey = (name: string, isMobile: boolean) =>
  `${isMobile ? 'mobile' : 'pc'}:${name}`;

export const getCachedDemoConfig = (name: string, isMobile: boolean) =>
  demoConfigCache.get(getDemoCacheKey(name, isMobile));

export const setCachedDemoConfig = (name: string, isMobile: boolean, config: DemoConfig) => {
  demoConfigCache.set(getDemoCacheKey(name, isMobile), config);
};

// 供侧边栏悬浮时预取，缩短首次切换的空白时间
export const prefetchDemoConfig = (name: string, isMobile: boolean) => {
  const loader = isMobile ? mobileDemoLoaders[name] : pcDemoLoaders[name];
  if (!loader) return;
  const cacheKey = getDemoCacheKey(name, isMobile);
  if (demoConfigCache.has(cacheKey)) return;
  loader()
    .then(loaded => {
      demoConfigCache.set(cacheKey, loaded);
    })
    .catch(() => undefined);
};
