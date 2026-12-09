import type { CSSProperties, ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type DescriptionsLayout = 'horizontal' | 'vertical';
export type DescriptionsSize = 'default' | 'small';

export interface DescriptionsItem {
  /** 唯一标识 */
  key?: string | number;
  /** 标签 */
  label?: ReactNode;
  /** 内容 */
  children?: ReactNode;
  /** 占用列数，默认 1，超出 column 时按 column 处理 */
  span?: number;
}

export interface DescriptionsProps extends BaseComponentProps {
  /** 描述项数据 */
  items?: DescriptionsItem[];
  /** 每行展示的列数 */
  column?: number;
  /** 排列方向：标签与内容横向或纵向排列 */
  layout?: DescriptionsLayout;
  /** 是否展示边框 */
  bordered?: boolean;
  /** 尺寸 */
  size?: DescriptionsSize;
  /** 横向布局时标签后是否展示冒号 */
  colon?: boolean;
  /** 标题 */
  title?: ReactNode;
  /** 标题右侧操作区 */
  extra?: ReactNode;
  /** 标签自定义样式 */
  labelStyle?: CSSProperties;
  /** 内容自定义样式 */
  contentStyle?: CSSProperties;
}
