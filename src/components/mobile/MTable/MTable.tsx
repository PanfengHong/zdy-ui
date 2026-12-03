import type { CSSProperties, ReactNode } from 'react';
import classNames from 'classnames';
import MSwipeAction from '../MSwipeAction';
import type { MSwipeActionItem } from '../MSwipeAction';
import MPagination from '../MPagination';
import { useTablePagination } from '../../shared/Table/useTablePagination';
import type {
  MTableProps,
  TableColumn,
  TableRecord
} from './types';

import './MTable.less';

const getColumnKey = (column: TableColumn, index: number) =>
  column.key ?? (typeof column.dataIndex === 'string' ? column.dataIndex : `column-${index}`);

const getRowKeyValue = (record: TableRecord, index: number, rowKey: string) => {
  const value = record[rowKey];
  return value === undefined || value === null ? index : (value as string | number);
};

const getCellValue = (
  column: TableColumn,
  record: TableRecord,
  index: number
) => {
  const value = column.dataIndex ? record[column.dataIndex] : undefined;
  if (column.render) return column.render(value, record, index);
  return value === undefined || value === null ? '-' : (value as ReactNode);
};

const getCellStyle = (column: TableColumn): CSSProperties => ({
  width: column.width,
  textAlign: column.align
});

const MTable = <T extends object = TableRecord>({
  columns: columnList,
  dataSource: rowList,
  mode = 'table',
  rowKey = 'key',
  divided = true,
  loading = false,
  locale,
  rowActions,
  renderCard,
  pagination = false,
  inline = false,
  className = '',
  style
}: MTableProps<T>) => {
  // 组件内部统一按 TableRecord 处理，对外保留行数据的泛型
  const columns = columnList as TableColumn[];
  const dataSource = rowList as TableRecord[];
  const {
    pageConfig,
    paginationEnabled,
    safePageCurrent,
    pageSize,
    pageTotal,
    displayData,
    pageOffset,
    handlePageChange,
    handlePageSizeChange
  } = useTablePagination({ dataSource, pagination });

  const hasRowActions = Boolean(rowActions && rowActions.length > 0);

  const renderCardContent = (record: TableRecord, globalIndex: number) => {
    if (renderCard) return renderCard(record as unknown as T, globalIndex);

    const [primaryColumn, ...restColumns] = columns;

    return (
      <div className="zdy-mobile-table-card">
        {primaryColumn && (
          <div className="zdy-mobile-table-card-head">
            <span className="zdy-mobile-table-card-title">
              {getCellValue(primaryColumn, record, globalIndex)}
            </span>
          </div>
        )}
        {restColumns.length > 0 && (
          <div className="zdy-mobile-table-card-fields">
            {restColumns.map((column, columnIndex) => (
              <div className="zdy-mobile-table-card-field" key={getColumnKey(column, columnIndex + 1)}>
                <span className="zdy-mobile-table-card-field-label">{column.title}</span>
                <span className="zdy-mobile-table-card-field-value">
                  {getCellValue(column, record, globalIndex)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderCardRow = (record: TableRecord, index: number) => {
    const globalIndex = pageOffset + index;
    const key = getRowKeyValue(record, globalIndex, rowKey);
    const card = renderCardContent(record, globalIndex);
    const swipeActions: MSwipeActionItem[] | undefined = rowActions?.map(action => ({
      key: action.key,
      text: action.label,
      danger: action.danger,
      disabled: action.disabled,
      onClick: () => action.onClick?.(record as unknown as T, globalIndex)
    }));

    return (
      <div className="zdy-mobile-table-row" key={key}>
        {swipeActions && swipeActions.length > 0 ? (
          <MSwipeAction actions={swipeActions}>{card}</MSwipeAction>
        ) : (
          card
        )}
      </div>
    );
  };

  const renderTable = () => (
    <div className="zdy-mobile-table-scroll">
      <table className="zdy-mobile-table-grid">
        <thead>
          <tr>
            {columns.map((column, columnIndex) => (
              <th key={getColumnKey(column, columnIndex)} style={getCellStyle(column)} scope="col">
                {column.title}
              </th>
            ))}
            {hasRowActions && (
              <th className="zdy-mobile-table-actions-head" scope="col">操作</th>
            )}
          </tr>
        </thead>
        <tbody>
          {displayData.map((record, index) => {
            const globalIndex = pageOffset + index;
            const key = getRowKeyValue(record, globalIndex, rowKey);

            return (
              <tr key={key}>
                {columns.map((column, columnIndex) => (
                  <td key={getColumnKey(column, columnIndex)} style={getCellStyle(column)}>
                    {getCellValue(column, record, globalIndex)}
                  </td>
                ))}
                {hasRowActions && (
                  <td className="zdy-mobile-table-actions-cell">
                    <div className="zdy-mobile-table-actions">
                      {rowActions?.map(action => (
                        <button
                          type="button"
                          key={action.key}
                          className={classNames('zdy-mobile-table-action', {
                            'zdy-mobile-table-action--danger': action.danger,
                            'zdy-mobile-table-action--divided': action.divider
                          })}
                          disabled={action.disabled}
                          onClick={() => action.onClick?.(record as unknown as T, globalIndex)}
                        >
                          {action.icon && (
                            <span className="zdy-mobile-table-action-icon">{action.icon}</span>
                          )}
                          <span>{action.label}</span>
                        </button>
                      ))}
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  const renderLoading = () => (
    <div className="zdy-mobile-table-loading">
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="zdy-mobile-table-loading-row">
          <div className="zdy-mobile-table-loading-line zdy-mobile-table-loading-line--title" />
          <div className="zdy-mobile-table-loading-line" />
          <div className="zdy-mobile-table-loading-line zdy-mobile-table-loading-line--short" />
        </div>
      ))}
    </div>
  );

  const renderEmpty = () => (
    <div className="zdy-mobile-table-empty">
      <div className="zdy-mobile-table-empty-icon">
        <svg width="64" height="41" viewBox="0 0 64 41" fill="none">
          <path
            className="zdy-mobile-table-empty-stroke"
            d="M24 35C24 35 28 31 32 31C36 31 40 35 40 35"
          />
          <circle className="zdy-mobile-table-empty-fill" cx="44" cy="17" r="1" />
          <circle className="zdy-mobile-table-empty-fill" cx="20" cy="17" r="1" />
          <rect className="zdy-mobile-table-empty-stroke" x="4" y="6" width="56" height="31" rx="2" />
          <path className="zdy-mobile-table-empty-stroke" d="M4 14L32 6L60 14" />
          <circle className="zdy-mobile-table-empty-stroke" cx="32" cy="22" r="3" />
        </svg>
      </div>
      <div className="zdy-mobile-table-empty-text">
        {locale?.emptyText ?? '暂无数据'}
      </div>
    </div>
  );

  const renderBody = () => {
    if (loading) return renderLoading();
    if (displayData.length === 0) return renderEmpty();
    if (mode === 'card') {
      return (
        <div className="zdy-mobile-table-body">
          {displayData.map(renderCardRow)}
        </div>
      );
    }
    return renderTable();
  };

  return (
    <div
      className={classNames(
        'zdy-mobile-table',
        `zdy-mobile-table--${mode}`,
        { 'zdy-mobile-table--divided': divided },
        className
      )}
      style={style}
    >
      {renderBody()}
      {paginationEnabled && !loading && (
        <div className="zdy-mobile-table-pagination">
          <MPagination
            current={safePageCurrent}
            pageSize={pageSize}
            total={pageTotal}
            mode="compact"
            swipeable={false}
            inline={inline}
            showSizeChanger={pageConfig.showSizeChanger}
            pageSizeOptions={pageConfig.pageSizeOptions}
            showTotal={pageConfig.showTotal ?? undefined}
            onChange={handlePageChange}
            onShowSizeChange={handlePageSizeChange}
          />
        </div>
      )}
    </div>
  );
};

export default MTable;
