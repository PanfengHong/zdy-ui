import type React from 'react';
import type {
  RowAction,
  RowSelection,
  TableColumn,
  TablePaginationConfig,
  TableRecord
} from '../../shared/Table/types';

export type {
  RowAction,
  RowSelection,
  TableColumn,
  TablePaginationConfig,
  TableRecord
} from '../../shared/Table/types';

export interface TableProps<T extends object = TableRecord> {
  columns: TableColumn<T>[];
  dataSource: T[];
  className?: string;
  style?: React.CSSProperties;
  bordered?: boolean;
  /** 行选中配置 */
  rowSelection?: RowSelection;
  /** 行拖拽排序 */
  draggable?: boolean;
  /** 行拖拽排序完成回调 */
  onDragEnd?: (
    fromIndex: number,
    toIndex: number,
    newData: T[]
  ) => void;
  /** 行操作菜单配置，开启后每行末尾显示 ... 按钮 */
  rowActions?: RowAction<T>[];
  /** 是否显示表头左侧的全选框 (rowSelection 开启时自动生效) */
  showHeaderSelectAll?: boolean;
  /** 自定义 row key 字段 */
  rowKey?: string;
  /**
   * 表头固定时的表体最大高度（数字按 px 处理）。
   * 设置后内容超出出现纵向滚动条，表头自动吸顶；
   * 列宽超出容器时出现横向滚动，配合列 fixed 可固定列。
   */
  maxHeight?: number | string;
  /**
   * 分页配置。传 true 使用默认配置；传对象细粒度配置；false/不传 关闭分页。
   * - 不传 total：前端分页模式，组件自动对 dataSource 切片，total = dataSource.length
   * - 显式传 total：服务端分页模式，dataSource 视为当前页数据（由外部负责切片）
   */
  pagination?: boolean | TablePaginationConfig;
}
