import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export interface SplitterPanelProps extends BaseComponentProps {
  /** 初始占比，单位 %；未设置时与其他未设置项均分剩余空间 */
  defaultSize?: number;
  /** 最小占比，单位 % */
  min?: number;
  /** 最大占比，单位 % */
  max?: number;
  children?: ReactNode;
}

export interface SplitterProps extends BaseComponentProps {
  /** 是否上下分割，默认左右分割 */
  vertical?: boolean;
  /** 分割条粗细，单位 px */
  barSize?: number;
  /** 拖拽过程中回调，返回所有面板当前占比 */
  onResize?: (sizes: number[]) => void;
  /** 拖拽结束回调，返回所有面板最终占比 */
  onResizeEnd?: (sizes: number[]) => void;
  children?: ReactNode;
}
