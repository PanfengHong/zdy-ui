/**
 * List 组件族共享分页 hook。
 * 统一当前页钳制、每页条数推导、数据切片和页码变化回调；
 * 不负责分页 UI，PC 与移动端可各自渲染符合平台习惯的分页器。
 */
import { useMemo, useState } from 'react';
import type { ListPaginationConfig } from './types';

export interface UseListPaginationOptions<T> {
  dataSource?: T[];
  pagination?: false | ListPaginationConfig;
}

export function useListPagination<T>({
  dataSource,
  pagination
}: UseListPaginationOptions<T>) {
  const [currentPage, setCurrentPage] = useState(1);
  const paginationConfig = pagination === false ? null : pagination;
  const pageSize = paginationConfig?.pageSize || 10;
  const total = paginationConfig?.total ?? dataSource?.length ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  // 数据变少时把当前页钳制回有效范围，避免渲染空页。
  const current = Math.min(currentPage, totalPages);

  const pagedDataSource = useMemo(() => {
    if (!dataSource) return [];
    // 未开启分页时直接返回完整数据。
    if (!paginationConfig) return dataSource;
    const start = (current - 1) * pageSize;
    return dataSource.slice(start, start + pageSize);
  }, [dataSource, paginationConfig, current, pageSize]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // 同时通知外部，便于受控组件或业务侧同步页码。
    paginationConfig?.onChange?.(page, pageSize);
  };

  return {
    paginationConfig,
    pageSize,
    total,
    totalPages,
    current,
    pagedDataSource,
    handlePageChange
  };
}
