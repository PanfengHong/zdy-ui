import { useRef } from 'react';
import classNames from 'classnames';
import MPagination from '../MPagination';
import Icon from '../../shared/Icon/Icon';
import { useListPagination } from '../../shared/List/useListPagination';
import { useLoadMore, usePullToRefresh } from '../../../hooks';
import {
  SortableProvider,
  SortableDroppable,
  SortableItem,
  reorder,
} from '../../internal/Sortable';
import type { ListItemProps, MListProps } from './types';

import './MList.less';

const noop = () => undefined;

const MList = ({
  header,
  footer,
  loading = false,
  itemLayout = 'horizontal',
  divided = true,
  dataSource,
  renderItem,
  pagination = false,
  locale,
  children,
  draggable = false,
  onDragEnd,
  pullToRefresh = false,
  loadMore = false,
  className = '',
  style
}: MListProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const pullConfig = pullToRefresh || null;
  const loadConfig = loadMore || null;

  const {
    paginationConfig,
    total,
    current,
    pageSize,
    pageOffset,
    pagedDataSource,
    handlePageChange
  } = useListPagination({
    dataSource,
    // 上拉加载与分页互斥，开启加载更多时使用全量数据
    pagination: loadConfig ? false : pagination
  });

  const pullState = usePullToRefresh({
    targetRef: rootRef,
    enabled: !!pullConfig,
    onRefresh: pullConfig ? pullConfig.onRefresh : noop,
    threshold: pullConfig?.threshold,
    maxDistance: pullConfig?.maxDistance
  });

  const loadState = useLoadMore({
    targetRef: rootRef,
    enabled: !!loadConfig,
    onLoadMore: loadConfig ? loadConfig.onLoadMore : noop,
    hasMore: loadConfig ? loadConfig.hasMore ?? true : true,
    threshold: loadConfig?.threshold
  });

  const dragEnabled = draggable && !loading && pagedDataSource.length > 0;

  const handleSortEnd = (fromIndex: number, toIndex: number) => {
    const globalFrom = pageOffset + fromIndex;
    const globalTo = pageOffset + toIndex;
    const newData = reorder(dataSource ?? [], globalFrom, globalTo);
    onDragEnd?.(globalFrom, globalTo, newData);
  };

  const renderListItem = (item: ListItemProps, index: number) => (
    <div
      key={item.key ?? index}
      className={classNames('zdy-mobile-list-item', {
        'zdy-mobile-list-item--vertical': itemLayout === 'vertical'
      })}
    >
      {item.avatar && (
        <div className="zdy-mobile-list-item-avatar">{item.avatar}</div>
      )}
      <div className="zdy-mobile-list-item-body">
        <div className="zdy-mobile-list-item-head">
          {item.title && <span className="zdy-mobile-list-item-title">{item.title}</span>}
          {item.extra && <span className="zdy-mobile-list-item-extra">{item.extra}</span>}
        </div>
        {item.description && (
          <div className="zdy-mobile-list-item-description">{item.description}</div>
        )}
        {item.content && (
          <div className="zdy-mobile-list-item-content">{item.content}</div>
        )}
        {item.actions && item.actions.length > 0 && (
          <div className="zdy-mobile-list-item-actions">
            {item.actions.map((action, actionIndex) => (
              <span
                key={actionIndex}
                className="zdy-mobile-list-item-action"
              >
                {action}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderLoading = () => (
    <div className="zdy-mobile-list-loading">
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="zdy-mobile-list-loading-row">
          <div className="zdy-mobile-list-loading-avatar" />
          <div className="zdy-mobile-list-loading-content">
            <div className="zdy-mobile-list-loading-line zdy-mobile-list-loading-line--title" />
            <div className="zdy-mobile-list-loading-line" />
            <div className="zdy-mobile-list-loading-line zdy-mobile-list-loading-line--short" />
          </div>
        </div>
      ))}
    </div>
  );

  const renderEmpty = () => (
    <div className="zdy-mobile-list-empty">
      <div className="zdy-mobile-list-empty-icon">
        <svg width="64" height="41" viewBox="0 0 64 41" fill="none">
          <path
            className="zdy-mobile-list-empty-stroke"
            d="M24 35C24 35 28 31 32 31C36 31 40 35 40 35"
          />
          <circle className="zdy-mobile-list-empty-fill" cx="44" cy="17" r="1" />
          <circle className="zdy-mobile-list-empty-fill" cx="20" cy="17" r="1" />
          <rect className="zdy-mobile-list-empty-stroke" x="4" y="6" width="56" height="31" rx="2" />
          <path className="zdy-mobile-list-empty-stroke" d="M4 14L32 6L60 14" />
          <circle className="zdy-mobile-list-empty-stroke" cx="32" cy="22" r="3" />
        </svg>
      </div>
      <div className="zdy-mobile-list-empty-text">
        {locale?.emptyText ?? '暂无数据'}
      </div>
    </div>
  );

  const renderSortableItem = (item: ListItemProps, index: number) => {
    const key = item.key ?? index;
    const node = renderItem ? renderItem(item, index) : renderListItem(item, index);
    return (
      <SortableItem key={key} draggableId={String(key)} index={index}>
        {({ innerRef, draggableProps, dragHandleProps, isDragging }) => (
          <div
            ref={innerRef}
            {...draggableProps}
            className={classNames('zdy-mobile-list-sortable-item', {
              'zdy-sortable-item--dragging': isDragging,
            })}
          >
            <span
              className="zdy-mobile-list-drag-handle zdy-sortable-handle"
              title="拖拽排序"
              {...(dragHandleProps ?? {})}
            >
              <Icon type="drag" size={16} />
            </span>
            {node}
          </div>
        )}
      </SortableItem>
    );
  };

  const renderBody = () => {
    if (loading) return renderLoading();
    if (pagedDataSource.length === 0) return renderEmpty();

    const itemNodes = pagedDataSource.map((item, index) =>
      dragEnabled
        ? renderSortableItem(item, index)
        : renderItem
          ? renderItem(item, index)
          : renderListItem(item, index)
    );

    if (dragEnabled) {
      return (
        <SortableDroppable className="zdy-mobile-list-items">
          {itemNodes}
        </SortableDroppable>
      );
    }

    return <div className="zdy-mobile-list-items">{itemNodes}</div>;
  };

  const refreshText = pullState.refreshing
    ? locale?.refreshingText ?? '正在刷新...'
    : pullState.status === 'ready'
      ? locale?.releaseText ?? '松开立即刷新'
      : locale?.pullDownText ?? '下拉刷新';

  const listNode = (
    <div
      ref={rootRef}
      className={classNames(
        'zdy-mobile-list',
        {
          'zdy-mobile-list--divided': divided,
          'zdy-mobile-list--pulling': pullState.pulling
        },
        className
      )}
      style={style}
    >
      {header && <div className="zdy-mobile-list-header">{header}</div>}
      <div className="zdy-mobile-list-body">
        {pullConfig && (
          <div
            className={classNames('zdy-mobile-list-refresh', {
              'zdy-mobile-list-refresh--pulling': pullState.pulling
            })}
            style={{ height: pullState.distance }}
          >
            <div
              className="zdy-mobile-list-refresh-inner"
              style={{ height: pullState.threshold }}
            >
              {pullState.refreshing ? (
                <span className="zdy-mobile-list-spinner" />
              ) : (
                <span
                  className="zdy-mobile-list-refresh-arrow"
                  style={{
                    transform: `rotate(${Math.min(
                      pullState.distance / pullState.threshold,
                      1
                    ) * 180}deg)`
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M8 3v9"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M4.5 8.5L8 12l3.5-3.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              )}
              <span className="zdy-mobile-list-refresh-text">{refreshText}</span>
            </div>
          </div>
        )}
        {children ?? renderBody()}
        {loadConfig && !loading && pagedDataSource.length > 0 && (
          <div className="zdy-mobile-list-load-more">
            {loadState.loading ? (
              <>
                <span className="zdy-mobile-list-spinner" />
                <span>{locale?.loadingText ?? '正在加载...'}</span>
              </>
            ) : loadConfig.hasMore === false ? (
              <span>{locale?.noMoreText ?? '没有更多了'}</span>
            ) : (
              <span>{locale?.loadMoreText ?? '上拉加载更多'}</span>
            )}
          </div>
        )}
      </div>
      {paginationConfig && !loadConfig && !loading && (
        <MPagination
          mode="simple"
          swipeable={false}
          current={current}
          pageSize={pageSize}
          total={total}
          hideOnSinglePage
          onChange={page => handlePageChange(page)}
        />
      )}
      {footer && <div className="zdy-mobile-list-footer">{footer}</div>}
    </div>
  );

  return dragEnabled ? (
    <SortableProvider onDragEnd={handleSortEnd}>{listNode}</SortableProvider>
  ) : (
    listNode
  );
};

export default MList;
