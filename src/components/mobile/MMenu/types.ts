/**
 * 移动端菜单组件类型。
 * 选中、展开语义复用 shared/Menu，浮层与触控形态为移动端独立实现。
 */
import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';
import type {
  MenuItemBaseProps,
  MenuKey,
  SubMenuBaseProps
} from '../../shared/Menu/types';

export type MMenuPlacement = 'left' | 'right';

export type MMenuItemProps = MenuItemBaseProps;
export type MSubMenuProps = SubMenuBaseProps;

export interface MMenuProps extends BaseComponentProps {
  /** 是否显示（受控） */
  visible?: boolean;
  /** 默认是否显示（非受控） */
  defaultVisible?: boolean;
  /** 是否在容器内渲染，用于手机预览等受限场景 */
  inline?: boolean;
  /** 抽屉滑出方向 */
  placement?: MMenuPlacement;
  /** 菜单标题 */
  title?: ReactNode;
  /** 抽屉宽度 */
  width?: number | string;
  /** 点击遮罩是否关闭 */
  maskClosable?: boolean;
  /** 是否显示关闭按钮 */
  closable?: boolean;
  /** 是否支持 ESC 关闭 */
  keyboard?: boolean;
  /** 选中菜单项后是否自动关闭 */
  closeOnSelect?: boolean;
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
  /** 关闭回调 */
  onClose?: () => void;
  children?: ReactNode;
}
