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
  children?: React.ReactNode;
}
