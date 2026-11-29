/**
 * 分页组件族统一配置。
 * MPagination、MList、MTable 以及 PC List/Table 复用同一份数据契约，
 * 各端只在 UI 层决定分页器的呈现形态。
 */
import type { ReactNode } from 'react';

export interface PaginationConfig {
  /** 当前页（受控） */
  current?: number;
  /** 默认当前页 */
  defaultCurrent?: number;
  /** 每页条数（受控） */
  pageSize?: number;
  /** 默认每页条数 */
  defaultPageSize?: number;
  /** 数据总数；显式传入表示服务端分页 */
  total?: number;
  /** 是否展示每页条数切换器 */
  showSizeChanger?: boolean;
  /** 是否展示快速跳转输入框 */
  showQuickJumper?: boolean;
  /** 总数展示；返回 null 可隐藏 */
  showTotal?: ((total: number, range: [number, number]) => ReactNode) | null;
  /** 可选每页条数 */
  pageSizeOptions?: number[];
  /** 分页器尺寸 */
  size?: 'default' | 'small';
  /** 页码 / 每页条数变化回调 */
  onChange?: (page: number, pageSize: number) => void;
  /** 每页条数变化回调 */
  onShowSizeChange?: (current: number, size: number) => void;
}
