/**
 * List 组件族共享类型。
 * PC List 与移动端 MList 共用列表项、栅格和分页配置，避免两端重复定义同一份数据契约。
 */
import type { ReactNode } from 'react';
import type { PaginationConfig } from '../Pagination/types';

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

/** 分页配置直接复用统一契约，避免 List 与 Table 各自维护一份。 */
export type ListPaginationConfig = PaginationConfig;
