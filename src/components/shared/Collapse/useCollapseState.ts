/**
 * Collapse 组件族共享状态 hook。
 * 统一 activeKey 归一化、受控/非受控、手风琴切换与内容销毁规则，
 * 供 PC Collapse 与移动端 MCollapse 复用。
 */
import { useCallback } from 'react';
import { useControllableState } from '../../../hooks/useControllableState';
import type {
  CollapseKey,
  UseCollapseStateOptions,
  UseCollapseStateResult
} from './types';

export const toCollapseKeyArray = (
  activeKey: CollapseKey[] | CollapseKey | undefined
): CollapseKey[] => {
  if (activeKey === undefined || activeKey === null) return [];
  if (Array.isArray(activeKey)) return activeKey.map(String);
  return [String(activeKey)];
};

export function useCollapseState({
  activeKey,
  defaultActiveKey,
  accordion = false,
  destroyInactivePanel = false,
  onChange
}: UseCollapseStateOptions): UseCollapseStateResult {
  const normalize = useCallback(
    (keys: CollapseKey[] | CollapseKey | undefined) => {
      const normalized = toCollapseKeyArray(keys);
      return accordion ? normalized.slice(0, 1) : normalized;
    },
    [accordion]
  );

  const [activeKeys, setActiveKeys] = useControllableState<CollapseKey[]>({
    value: activeKey === undefined ? undefined : normalize(activeKey),
    defaultValue: normalize(defaultActiveKey ?? [])
  });

  const isActive = useCallback(
    (key: CollapseKey) => activeKeys.includes(key),
    [activeKeys]
  );

  const toggle = useCallback(
    (key: CollapseKey) => {
      const nextKeys = accordion
        ? activeKeys.includes(key)
          ? []
          : [key]
        : activeKeys.includes(key)
          ? activeKeys.filter(item => item !== key)
          : [...activeKeys, key];

      setActiveKeys(nextKeys);
      onChange?.(nextKeys);
    },
    [accordion, activeKeys, onChange, setActiveKeys]
  );

  const shouldRender = useCallback(
    (panel: Pick<{ forceRender?: boolean }, 'forceRender'>, active: boolean) =>
      active || Boolean(panel.forceRender) || !destroyInactivePanel,
    [destroyInactivePanel]
  );

  return {
    activeKeys,
    isActive,
    toggle,
    shouldRender
  };
}
