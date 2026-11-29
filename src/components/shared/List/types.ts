/**
 * List 组件族共享类型。
 * PC List 与移动端 MList 共用列表项、栅格和分页配置，避免两端重复定义同一份数据契约。
 */
import type { ReactNode } from 'react';

export interface ListItemProps {
  key?: string | number;
  title?: ReactNode;
  description?: ReactNode;
  avatar?: ReactNode;
  extra?: ReactNode;
  actions?: ReactNode[];
  content?: ReactNode;
}

export interface ListGridConfig {
  gutter?: number;
  column?: number;
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
  xxl?: number;
}

export interface ListPaginationConfig {
  current?: number;
  pageSize?: number;
  total?: number;
  onChange?: (page: number, pageSize?: number) => void;
}
