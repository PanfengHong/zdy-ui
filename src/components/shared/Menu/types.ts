/**
 * Menu 组件族共享类型。
 * PC Menu 与移动端 MMenu 共用选中、展开状态契约和子项探测规则，
 * 导航 DOM、浮层形态与主题样式由各端自行实现。
 */
import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type MenuKey = string;
export type MenuMode = 'vertical' | 'horizontal' | 'inline';
export type MenuTheme = 'light' | 'dark';

/** PC 与移动端 MenuItem 共用的数据字段 */
export interface MenuItemBaseProps extends BaseComponentProps {
  /** 菜单项唯一 key */
  itemKey: MenuKey;
  /** 前置图标 */
  icon?: ReactNode;
  /** 是否禁用 */
  disabled?: boolean;
  /** 是否为危险操作 */
  danger?: boolean;
  /** 点击回调 */
  onClick?: () => void;
  children?: ReactNode;
}

/** PC 与移动端 SubMenu 共用的数据字段 */
export interface SubMenuBaseProps extends BaseComponentProps {
  /** 子菜单唯一 key */
  itemKey: MenuKey;
  /** 前置图标 */
  icon?: ReactNode;
  /** 子菜单标题 */
  title: ReactNode;
  /** 是否禁用 */
  disabled?: boolean;
  children?: ReactNode;
}

export interface UseMenuStateOptions {
  /** 当前选中项（受控） */
  selectedKeys?: MenuKey[];
  /** 默认选中项（非受控） */
  defaultSelectedKeys?: MenuKey[];
  /** 当前展开项（受控） */
  openKeys?: MenuKey[];
  /** 默认展开项（非受控） */
  defaultOpenKeys?: MenuKey[];
  /** 是否折叠内联菜单（受控） */
  inlineCollapsed?: boolean;
  /** 选中回调 */
  onSelect?: (key: MenuKey) => void;
  /** 展开项变化回调 */
  onOpenChange?: (keys: MenuKey[]) => void;
}

/** 注入各端 Menu Context 的共享状态与规则 */
export interface MenuStateContextValue {
  selectedKeys: MenuKey[];
  openKeys: MenuKey[];
  inlineCollapsed: boolean;
  isSelected: (key: MenuKey) => boolean;
  isOpen: (key: MenuKey) => boolean;
  hasSelectedChild: (children: ReactNode) => boolean;
  onSelect: (key: MenuKey) => void;
  onOpenChange: (keys: MenuKey[]) => void;
  toggleOpenKey: (key: MenuKey) => void;
}

export interface UseMenuStateResult extends MenuStateContextValue {
  setInlineCollapsed: (collapsed: boolean) => void;
}
