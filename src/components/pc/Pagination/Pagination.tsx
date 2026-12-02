import React, { useMemo, useState } from 'react';
import classNames from 'classnames';
import type { PaginationProps } from './types';
import Icon from '../Icon/Icon';
import { usePagination } from '../../shared/Pagination/usePagination';
import type { PaginationConfig } from '../../shared/Pagination/types';

import './Pagination.less';

// 计算页码列表，包含省略号
const getPageList = (current: number, total: number): (number | string)[] => {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | string)[] = [1];

  if (current <= 4) {
    // 靠近开头
    pages.push(2, 3, 4, 5, '...', total);
  } else if (current >= total - 3) {
    // 靠近末尾
    pages.push('...', total - 4, total - 3, total - 2, total - 1, total);
  } else {
    // 中间
    pages.push('...', current - 1, current, current + 1, '...', total);
  }

  return pages;
};

const Pagination: React.FC<PaginationProps> = ({
  current: controlledCurrent,
  defaultCurrent = 1,
  pageSize: controlledPageSize,
  defaultPageSize = 10,
  total = 0,
  showSizeChanger = false,
  showQuickJumper = false,
  showTotal,
  pageSizeOptions = [10, 20, 50, 100],
  size = 'default',
  disabled = false,
  simple = false,
  mode = 'default',
  hideOnSinglePage = false,
  onChange,
  onShowSizeChange,
  className = '',
  style
}) => {
  // 与 PC Table / List 共用同一套分页状态逻辑。
  const paginationConfig = useMemo<PaginationConfig>(
    () => ({
      current: controlledCurrent,
      defaultCurrent,
      pageSize: controlledPageSize,
      defaultPageSize,
      total,
      onChange,
      onShowSizeChange
    }),
    [controlledCurrent, defaultCurrent, controlledPageSize, defaultPageSize, total, onChange, onShowSizeChange]
  );

  const {
    safePageCurrent: current,
    pageSize,
    totalPages,
    pageRange,
    handlePageChange: updatePage,
    handlePageSizeChange: updatePageSize
  } = usePagination({ pagination: paginationConfig });

  const [jumperValue, setJumperValue] = useState('');
  const [rangeStart, rangeEnd] = pageRange;

  // 所有 hooks 调用完成后再决定单页隐藏，避免条件 hook。
  if (hideOnSinglePage && totalPages <= 1) return null;

  const handleChange = (page: number, nextSize: number = pageSize) => {
    if (!Number.isFinite(page)) return;
    updatePage(page, nextSize);
  };

  const handlePageSizeChange = (newSize: number) => {
    const nextTotalPages = Math.max(1, Math.ceil(total / newSize));
    const nextPage = Math.min(current, nextTotalPages);
    updatePageSize(nextPage, newSize);
    // 保持原有行为：条数变化同时触发 onShowSizeChange 与 onChange。
    updatePage(nextPage, newSize);
  };

  const goPrev = () => {
    if (current > 1) handleChange(current - 1, pageSize);
  };

  const goNext = () => {
    if (current < totalPages) handleChange(current + 1, pageSize);
  };

  const handleJumperKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const page = parseInt(jumperValue, 10);
      if (!isNaN(page) && page >= 1 && page <= totalPages) {
        handleChange(page, pageSize);
      }
      setJumperValue('');
    }
  };

  const pageList = getPageList(current, totalPages);
  const isListMode = mode === 'list';
  const showListNav = isListMode && totalPages > 7;

  const rootClass = classNames(
    'zdy-pagination',
    `zdy-pagination--${size}`,
    {
      'zdy-pagination--disabled': disabled,
      'zdy-pagination--list': isListMode
    },
    className
  );

  const renderPagers = () => pageList.map((page, index) => {
    if (page === '...') {
      return isListMode ? (
        <span key={`ellipsis-${index}`} className="zdy-pagination-ellipsis">...</span>
      ) : (
        <li key={`ellipsis-${index}`} className="zdy-pagination-ellipsis">•••</li>
      );
    }

    const pageNum = page as number;
    const pagerClass = classNames('zdy-pagination-pager', {
      'zdy-pagination-pager--active': pageNum === current
    });
    const handlePagerClick = () => pageNum !== current && handleChange(pageNum, pageSize);

    return isListMode ? (
      <button
        type="button"
        key={pageNum}
        className={pagerClass}
        disabled={disabled}
        onClick={handlePagerClick}
      >
        {pageNum}
      </button>
    ) : (
      <li key={pageNum} className={pagerClass} onClick={handlePagerClick}>
        {pageNum}
      </li>
    );
  });

  const sizeChanger = showSizeChanger && (
    <select
      className="zdy-pagination-size-changer"
      value={pageSize}
      onChange={(e) => handlePageSizeChange(Number(e.target.value))}
      disabled={disabled}
    >
      {pageSizeOptions.map((opt) => (
        <option key={opt} value={opt}>
          {opt} 条/页
        </option>
      ))}
    </select>
  );

  const quickJumper = showQuickJumper && (
    <span className="zdy-pagination-quick-jumper">
      跳至
      <input
        type="text"
        value={jumperValue}
        onChange={(e) => setJumperValue(e.target.value)}
        onKeyDown={handleJumperKeyDown}
        disabled={disabled}
        className="zdy-pagination-quick-jumper-input"
      />
      页
    </span>
  );

  // ====== List 模式：承接 PC List 原有的页码按钮 + 文本导航 ======
  if (isListMode) {
    return (
      <div className={rootClass} style={style}>
        {showTotal && (
          <span className="zdy-pagination-total-text">
            {showTotal(total, [rangeStart, rangeEnd])}
          </span>
        )}
        {showListNav && (
          <button
            type="button"
            className="zdy-pagination-prev zdy-pagination-prev--nav"
            onClick={goPrev}
            disabled={disabled || current <= 1}
          >
            ‹
          </button>
        )}
        <div className="zdy-pagination-pager-list">{renderPagers()}</div>
        {showListNav && (
          <button
            type="button"
            className="zdy-pagination-next zdy-pagination-next--nav"
            onClick={goNext}
            disabled={disabled || current >= totalPages}
          >
            ›
          </button>
        )}
        {sizeChanger}
        {quickJumper}
      </div>
    );
  }

  // ====== 简洁模式 ======
  if (simple) {
    return (
      <div className={rootClass} style={style}>
        <button
          className="zdy-pagination-prev"
          onClick={goPrev}
          disabled={disabled || current <= 1}
        >
          <Icon type="chevron-left" size={14} color="currentColor" />
        </button>
        <span className="zdy-pagination-simple-pager">
          <input
            type="text"
            value={String(current)}
            onChange={(e) => {
              const val = parseInt(e.target.value, 10);
              if (!isNaN(val) && val >= 1 && val <= totalPages) {
                handleChange(val, pageSize);
              }
            }}
            disabled={disabled}
            className="zdy-pagination-simple-input"
          />
          <span className="zdy-pagination-simple-slash">/</span>
          <span>{totalPages}</span>
        </span>
        <button
          className="zdy-pagination-next"
          onClick={goNext}
          disabled={disabled || current >= totalPages}
        >
          <Icon type="chevron-right" size={14} color="currentColor" />
        </button>
      </div>
    );
  }

  return (
    <div className={rootClass} style={style}>
      {/* 总数显示 */}
      {showTotal && (
        <span className="zdy-pagination-total-text">
          {showTotal(total, [rangeStart, rangeEnd])}
        </span>
      )}

      {/* 上一页 */}
      <button
        className={classNames('zdy-pagination-prev', { 'zdy-pagination-prev--disabled': current <= 1 })}
        onClick={goPrev}
        disabled={disabled || current <= 1}
      >
        <Icon type="chevron-left" size={14} color="currentColor" />
      </button>

      {/* 页码列表 */}
      <ul className="zdy-pagination-pager-list">
        {renderPagers()}
      </ul>

      {/* 下一页 */}
      <button
        className={classNames('zdy-pagination-next', { 'zdy-pagination-next--disabled': current >= totalPages })}
        onClick={goNext}
        disabled={disabled || current >= totalPages}
      >
        <Icon type="chevron-right" size={14} color="currentColor" />
      </button>

      {sizeChanger}
      {quickJumper}
    </div>
  );
};

export default Pagination;
