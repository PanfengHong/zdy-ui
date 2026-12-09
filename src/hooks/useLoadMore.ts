/**
 * 上拉加载 hook。
 * 监听滚动容器，当距离底部小于阈值时触发 onLoadMore，
 * 内部维护 loading 状态并防止同一次滚动重复触发。
 */
import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { useLatest } from './useLatest';
import { getDistanceToBottom, getScrollContainer } from './scrollContainer';

export interface UseLoadMoreOptions {
  /** 列表根节点，用于查找滚动容器 */
  targetRef: RefObject<HTMLElement | null>;
  /** 加载更多回调，返回 Promise 时会在完成后重新检查是否继续加载 */
  onLoadMore: () => void | Promise<void>;
  enabled?: boolean;
  hasMore?: boolean;
  /** 距离底部多少像素时触发，默认 60 */
  threshold?: number;
}

export function useLoadMore(options: UseLoadMoreOptions) {
  const { targetRef, enabled = true, hasMore = true } = options;
  const threshold = options.threshold ?? 60;

  const latestRef = useLatest({
    onLoadMore: options.onLoadMore,
    hasMore,
    threshold
  });

  const [loading, setLoading] = useState(false);
  const loadingRef = useRef(false);

  useEffect(() => {
    const el = targetRef.current;
    if (!el || !enabled) return;

    const container = getScrollContainer(el);
    let timer: number | null = null;
    let disposed = false;

    const check = () => {
      if (disposed || loadingRef.current) return;
      const {
        onLoadMore,
        hasMore: nextHasMore,
        threshold: nextThreshold
      } = latestRef.current;
      if (!nextHasMore) return;
      if (getDistanceToBottom(container) > nextThreshold) return;

      loadingRef.current = true;
      setLoading(true);
      Promise.resolve()
        .then(() => onLoadMore())
        .catch(() => undefined)
        .finally(() => {
          if (disposed) return;
          // 等待数据渲染后再判断是否仍然未填满容器
          window.setTimeout(() => {
            if (disposed) return;
            loadingRef.current = false;
            setLoading(false);
            check();
          }, 60);
        });
    };

    const handleScroll = () => {
      if (timer !== null) window.clearTimeout(timer);
      timer = window.setTimeout(check, 80);
    };

    const handleResize = () => handleScroll();

    const scrollTarget: EventTarget = container;
    scrollTarget.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    // 首屏内容不足时自动补足
    check();

    return () => {
      disposed = true;
      if (timer !== null) window.clearTimeout(timer);
      scrollTarget.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [enabled, latestRef, targetRef]);

  return { loading };
}
