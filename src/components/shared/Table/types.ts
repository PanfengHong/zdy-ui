/**
 * Table 组件族共享类型。
 * PC Table 与移动端 MTable 共用列配置、选择、行操作和分页的数据契约，
 * 但各自的 DOM 与交互实现保持独立。
 */
import type { ReactNode } from 'react';
import type { PaginationConfig } from '../Pagination/types';

export type TableRecord = Record<string, unknown>;

export interface TableColumn {
  title: ReactNode;
  dataIndex?: string;
  key?: string;
  width?: number | string;
  align?: 'left' | 'center' | 'right';
  render?: (value: unknown, record: TableRecord, index: number) => ReactNode;
  /** 固定列仅 PC 端使用，移动端会忽略 */
  fixed?: 'left' | 'right';
}

/** 分页配置直接复用统一契约，避免 List 与 Table 各自维护一份。 */
export type TablePaginationConfig = PaginationConfig;

export interface RowSelection {
  /** 受控选中行 key 数组 */
  selectedRowKeys?: (string | number)[];
  /** 默认选中行 key 数组 */
  defaultSelectedRowKeys?: (string | number)[];
  /** 单选或多选 */
  type?: 'checkbox' | 'radio';
  /** 选中回调 */
  onChange?: (keys: (string | number)[], rows: TableRecord[]) => void;
  /** 手动阻止某些行被选中 */
  getCheckboxProps?: (record: TableRecord, index: number) => { disabled?: boolean };
}

export interface RowAction {
  key: string;
  label: ReactNode;
  icon?: ReactNode;
  danger?: boolean;
  disabled?: boolean;
  onClick?: (record: TableRecord, index: number) => void;
  divider?: boolean;
}
