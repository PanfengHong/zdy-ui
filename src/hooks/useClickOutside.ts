/**
 * 点击外部检测 hook。
 * 在 document 上监听 mousedown/pointerdown，事件目标不在任一指定 ref 内时调用 handler。
 * ignoreSelector 可排除 portal 浮层等“视觉上在外部、语义上属于组件内部”的节点。
 */
import { useEffect } from 'react';
import type { RefObject } from 'react';
import { useLatest } from './useLatest';

type ElementRef = RefObject<HTMLElement | null> | undefined;

export interface UseClickOutsideOptions {
  enabled?: boolean;
  eventType?: 'mousedown' | 'pointerdown';
  ignoreSelector?: string;
}

export function useClickOutside(
  refs: ElementRef | ElementRef[],
  handler: (event: MouseEvent | PointerEvent) => void,
  { enabled = true, eventType = 'mousedown', ignoreSelector }: UseClickOutsideOptions = {}
) {
  // refs 和 handler 都存最新值，避免每次渲染重新绑定 document 事件。
  const refsRef = useLatest(Array.isArray(refs) ? refs : [refs]);
  const handlerRef = useLatest(handler);

  useEffect(() => {
    // 未启用或 SSR 环境下不注册监听。
    if (!enabled || typeof document === 'undefined') return;

    const listener = (event: Event) => {
      const target = event.target;
      // 只有 DOM 节点才能判断包含关系。
      if (!(target instanceof Node)) return;

      // 命中忽略选择器（例如浮层 portal）时不算外部点击。
      if (ignoreSelector && target instanceof Element && target.closest(ignoreSelector)) return;
      // 任一 ref 包含目标节点都属于内部点击。
      if (refsRef.current.some(ref => ref?.current?.contains(target))) return;

      // 排除以上情况后触发外部点击回调。
      handlerRef.current(event as MouseEvent | PointerEvent);
    };

    document.addEventListener(eventType, listener);
    return () => document.removeEventListener(eventType, listener);
  }, [enabled, eventType, ignoreSelector, handlerRef, refsRef]);
}
