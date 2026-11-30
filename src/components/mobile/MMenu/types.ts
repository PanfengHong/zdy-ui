/**
 * 移动端菜单组件类型。
 * 仅渲染菜单列表，选中与展开语义复用 shared/Menu。
 */
import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';
import type {
  MenuItemBaseProps,
  MenuKey,
  SubMenuBaseProps
} from '../../shared/Menu/types';

export type MMenuItemProps = MenuItemBaseProps;
export type MSubMenuProps = SubMenuBaseProps;

export interface MMenuProps extends BaseComponentProps {
  /** 当前选中项（受控） */
  selectedKeys?: MenuKey[];
  /** 默认选中项（非受控） */
  defaultSelectedKeys?: MenuKey[];
  /** 当前展开项（受控） */
  openKeys?: MenuKey[];
  /** 默认展开项（非受控） */
  defaultOpenKeys?: MenuKey[];
  /** 选中回调 */
  onSelect?: (key: MenuKey) => void;
  /** 展开项变化回调 */
  onOpenChange?: (keys: MenuKey[]) => void;
  children?: ReactNode;
}
