/**
 * 拖动后误触点击拦截 hook。
 * 在 pointermove 中标记“本次交互已拖动”，浏览器补发的 click 会在捕获阶段被阻止。
 * 供轮播、滑动操作等手势组件复用，返回稳定的方法引用以便作为 effect 依赖。
 */
import { useCallback, useMemo, useRef } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';

export function useDragClickGuard() {
  // 标记当前手势是否已经产生位移。
  const draggedRef = useRef(false);

  const markDragged = useCallback(() => {
    // 在拖动超过阈值时调用，标识后续 click 应被视为误触。
    draggedRef.current = true;
  }, []);

  const reset = useCallback(() => {
    // 新一轮 pointerdown 时清除上一轮遗留的拖动标记。
    draggedRef.current = false;
  }, []);

  const onClickCapture = useCallback((event: ReactMouseEvent) => {
    if (!draggedRef.current) return false;
    // 拦截后立刻复位，避免影响下一次正常点击。
    reset();
    // 阻止浏览器在拖动结束后补发的 click 继续触发业务 handler。
    event.preventDefault();
    event.stopPropagation();
    return true;
  }, [reset]);

  // 保持返回对象引用稳定，减少对使用方 effect 依赖的影响。
  return useMemo(
    () => ({ draggedRef, markDragged, reset, onClickCapture }),
    [markDragged, reset, onClickCapture]
  );
}
