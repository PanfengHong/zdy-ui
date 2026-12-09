import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type DividerType = 'horizontal' | 'vertical';
export type DividerOrientation = 'left' | 'center' | 'right';

export interface DividerProps extends BaseComponentProps {
  /** 分割线方向 */
  type?: DividerType;
  /** 文字位置，仅在水平且带文字时生效 */
  orientation?: DividerOrientation;
  /** 是否为虚线 */
  dashed?: boolean;
  /** 分割线文字，仅水平分割线支持 */
  children?: ReactNode;
}
