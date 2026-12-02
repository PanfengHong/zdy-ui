/**
 * 移动端底部操作栏组件类型。
 * 用于弹窗 footer、操作面板或页面底部，左侧为图标操作，右侧为主要操作按钮。
 */
import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';
import type { ButtonType } from '../../pc/Button/types';

export type MActionBarButtonType = ButtonType;

export interface MActionBarIconAction {
  /** 操作唯一标识 */
  key: string;
  /** 图标内容 */
  icon: ReactNode;
  /** 图标下方文案，同时作为无障碍名称 */
  label: string;
  /** 数字角标 */
  badge?: string | number;
  /** 是否显示小红点 */
  dot?: boolean;
  /** 自定义图标颜色 */
  color?: string;
  /** 是否禁用 */
  disabled?: boolean;
  /** 点击回调 */
  onClick?: () => void;
}

export interface MActionBarAction {
  /** 操作唯一标识 */
  key: string;
  /** 按钮文案 */
  label: ReactNode;
  /** 按钮类型 */
  type?: MActionBarButtonType;
  /** 是否禁用 */
  disabled?: boolean;
  /** 是否显示加载态 */
  loading?: boolean;
  /** 点击回调 */
  onClick?: () => void;
}

export interface MActionBarProps extends BaseComponentProps {
  /** 图标操作项 */
  iconActions?: MActionBarIconAction[];
  /** 最多直接显示的图标操作数量，超出后收进“更多”面板（含“更多”本身） */
  maxIconActions?: number;
  /** 主要操作按钮 */
  actions?: MActionBarAction[];
  /** 任意操作触发后的统一回调 */
  onAction?: (key: string) => void;
  /** 是否固定在视口底部 */
  fixed?: boolean;
  /** 是否适配底部安全区 */
  safeArea?: boolean;
  /** 是否显示图标区与按钮区之间的分隔线 */
  divider?: boolean;
  /** 更多操作面板是否内联渲染（文档预览场景） */
  sheetInline?: boolean;
}
