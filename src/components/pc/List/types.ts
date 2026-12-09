import type React from 'react';
import type { BaseComponentProps } from '../../../types';
import type { ListGridConfig, ListItemProps, ListPaginationConfig } from '../../shared/List/types';

export type { ListGridConfig, ListItemProps, ListPaginationConfig } from '../../shared/List/types';

export type ListItemLayout = 'horizontal' | 'vertical';

export interface BaseListProps extends BaseComponentProps {
  header?: React.ReactNode;
  footer?: React.ReactNode;
  loading?: boolean;
  itemLayout?: ListItemLayout;
  grid?: ListGridConfig;
  dataSource?: ListItemProps[];
  renderItem?: (item: ListItemProps, index: number) => React.ReactNode;
  pagination?: false | ListPaginationConfig;
  locale?: {
    emptyText?: React.ReactNode;
  };
  /** 是否开启拖拽排序（栅格布局下不生效） */
  draggable?: boolean;
  /** 拖拽排序完成回调，返回重排后的完整数据 */
  onDragEnd?: (
    fromIndex: number,
    toIndex: number,
    newData: ListItemProps[]
  ) => void;
  children?: React.ReactNode;
}
