/**
 * Menu 组件族共享状态 hook。
 * 统一受控/非受控选中、展开与折叠状态，并提供子项选中探测和展开切换，
 * 供 PC Menu 与移动端 MMenu 复用。
 */
import React, { useCallback } from 'react';
import { useControllableState } from '../../../hooks/useControllableState';
import type { MenuKey, UseMenuStateOptions, UseMenuStateResult } from './types';

const hasSelectedDescendant = (children: React.ReactNode, selectedKeys: MenuKey[]) =>
  React.Children.toArray(children).some(child => {
    if (!React.isValidElement(child)) return false;
    const props = child.props as { itemKey?: MenuKey };
    return Boolean(props.itemKey && selectedKeys.includes(props.itemKey));
  });

export function useMenuState({
  selectedKeys: controlledSelectedKeys,
  defaultSelectedKeys = [],
  openKeys: controlledOpenKeys,
  defaultOpenKeys = [],
  inlineCollapsed,
  onSelect,
  onOpenChange
}: UseMenuStateOptions): UseMenuStateResult {
  const [selectedKeys, setSelectedKeys] = useControllableState<MenuKey[]>({
    value: controlledSelectedKeys,
    defaultValue: defaultSelectedKeys
  });
  const [openKeys, setOpenKeys] = useControllableState<MenuKey[]>({
    value: controlledOpenKeys,
    defaultValue: defaultOpenKeys
  });
  const [collapsed, setInlineCollapsed] = useControllableState<boolean>({
    value: inlineCollapsed,
    defaultValue: false
  });

  const handleSelect = useCallback(
    (key: MenuKey) => {
      setSelectedKeys([key]);
      onSelect?.(key);
    },
    [onSelect, setSelectedKeys]
  );

  const handleOpenChange = useCallback(
    (keys: MenuKey[]) => {
      setOpenKeys(keys);
      onOpenChange?.(keys);
    },
    [onOpenChange, setOpenKeys]
  );

  const toggleOpenKey = useCallback(
    (key: MenuKey) => {
      handleOpenChange(
        openKeys.includes(key)
          ? openKeys.filter(item => item !== key)
          : [...openKeys, key]
      );
    },
    [handleOpenChange, openKeys]
  );

  const isSelected = useCallback(
    (key: MenuKey) => selectedKeys.includes(key),
    [selectedKeys]
  );

  const isOpen = useCallback(
    (key: MenuKey) => openKeys.includes(key),
    [openKeys]
  );

  const hasSelectedChild = useCallback(
    (children: React.ReactNode) => hasSelectedDescendant(children, selectedKeys),
    [selectedKeys]
  );

  return {
    selectedKeys,
    openKeys,
    inlineCollapsed: collapsed,
    isSelected,
    isOpen,
    hasSelectedChild,
    onSelect: handleSelect,
    onOpenChange: handleOpenChange,
    toggleOpenKey,
    setInlineCollapsed
  };
}
