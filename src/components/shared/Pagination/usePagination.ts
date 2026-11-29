/**
 * 分页组件族共享 hook。
 * 统一受控/非受控页码与条数、越界钳制、服务端分页判定、数据切片、范围计算和分页回调。
 * MPagination、MList、MTable 与 PC List/Table 都通过它驱动分页状态。
 */
import { useCallback, useMemo, useState } from 'react';
import type { PaginationConfig } from './types';

export interface UsePaginationOptions<T> {
  dataSource?: T[];
  pagination?: boolean | PaginationConfig;
  defaultPageSize?: number;
}

export interface UsePaginationResult<T> {
  pageConfig: PaginationConfig;
  paginationEnabled: boolean;
  isRemotePagination: boolean;
  isCurrentControlled: boolean;
  isPageSizeControlled: boolean;
  pageCurrent: number;
  safePageCurrent: number;
  pageSize: number;
  pageTotal: number;
  totalPages: number;
  pageRange: [number, number];
  pageOffset: number;
  displayData: T[];
  handlePageChange: (page: number, pageSize?: number) => void;
  handlePageSizeChange: (current: number, size: number) => void;
}

const clampPage = (page: number, totalPages: number) =>
  Math.min(Math.max(1, Math.trunc(page)), totalPages);

export function usePagination<T>({
  dataSource,
  pagination,
  defaultPageSize = 10
}: UsePaginationOptions<T>): UsePaginationResult<T> {
  // 缓存派生出的配置对象，避免分页回调每次渲染都因新对象引用而重建。
  const pageConfig = useMemo<PaginationConfig>(
    () => (pagination && typeof pagination === 'object' ? pagination : {}),
    [pagination]
  );
  const paginationEnabled = pagination !== false && pagination !== undefined && pagination !== null;
  // 显式传 total 表示服务端分页，dataSource 已是当前页数据，不再切片。
  const isRemotePagination = pageConfig.total !== undefined;
  const isCurrentControlled = pageConfig.current !== undefined;
  const isPageSizeControlled = pageConfig.pageSize !== undefined;

  const [innerPageCurrent, setInnerPageCurrent] = useState(
    pageConfig.current ?? pageConfig.defaultCurrent ?? 1
  );
  const [innerPageSize, setInnerPageSize] = useState(
    pageConfig.pageSize ?? pageConfig.defaultPageSize ?? defaultPageSize
  );

  // 受控值优先，非受控时读取内部 state。
  const pageCurrent = pageConfig.current ?? innerPageCurrent;
  const pageSize = pageConfig.pageSize ?? innerPageSize;
  const pageTotal = pageConfig.total ?? dataSource?.length ?? 0;
  const totalPages = Math.max(1, Math.ceil(pageTotal / pageSize));
  // 数据变少时把页码钳制回有效范围，避免渲染空页。
  const safePageCurrent = clampPage(pageCurrent, totalPages);

  // 非受控模式下，数据总量或每页条数变化后同步修正越界的当前页。
  const [prevTotalPages, setPrevTotalPages] = useState(totalPages);
  if (prevTotalPages !== totalPages) {
    setPrevTotalPages(totalPages);
    if (!isCurrentControlled && innerPageCurrent > totalPages) {
      setInnerPageCurrent(totalPages);
    }
  }

  const displayData = useMemo(() => {
    const list = dataSource ?? [];
    if (!paginationEnabled || isRemotePagination) return list;
    const start = (safePageCurrent - 1) * pageSize;
    return list.slice(start, start + pageSize);
  }, [dataSource, paginationEnabled, isRemotePagination, safePageCurrent, pageSize]);

  const pageRange = useMemo<[number, number]>(() => {
    if (pageTotal === 0) return [0, 0];
    return [
      (safePageCurrent - 1) * pageSize + 1,
      Math.min(safePageCurrent * pageSize, pageTotal)
    ];
  }, [safePageCurrent, pageSize, pageTotal]);

  // 前端分页下，列表项序号需要从页内下标换算为全量数据下标。
  const pageOffset = paginationEnabled && !isRemotePagination
    ? (safePageCurrent - 1) * pageSize
    : 0;

  const handlePageChange = useCallback(
    (page: number, size: number = pageSize) => {
      if (!Number.isFinite(page) || !Number.isFinite(size)) return;
      const targetPageSize = Math.max(1, Math.trunc(size));
      const nextTotalPages = Math.max(1, Math.ceil(pageTotal / targetPageSize));
      const targetPage = clampPage(page, nextTotalPages);

      if (!isCurrentControlled) setInnerPageCurrent(targetPage);
      if (!isPageSizeControlled && targetPageSize !== pageSize) setInnerPageSize(targetPageSize);
      pageConfig.onChange?.(targetPage, targetPageSize);
    },
    [pageConfig, isCurrentControlled, isPageSizeControlled, pageSize, pageTotal]
  );

  const handlePageSizeChange = useCallback(
    (current: number, size: number) => {
      if (!Number.isFinite(current) || !Number.isFinite(size)) return;
      const targetPageSize = Math.max(1, Math.trunc(size));
      const nextTotalPages = Math.max(1, Math.ceil(pageTotal / targetPageSize));
      const targetPage = clampPage(current, nextTotalPages);

      if (!isCurrentControlled) setInnerPageCurrent(targetPage);
      if (!isPageSizeControlled) setInnerPageSize(targetPageSize);
      pageConfig.onShowSizeChange?.(targetPage, targetPageSize);
    },
    [pageConfig, isCurrentControlled, isPageSizeControlled, pageTotal]
  );

  return {
    pageConfig,
    paginationEnabled,
    isRemotePagination,
    isCurrentControlled,
    isPageSizeControlled,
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
