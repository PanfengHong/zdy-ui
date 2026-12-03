/**
 * Table 组件族共享类型。
 * PC Table 与移动端 MTable 共用列配置、选择、行操作和分页的数据契约，
 * 但各自的 DOM 与交互实现保持独立。
 */
import type { ReactNode } from 'react';
import type { PaginationConfig } from '../Pagination/types';

/** 表格行数据基础类型 */
export type TableRecord = Record<string, unknown>;

/** 列对齐方式 */
export type TableColumnAlign = 'left' | 'center' | 'right';

/** 列配置的公共字段 */
interface TableColumnBase<T extends object, V> {
  title: ReactNode;
  /** 取值字段；指定后 render 的 value 会自动推断为该字段在行数据中的类型 */
  dataIndex?: string;
  key?: string;
  width?: number | string;
  align?: TableColumnAlign;
  render?: (value: V, record: T, index: number) => ReactNode;
  /** 固定列仅 PC 端使用，移动端会忽略 */
  fixed?: 'left' | 'right';
}

/** 带 dataIndex 的列：dataIndex 受行数据字段名约束，render 的 value 精确推断为对应字段类型 */
type DataColumn<T extends object> = {
  [K in Extract<keyof T, string>]: TableColumnBase<T, T[K]> & { dataIndex: K };
}[Extract<keyof T, string>];

/** 无 dataIndex 的列（如操作列、自定义渲染列） */
type ActionColumn<T extends object> = TableColumnBase<T, unknown> & { dataIndex?: undefined };

/**
 * 列配置。泛型 T 为行数据类型，用于约束 dataIndex 并推断 render 的 value 类型。
 * 例：`const columns: TableColumn<Order>[] = [{ dataIndex: 'amount', render: value => ... }]`
 */
export type TableColumn<T extends object = TableRecord> = DataColumn<T> | ActionColumn<T>;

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

export interface RowAction<T extends object = TableRecord> {
  key: string;
  label: ReactNode;
  icon?: ReactNode;
  danger?: boolean;
  disabled?: boolean;
  onClick?: (record: T, index: number) => void;
  divider?: boolean;
}
