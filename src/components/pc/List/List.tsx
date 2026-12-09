import React from 'react';
import classNames from 'classnames';
import Pagination from '../Pagination/Pagination';
import Icon from '../Icon/Icon';
import { useListPagination } from '../../shared/List/useListPagination';
import {
  SortableProvider,
  SortableDroppable,
  SortableItem,
  reorder,
} from '../../internal/Sortable';
import type { BaseListProps, ListItemProps } from './types';

import './List.less';

const List: React.FC<BaseListProps> = ({
  header,
  footer,
  loading = false,
  itemLayout = 'horizontal',
  grid,
  dataSource,
  renderItem,
  pagination = false,
  locale,
  children,
  draggable = false,
  onDragEnd,
  className,
  style,
}) => {
  const {
    paginationConfig,
    total,
    current,
    pageSize,
    pageOffset,
    pagedDataSource,
    handlePageChange
  } = useListPagination({ dataSource, pagination });

  const isGrid = !!grid;
  const dragEnabled =
    draggable && !isGrid && !loading && (dataSource?.length ?? 0) > 0;

  const handleSortEnd = (fromIndex: number, toIndex: number) => {
    const globalFrom = pageOffset + fromIndex;
    const globalTo = pageOffset + toIndex;
    const newData = reorder(dataSource ?? [], globalFrom, globalTo);
    onDragEnd?.(globalFrom, globalTo, newData);
  };

  const renderSkeleton = () => (
    <div className="zdy-list-loading">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="zdy-list-loading-row">
          <div className="zdy-list-loading-avatar" />
          <div className="zdy-list-loading-content">
            <div className="zdy-list-loading-line zdy-list-loading-line--title" />
            <div className="zdy-list-loading-line" />
            <div className="zdy-list-loading-line zdy-list-loading-line--short" />
          </div>
        </div>
      ))}
    </div>
  );

  const renderEmpty = () => (
    <div className="zdy-list-empty">
      <div className="zdy-list-empty-icon">
        <svg width="64" height="41" viewBox="0 0 64 41" fill="none">
          <path d="M24 35C24 35 28 31 32 31C36 31 40 35 40 35" stroke="#d9d9d9" strokeWidth="1.5" strokeLinecap="round"/>
          <circle cx="44" cy="17" r="1" fill="#d9d9d9"/>
          <circle cx="20" cy="17" r="1" fill="#d9d9d9"/>
          <rect x="4" y="6" width="56" height="31" rx="2" stroke="#d9d9d9" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M4 14L32 6L60 14" stroke="#d9d9d9" strokeWidth="1.5" strokeLinecap="round"/>
          <circle cx="32" cy="22" r="3" stroke="#d9d9d9" strokeWidth="1.5"/>
        </svg>
      </div>
      <div className="zdy-list-empty-text">{locale?.emptyText || '暂无数据'}</div>
    </div>
  );

  const renderGridItem = (item: ListItemProps, index: number) => {
    const colClass = grid?.column ? `zdy-list-grid-item--col-${grid.column}` : '';
    return (
      <div
        key={item.key ?? index}
        className={classNames('zdy-list-grid-item', colClass)}
        style={{ marginBottom: (grid?.gutter ?? 0) }}
      >
        <div className="zdy-list-card">
          {item.avatar && (
            <div className="zdy-list-card-avatar">
              {item.avatar}
            </div>
          )}
          <div className="zdy-list-card-body">
            {item.title && <div className="zdy-list-card-title">{item.title}</div>}
            {item.description && (
              <div className="zdy-list-card-desc">{item.description}</div>
            )}
            {item.content && <div className="zdy-list-card-content">{item.content}</div>}
          </div>
          {item.extra && <div className="zdy-list-card-extra">{item.extra}</div>}
          {item.actions && (
            <div className="zdy-list-card-actions">
              {item.actions.map((action, i) => (
                <span key={i} className="zdy-list-card-action" style={{ marginRight: i < item.actions!.length - 1 ? 8 : 0 }}>
                  {action}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderListItem = (item: ListItemProps, index: number) => {
    const isVertical = itemLayout === 'vertical';

    if (isVertical) {
      return (
        <div
          key={item.key ?? index}
          className="zdy-list-item zdy-list-item--vertical"
        >
          {item.avatar && (
            <div className="zdy-list-item-avatar">
              {item.avatar}
            </div>
          )}
          <div className="zdy-list-item-body">
            <div className="zdy-list-item-header">
              {item.title && <span className="zdy-list-item-title">{item.title}</span>}
              {item.extra && <span className="zdy-list-item-extra">{item.extra}</span>}
            </div>
            {item.description && (
              <div className="zdy-list-item-description">{item.description}</div>
            )}
            {item.content && (
              <div className="zdy-list-item-content">{item.content}</div>
            )}
            {item.actions && (
              <div className="zdy-list-item-actions">
                {item.actions.map((action, i) => (
                  <React.Fragment key={i}>
                    <span className="zdy-list-item-action">{action}</span>
                    {i < item.actions!.length - 1 && (
                      <span className="zdy-list-item-action-divider" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <div
        key={item.key ?? index}
        className="zdy-list-item zdy-list-item--horizontal"
      >
        {item.avatar && (
          <div className="zdy-list-item-avatar">
            {item.avatar}
          </div>
        )}
        <div className="zdy-list-item-body">
          <div className="zdy-list-item-header">
            {item.title && <span className="zdy-list-item-title">{item.title}</span>}
            {item.description && (
              <span className="zdy-list-item-description">{item.description}</span>
            )}
          </div>
          {item.content && (
            <div className="zdy-list-item-content">{item.content}</div>
          )}
        </div>
        {(item.extra || item.actions) && (
          <div className="zdy-list-item-side">
            {item.extra && <div className="zdy-list-item-extra">{item.extra}</div>}
            {item.actions && (
              <div className="zdy-list-item-actions">
                {item.actions.map((action, i) => (
                  <React.Fragment key={i}>
                    <span className="zdy-list-item-action">{action}</span>
                    {i < item.actions!.length - 1 && (
                      <span className="zdy-list-item-action-divider" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const renderContent = () => {
    if (loading) return renderSkeleton();

    const items = dataSource ? pagedDataSource : [];

    if (items.length === 0) return renderEmpty();

    if (isGrid) {
      const col = grid?.column || 1;
      const gutter = grid?.gutter ?? 16;
      const gridStyle: React.CSSProperties = {
        display: 'grid',
        gridTemplateColumns: `repeat(${col}, 1fr)`,
        gap: gutter,
      };
      return (
        <div className="zdy-list-grid" style={gridStyle}>
          {items.map((item, index) =>
            renderItem ? renderItem(item, index) : renderGridItem(item, index)
          )}
        </div>
      );
    }

    const renderSortableItem = (item: ListItemProps, index: number) => {
      const key = item.key ?? index;
      const node = renderItem ? renderItem(item, index) : renderListItem(item, index);
      return (
        <SortableItem key={key} draggableId={String(key)} index={index}>
          {({ innerRef, draggableProps, dragHandleProps, isDragging }) => (
            <div
              ref={innerRef}
              {...draggableProps}
              className={classNames('zdy-list-sortable-item', {
                'zdy-sortable-item--dragging': isDragging,
              })}
            >
              <span
                className="zdy-list-drag-handle zdy-sortable-handle"
                title="拖拽排序"
                {...(dragHandleProps ?? {})}
              >
                <Icon type="drag" size={14} />
              </span>
              {node}
            </div>
          )}
        </SortableItem>
      );
    };

    const itemNodes = items.map((item, index) =>
      dragEnabled
        ? renderSortableItem(item, index)
        : renderItem
          ? renderItem(item, index)
          : renderListItem(item, index),
    );

    if (dragEnabled) {
      return (
        <SortableDroppable
          className={classNames('zdy-list-items', {
            'zdy-list-items--split': true,
          })}
        >
          {itemNodes}
        </SortableDroppable>
      );
    }

    return (
      <div className={classNames('zdy-list-items', {
        'zdy-list-items--split': true,
      })}>
        {itemNodes}
      </div>
    );
  };

  const listNode = (
    <div className={classNames('zdy-list', className)} style={style}>
      {header && <div className="zdy-list-header">{header}</div>}
      <div className="zdy-list-body">
        {children ? children : renderContent()}
      </div>
      {paginationConfig && !loading && (
        <Pagination
          mode="list"
          hideOnSinglePage
          current={current}
          pageSize={pageSize}
          total={total}
          onChange={handlePageChange}
        />
      )}
      {footer && <div className="zdy-list-footer">{footer}</div>}
    </div>
  );

  return dragEnabled ? (
    <SortableProvider onDragEnd={handleSortEnd}>{listNode}</SortableProvider>
  ) : (
    listNode
  );
};

export default List;