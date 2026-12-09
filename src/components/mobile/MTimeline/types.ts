import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type MTimelineColor = 'blue' | 'green' | 'red' | 'gray';

export interface MTimelineItem {
  /** 唯一标识 */
  key?: string | number;
  /** 节点颜色，支持预设色或自定义色值 */
  color?: MTimelineColor | string;
  /** 自定义节点，会替换默认圆点 */
  dot?: ReactNode;
  /** 节点上方的时间或标题 */
  label?: ReactNode;
  /** 节点内容 */
  children?: ReactNode;
}

export interface MTimelineProps extends BaseComponentProps {
  /** 时间轴数据 */
  items?: MTimelineItem[];
  /** 是否倒序展示 */
  reverse?: boolean;
  /** 待办节点内容，展示在末尾 */
  pending?: ReactNode;
}
