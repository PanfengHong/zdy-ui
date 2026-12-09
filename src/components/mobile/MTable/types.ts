/**
 * 移动端表格组件类型。
 * 默认使用传统表格形态并做移动端适配，也可切换为卡片列表；
 * 数据契约复用 Table 组件族的共享类型。
 */
import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';
import type {
  RowAction,
  TableColumn,
  TablePaginationConfig,
  TableRecord
} from '../../shared/Table/types';

export type MTableViewMode = 'table' | 'card';

export type {
  RowAction,
  TableColumn,
  TablePaginationConfig,
  TableRecord
} from '../../shared/Table/types';

export interface MTableProps<T extends object = TableRecord> extends BaseComponentProps {
  /** 渲染形态：默认传统表格，card 为卡片列表 */
  mode?: MTableViewMode;
  /** 列配置；表格模式逐列渲染，卡片模式下首列作为标题 */
  columns: TableColumn<T>[];
  /** 表格数据 */
  dataSource: T[];
  /** 自定义 row key 字段 */
  rowKey?: string;
  /** 是否显示分隔线 */
  divided?: boolean;
  /** 是否显示加载骨架 */
  loading?: boolean;
  /** 空状态文案配置 */
  locale?: {
    emptyText?: ReactNode;
  };
  /** 行操作：表格模式渲染为操作列，卡片模式左滑后展示 */
  rowActions?: RowAction<T>[];
  /** 卡片模式下自定义整张卡片渲染 */
  renderCard?: (record: T, index: number) => ReactNode;
  /** 分页配置，false/不传表示不分页 */
  pagination?: boolean | TablePaginationConfig;
  /** 分页弹层内联渲染，用于手机预览等受限容器 */
  inline?: boolean;
  /** 是否开启行拖拽排序 */
  draggable?: boolean;
  /** 行拖拽排序完成回调，返回重排后的完整数据 */
  onDragEnd?: (
    fromIndex: number,
    toIndex: number,
    newData: T[]
  ) => void;
}
