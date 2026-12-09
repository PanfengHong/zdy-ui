/**
 * 移动端列表组件类型。
 * 列表项与分页配置复用 List 组件族的共享类型，保证 PC / 移动端数据契约一致。
 */
import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';
import type { ListItemProps, ListPaginationConfig } from '../../shared/List/types';

export type { ListItemProps, ListPaginationConfig } from '../../shared/List/types';

export type MListItemLayout = 'horizontal' | 'vertical';

/** 下拉刷新配置 */
export interface MListPullToRefreshConfig {
  /** 刷新回调，返回 Promise 时刷新态持续到完成 */
  onRefresh: () => void | Promise<void>;
  /** 触发刷新的下拉距离 */
  threshold?: number;
  /** 最大下拉距离 */
  maxDistance?: number;
}

/** 上拉加载配置 */
export interface MListLoadMoreConfig {
  /** 加载更多回调，返回 Promise 时底部展示加载中 */
  onLoadMore: () => void | Promise<void>;
  /** 是否还有更多数据 */
  hasMore?: boolean;
  /** 距离底部多少像素触发加载 */
  threshold?: number;
}

export interface MListProps extends BaseComponentProps {
  /** 列表头部 */
  header?: ReactNode;
  /** 列表底部 */
  footer?: ReactNode;
  /** 是否显示加载骨架 */
  loading?: boolean;
  /** 列表项布局 */
  itemLayout?: MListItemLayout;
  /** 是否显示分隔线 */
  divided?: boolean;
  /** 列表数据 */
  dataSource?: ListItemProps[];
  /** 自定义列表项渲染 */
  renderItem?: (item: ListItemProps, index: number) => ReactNode;
  /** 分页配置，false 表示不分页 */
  pagination?: false | ListPaginationConfig;
  /** 空状态与交互文案配置 */
  locale?: {
    emptyText?: ReactNode;
    pullDownText?: ReactNode;
    releaseText?: ReactNode;
    refreshingText?: ReactNode;
    loadMoreText?: ReactNode;
    loadingText?: ReactNode;
    noMoreText?: ReactNode;
  };
  /** 下拉刷新配置，false / 不传表示关闭 */
  pullToRefresh?: false | MListPullToRefreshConfig;
  /** 上拉加载配置，false / 不传表示关闭；开启后不再渲染分页 */
  loadMore?: false | MListLoadMoreConfig;
  /** 是否开启拖拽排序 */
  draggable?: boolean;
  /** 拖拽排序完成回调，返回重排后的完整数据 */
  onDragEnd?: (
    fromIndex: number,
    toIndex: number,
    newData: ListItemProps[]
  ) => void;
  /** 自定义列表内容，传入后优先于 dataSource 渲染 */
  children?: ReactNode;
}
