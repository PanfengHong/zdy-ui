import classNames from 'classnames';
import { useListPagination } from '../../shared/List/useListPagination';
import type { ListItemProps, MListProps } from './types';

import './MList.less';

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
  className = '',
  style
}: MListProps) => {
  const {
    paginationConfig,
    total,
    totalPages,
    current,
    pagedDataSource,
    handlePageChange
  } = useListPagination({ dataSource, pagination });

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

  const renderBody = () => {
    if (loading) return renderLoading();
    if (pagedDataSource.length === 0) return renderEmpty();

    return (
      <div className="zdy-mobile-list-items">
        {pagedDataSource.map((item, index) =>
          renderItem ? renderItem(item, index) : renderListItem(item, index)
        )}
      </div>
    );
  };

  return (
    <div
      className={classNames(
        'zdy-mobile-list',
        { 'zdy-mobile-list--divided': divided },
        className
      )}
      style={style}
    >
      {header && <div className="zdy-mobile-list-header">{header}</div>}
      <div className="zdy-mobile-list-body">{children ?? renderBody()}</div>
      {paginationConfig && !loading && totalPages > 1 && (
        <div className="zdy-mobile-list-pagination">
          <button
            type="button"
            className="zdy-mobile-list-pagination-btn"
            disabled={current <= 1}
            onClick={() => handlePageChange(current - 1)}
          >
            上一页
          </button>
          <span className="zdy-mobile-list-pagination-text">
            {current} / {totalPages} · 共 {total} 条
          </span>
          <button
            type="button"
            className="zdy-mobile-list-pagination-btn"
            disabled={current >= totalPages}
            onClick={() => handlePageChange(current + 1)}
          >
            下一页
          </button>
        </div>
      )}
      {footer && <div className="zdy-mobile-list-footer">{footer}</div>}
    </div>
  );
};

export default MList;
