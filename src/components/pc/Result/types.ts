import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type ResultStatus = 'success' | 'error' | 'info' | 'warning';

export interface ResultProps extends BaseComponentProps {
  /** 结果状态，决定默认图标的样式与颜色 */
  status?: ResultStatus;
  /** 自定义图标，传入后替换默认状态图标 */
  icon?: ReactNode;
  /** 主标题 */
  title?: ReactNode;
  /** 次级说明 */
  subTitle?: ReactNode;
  /** 操作区，通常放置 Button */
  extra?: ReactNode;
  /** 额外内容，展示在操作区下方 */
  children?: ReactNode;
}
