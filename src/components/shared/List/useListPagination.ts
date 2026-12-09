/**
 * List 组件族共享分页 hook。
 * 现在只负责把统一分页内核适配为 List 的返回契约，
 * 状态、钳制、切片和回调逻辑都由 shared/Pagination/usePagination 提供。
 */
import { usePagination } from '../Pagination/usePagination';
import type { ListPaginationConfig } from './types';

export interface UseListPaginationOptions<T> {
  dataSource?: T[];
  pagination?: false | ListPaginationConfig;
}

export function useListPagination<T>({
  dataSource,
  pagination
}: UseListPaginationOptions<T>) {
  const {
    pageConfig,
    pageSize,
    pageTotal,
    totalPages,
    safePageCurrent,
    pageOffset,
    displayData,
    handlePageChange
  } = usePagination<T>({ dataSource, pagination });

  return {
    paginationConfig: pagination ? pageConfig : null,
    pageSize,
    total: pageTotal,
    totalPages,
    current: safePageCurrent,
    pageOffset,
    pagedDataSource: displayData,
    handlePageChange
  };
}
