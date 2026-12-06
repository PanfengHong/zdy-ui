import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export interface BaseCardProps extends BaseComponentProps {
  /** 卡片标题 */
  title?: ReactNode;
  /** 标题右侧的额外内容 */
  extra?: ReactNode;
  /** 封面内容，通常为图片 */
  cover?: ReactNode;
  /** 底部操作区，每项对应一个操作块 */
  actions?: ReactNode[];
  /** 是否显示边框，默认 true */
  bordered?: boolean;
  /** 是否在悬停时浮起，默认 false */
  hoverable?: boolean;
  /** 尺寸，默认 default */
  size?: 'default' | 'small';
}
