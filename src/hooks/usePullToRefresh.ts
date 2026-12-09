/**
 * 下拉刷新手势 hook。
 * 只负责手势与刷新状态：判断是否处于滚动容器顶部、阻尼计算下拉距离、
 * 释放后触发 onRefresh 并在完成后回弹；具体指示器 UI 由使用方渲染。
 * 同时兼容触摸与鼠标，便于在桌面预览中直接体验。
 */
import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { useLatest } from './useLatest';
import { getScrollContainer, getScrollTop } from './scrollContainer';

export type PullToRefreshStatus = 'idle' | 'pulling' | 'ready' | 'refreshing';

export interface UsePullToRefreshOptions {
  /** 手势区域与滚动容器查找的起点 */
  targetRef: RefObject<HTMLElement | null>;
  /** 刷新回调，返回 Promise 时会在完成后回弹 */
  onRefresh: () => void | Promise<void>;
  enabled?: boolean;
  /** 触发刷新的下拉距离，默认 56 */
  threshold?: number;
  /** 最大下拉距离，默认 96 */
  maxDistance?: number;
  /** 阻尼系数，默认 0.5 */
  resistance?: number;
}

export function usePullToRefresh(options: UsePullToRefreshOptions) {
  const { targetRef, enabled = true } = options;
  const threshold = options.threshold ?? 56;
  const maxDistance = options.maxDistance ?? 96;
  const resistance = options.resistance ?? 0.5;

  const latestRef = useLatest({
    onRefresh: options.onRefresh,
    threshold,
    maxDistance,
    resistance
  });

  const [distance, setDistance] = useState(0);
  const [status, setStatus] = useState<PullToRefreshStatus>('idle');
  const [pulling, setPulling] = useState(false);

  const distanceRef = useRef(0);
  const statusRef = useRef<PullToRefreshStatus>('idle');

  useEffect(() => {
    const el = targetRef.current;
    if (!el || !enabled) return;

    let tracking = false;
    let startY = 0;
    let container: ReturnType<typeof getScrollContainer> | null = null;
    let lastTouchAt = 0;
    let disposed = false;
    const timers = new Set<number>();

    const setDistanceValue = (value: number) => {
      distanceRef.current = value;
      setDistance(value);
    };

    const setStatusValue = (value: PullToRefreshStatus) => {
      statusRef.current = value;
      setStatus(value);
    };

    const schedule = (fn: () => void, delay: number) => {
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        if (!disposed) fn();
      }, delay);
      timers.add(timer);
    };

    // 未达到阈值或手势方向反转时回弹
    const reset = () => {
      tracking = false;
      setPulling(false);
      if (statusRef.current !== 'refreshing') {
        setStatusValue('idle');
        setDistanceValue(0);
      }
    };

    const finish = () => {
      if (!tracking) return;
      tracking = false;
      setPulling(false);
      if (statusRef.current === 'refreshing') return;

      const { threshold: nextThreshold, onRefresh } = latestRef.current;
      if (distanceRef.current < nextThreshold) {
        setStatusValue('idle');
        setDistanceValue(0);
        return;
      }

      setStatusValue('refreshing');
      setDistanceValue(nextThreshold);
      const startedAt = Date.now();
      Promise.resolve()
        .then(() => onRefresh())
        .catch(() => undefined)
        .finally(() => {
          // 保证刷新态至少展示 400ms，避免闪烁
          const remain = Math.max(0, 400 - (Date.now() - startedAt));
          schedule(() => {
            setStatusValue('idle');
            setDistanceValue(0);
          }, remain);
        });
    };

    const begin = (clientY: number) => {
      if (statusRef.current === 'refreshing') return;
      container = getScrollContainer(el);
      // 只有滚动容器在顶部时才接管下拉
      if (getScrollTop(container) > 0) return;
      tracking = true;
      startY = clientY;
      setPulling(true);
    };

    // 返回 true 表示本次移动已被下拉刷新消费，需要阻止默认滚动
    const move = (clientY: number): boolean => {
      if (!tracking) return false;
      if (!container || getScrollTop(container) > 0) {
        reset();
        return false;
      }
      const dy = clientY - startY;
      if (dy <= 0) {
        reset();
        return false;
      }
      const {
        threshold: nextThreshold,
        maxDistance: nextMax,
        resistance: nextResistance
      } = latestRef.current;
      const next = Math.min(nextMax, dy * nextResistance);
      setDistanceValue(next);
      setStatusValue(next >= nextThreshold ? 'ready' : 'pulling');
      return true;
    };

    const handleTouchStart = (event: TouchEvent) => {
      lastTouchAt = Date.now();
      if (event.touches.length !== 1) return;
      begin(event.touches[0].clientY);
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (event.touches.length !== 1) return;
      if (move(event.touches[0].clientY)) event.preventDefault();
    };

    const handleTouchEnd = () => finish();

    const handleMouseDown = (event: MouseEvent) => {
      // 触摸后浏览器会补发鼠标事件，短暂忽略避免重复起手
      if (event.button !== 0 || Date.now() - lastTouchAt < 500) return;
      begin(event.clientY);
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (!tracking) return;
      if (move(event.clientY)) event.preventDefault();
    };

    const handleMouseUp = () => finish();

    el.addEventListener('touchstart', handleTouchStart, { passive: true });
    // 需要阻止原生滚动，touchmove 必须是非 passive
    el.addEventListener('touchmove', handleTouchMove, { passive: false });
    el.addEventListener('touchend', handleTouchEnd);
    el.addEventListener('touchcancel', handleTouchEnd);
    el.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      disposed = true;
      timers.forEach(timer => window.clearTimeout(timer));
      timers.clear();
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchmove', handleTouchMove);
      el.removeEventListener('touchend', handleTouchEnd);
      el.removeEventListener('touchcancel', handleTouchEnd);
      el.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [enabled, latestRef, targetRef]);

  return {
    distance,
    status,
    pulling,
    refreshing: status === 'refreshing',
    threshold,
    maxDistance
  };
}
