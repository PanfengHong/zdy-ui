import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type SpaceDirection = 'horizontal' | 'vertical';
export type SpaceSize = 'small' | 'middle' | 'large' | number;
export type SpaceAlign = 'start' | 'end' | 'center' | 'baseline';

export interface SpaceProps extends BaseComponentProps {
  /** 排列方向 */
  direction?: SpaceDirection;
  /** 间距：预设尺寸或自定义数值（px） */
  size?: SpaceSize;
  /** 交叉轴对齐方式 */
  align?: SpaceAlign;
  /** 是否自动换行，仅水平方向生效 */
  wrap?: boolean;
  /** 相邻元素之间的分隔符 */
  split?: ReactNode;
  /** 子元素 */
  children?: ReactNode;
}
