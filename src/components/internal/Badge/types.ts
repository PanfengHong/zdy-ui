import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type BadgeStatus = 'success' | 'processing' | 'error' | 'warning' | 'default';
export type BadgeSize = 'default' | 'small';

export interface BadgeProps extends BaseComponentProps {
  /** 展示的数字，超过 overflowCount 时显示为 ${overflowCount}+ */
  count?: number;
  /** 封顶数字 */
  overflowCount?: number;
  /** 展示为小红点，不展示数字 */
  dot?: boolean;
  /** count 为 0 时是否展示 */
  showZero?: boolean;
  /** 独立状态点，与 text 配合展示状态 */
  status?: BadgeStatus;
  /** 状态点后的文本 */
  text?: ReactNode;
  /** 自定义徽标颜色 */
  color?: string;
  /** 徽标位置偏移，[水平, 垂直]，单位 px */
  offset?: [number, number];
  /** 尺寸 */
  size?: BadgeSize;
  /** 包裹内容，不传时徽标独立展示 */
  children?: ReactNode;
}

/** 内部基础组件额外需要平台 class 前缀 */
export interface BadgeBaseProps extends BadgeProps {
  prefix: string;
}
