/**
 * Tabs 组件族共享 hook。
 * 统一受控/非受控激活项、重复点击与禁用守卫，并提供跳过禁用项的相邻页查找，
 * 供 PC 键盘导航和移动端手势翻页复用。
 */
import { useCallback } from 'react';
import { useControllableState } from '../../../hooks/useControllableState';
import type { TabsOption, UseTabsOptions, UseTabsResult } from './types';

const getFirstEnabledKey = (options: TabsOption[]) =>
  options.find(option => !option.disabled)?.key ?? options[0]?.key;

export function useTabs({
  activeKey,
  defaultActiveKey,
  onChange,
  options
}: UseTabsOptions): UseTabsResult {
  const [currentActiveKey, setActiveKey] = useControllableState<string | undefined>({
    value: activeKey,
    defaultValue: defaultActiveKey ?? getFirstEnabledKey(options),
    onChange: (key) => {
      if (key !== undefined) onChange?.(key);
    }
  });

  const enabledKeys = options
    .filter(option => !option.disabled)
    .map(option => option.key);

  const isActive = useCallback(
    (key: string) => key === currentActiveKey,
    [currentActiveKey]
  );

  const handleTabClick = useCallback(
    (key: string) => {
      if (key === currentActiveKey) return;
      const option = options.find(item => item.key === key);
      if (!option || option.disabled) return;
      setActiveKey(key);
    },
    [currentActiveKey, options, setActiveKey]
  );

  const getAdjacentKey = useCallback(
    (key: string, step: number) => {
      if (enabledKeys.length === 0) return undefined;
      const index = enabledKeys.indexOf(key);
      if (index === -1) return enabledKeys[0];
      const nextIndex = (index + step + enabledKeys.length) % enabledKeys.length;
      return enabledKeys[nextIndex];
    },
    [enabledKeys]
  );

  return {
    activeKey: currentActiveKey,
    isActive,
    handleTabClick,
    getAdjacentKey
  };
}
