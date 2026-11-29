import React from 'react';
import type { BaseComponentProps } from '../../../types';

export type PaginationSize = 'default' | 'small';
export type PaginationMode = 'default' | 'list';

export interface PaginationProps extends BaseComponentProps {
  current?: number;
  defaultCurrent?: number;
  pageSize?: number;
  defaultPageSize?: number;
  total?: number;
  showSizeChanger?: boolean;
  showQuickJumper?: boolean;
  showTotal?: (total: number, range: [number, number]) => React.ReactNode;
  pageSizeOptions?: number[];
  size?: PaginationSize;
  disabled?: boolean;
  /** 分页器形态：default 为标准分页，list 承接 List 的按钮样式 */
  mode?: PaginationMode;
  /** 只有一页时隐藏整个分页器 */
  hideOnSinglePage?: boolean;
  simple?: boolean;
  onChange?: (page: number, pageSize: number) => void;
  onShowSizeChange?: (current: number, size: number) => void;
}
