/**
 * 移动端标签组件类型。
 * API 与 PC Tag 保持同构，颜色由 Less 类承载以复用主题令牌，交互区按移动端触控规范放大。
 */
import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type MTagColor = 'default' | 'primary' | 'success' | 'processing' | 'error' | 'warning';
export type MTagStatus = 'default' | 'success' | 'processing' | 'error' | 'warning';
export type MTagSize = 'small' | 'default' | 'large';

export interface MTagProps extends BaseComponentProps {
  /** 预设颜色或自定义 CSS 颜色 */
  color?: MTagColor | string;
  /** 状态色，会渲染状态点并覆盖 color */
  status?: MTagStatus;
  /** 是否可关闭 */
  closable?: boolean;
  /** 自定义关闭图标 */
  closeIcon?: ReactNode;
  /** 是否显示（受控） */
  visible?: boolean;
  /** 默认是否显示 */
  defaultVisible?: boolean;
  /** 是否显示边框 */
  bordered?: boolean;
  /** 前置图标 */
  icon?: ReactNode;
  /** 尺寸 */
  size?: MTagSize;
  onClick?: (e: React.MouseEvent<HTMLSpanElement>) => void;
  onClose?: (e: React.MouseEvent<HTMLSpanElement>) => void;
  /** 显示状态变化回调 */
  onChange?: (visible: boolean) => void;
}

export interface MCheckableTagProps extends BaseComponentProps {
  /** 是否选中（受控） */
  checked?: boolean;
  /** 默认是否选中 */
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  onClick?: (e: React.MouseEvent<HTMLSpanElement>) => void;
}
