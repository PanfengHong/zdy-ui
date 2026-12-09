import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type TimelineColor = 'blue' | 'green' | 'red' | 'gray';
export type TimelinePosition = 'left' | 'right';

export interface TimelineItem {
  /** 唯一标识 */
  key?: string | number;
  /** 节点颜色，支持预设色或自定义色值 */
  color?: TimelineColor | string;
  /** 自定义节点，会替换默认圆点 */
  dot?: ReactNode;
  /** 节点上方的时间或标题 */
  label?: ReactNode;
  /** 节点内容 */
  children?: ReactNode;
  /** 交替模式下节点的位置 */
  position?: TimelinePosition;
}

export interface TimelineProps extends BaseComponentProps {
  /** 时间轴数据 */
  items?: TimelineItem[];
  /** 展示模式：左侧、右侧或左右交替 */
  mode?: 'left' | 'right' | 'alternate';
  /** 是否倒序展示 */
  reverse?: boolean;
  /** 待办节点内容，展示在末尾 */
  pending?: ReactNode;
}
