/**
 * Table 组件族共享分页 hook。
 * 现在只负责把统一分页内核适配为 Table 的返回契约，
 * 受控状态、服务端分页、越界钳制、切片和回调逻辑都由 shared/Pagination/usePagination 提供。
 */
import { usePagination } from '../Pagination/usePagination';
import type { TablePaginationConfig, TableRecord } from './types';

export interface UseTablePaginationOptions {
  dataSource: TableRecord[];
  pagination?: boolean | TablePaginationConfig;
}

export function useTablePagination({
  dataSource,
  pagination
}: UseTablePaginationOptions) {
  const {
    pageConfig,
    paginationEnabled,
    isRemotePagination,
    pageCurrent,
    safePageCurrent,
    pageSize,
    pageTotal,
    totalPages,
    pageRange,
    pageOffset,
    displayData,
    handlePageChange,
    handlePageSizeChange
  } = usePagination<TableRecord>({ dataSource, pagination });

  return {
    pageConfig,
    paginationEnabled,
    isRemotePagination,
    pageCurrent,
    safePageCurrent,
    pageSize,
    pageTotal,
    totalPages,
    pageRange,
    pageOffset,
    displayData,
    handlePageChange,
    handlePageSizeChange
  };
}
