/**
 * 移动端列表组件类型。
 * 列表项与分页配置复用 List 组件族的共享类型，保证 PC / 移动端数据契约一致。
 */
import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';
import type { ListItemProps, ListPaginationConfig } from '../../shared/List/types';

export type { ListItemProps, ListPaginationConfig } from '../../shared/List/types';

export type MListItemLayout = 'horizontal' | 'vertical';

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
  /** 空状态文案配置 */
  locale?: {
    emptyText?: ReactNode;
  };
  /** 自定义列表内容，传入后优先于 dataSource 渲染 */
  children?: ReactNode;
}
