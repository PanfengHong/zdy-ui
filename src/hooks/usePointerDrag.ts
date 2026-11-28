/**
 * 指针拖拽手势骨架 hook。
 * 负责 pointerdown 起点记录、pointerId 校验、首次移动锁轴、最小位移判定，
 * 以及 pointermove / pointerup / pointercancel 全局监听与卸载清理。
 * 吸附、翻页、轮播跳页等业务语义仍留在组件回调中，hook 不感知具体组件。
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { useLatest } from './useLatest';

export type DragAxis = 'x' | 'y' | 'both';

export interface PointerDragState {
  startX: number;
  startY: number;
  dx: number;
  dy: number;
  axis: '' | 'x' | 'y';
  pointerId: number | null;
  moved: boolean;
}

export interface UsePointerDragOptions {
  enabled?: boolean;
  axis?: DragAxis;
  minDistance?: number;
  axisRatio?: number;
  onStart?: (state: PointerDragState, event: ReactPointerEvent) => void;
  onMove?: (state: PointerDragState, event: PointerEvent) => void;
  onEnd?: (state: PointerDragState, event: PointerEvent) => void;
  onCancel?: (state: PointerDragState, event: PointerEvent) => void;
}

export function usePointerDrag(options: UsePointerDragOptions = {}) {
  // 配置经 useLatest 读取，组件重渲染时不会重建拖拽状态或解绑监听器。
  const optionsRef = useLatest(options);
  const [dragging, setDragging] = useState(false);
  // 拖拽状态用 ref 保存，事件回调始终读写同一份最新数据。
  const dragStateRef = useRef<PointerDragState>({
    startX: 0,
    startY: 0,
    dx: 0,
    dy: 0,
    axis: '',
    pointerId: null,
    moved: false
  });

  const onPointerDown = useCallback((event: ReactPointerEvent) => {
    if (!optionsRef.current.enabled) return;
    // 鼠标只接受左键，避免右键拖动误触发手势。
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    const state = dragStateRef.current;
    // 开始新一轮拖拽时重置起点、位移、方向和拖动标记。
    state.startX = event.clientX;
    state.startY = event.clientY;
    state.dx = 0;
    state.dy = 0;
    state.axis = '';
    state.pointerId = event.pointerId;
    state.moved = false;
    setDragging(true);
    // 通知组件手势开始，便于暂停自动播放等副作用。
    optionsRef.current.onStart?.(state, event);
  }, [optionsRef]);

  useEffect(() => {
    // 只在拖拽激活期间监听全局移动和结束事件。
    if (!dragging) return;

    const handleMove = (event: PointerEvent) => {
      const state = dragStateRef.current;
      // 多指场景下只处理按下时记录的那根指针。
      if (state.pointerId !== event.pointerId) return;

      // 计算相对起点的位移，并同步到 ref 供组件回调读取。
      const dx = event.clientX - state.startX;
      const dy = event.clientY - state.startY;
      state.dx = dx;
      state.dy = dy;

      const {
        axis = 'x',
        minDistance = 6,
        axisRatio = 1,
        onMove
      } = optionsRef.current;

      // 首次移动时根据位移和比例锁定方向，避免手势在 x/y 之间抖动。
      if (!state.axis) {
        if (Math.abs(dx) < minDistance && Math.abs(dy) < minDistance) return;

        if (axis === 'x') {
          state.axis = minDistance === 0 || Math.abs(dx) > Math.abs(dy) * axisRatio ? 'x' : 'y';
        } else if (axis === 'y') {
          state.axis = minDistance === 0 || Math.abs(dy) > Math.abs(dx) * axisRatio ? 'y' : 'x';
        } else {
          state.axis = Math.abs(dx) > Math.abs(dy) * axisRatio ? 'x' : 'y';
        }

        // 组件只允许单方向时，方向不符就交给页面滚动等默认行为。
        if (axis !== 'both' && state.axis !== axis) return;
      }

      // 已锁定方向后持续过滤非目标方向，并屏蔽业务回调。
      if (axis !== 'both' && state.axis !== axis) return;
      // 超过最小位移才算有效拖动，供 useDragClickGuard 判断误触。
      if (Math.max(Math.abs(dx), Math.abs(dy)) >= minDistance) {
        state.moved = true;
      }
      onMove?.(state, event);
    };

    const handleEnd = (event: PointerEvent) => {
      const state = dragStateRef.current;
      if (state.pointerId !== event.pointerId) return;
      setDragging(false);
      // 先通知组件做吸附/翻页等决策，再释放当前 pointerId。
      optionsRef.current.onEnd?.(state, event);
      state.pointerId = null;
    };

    const handleCancel = (event: PointerEvent) => {
      const state = dragStateRef.current;
      if (state.pointerId !== event.pointerId) return;
      setDragging(false);
      // 取消时只给组件清理机会，不执行结束业务。
      optionsRef.current.onCancel?.(state, event);
      state.pointerId = null;
    };

    // 监听挂在 window 上，保证指针移出元素后仍能完成手势。
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleEnd);
    window.addEventListener('pointercancel', handleCancel);
    return () => {
      // 卸载或拖拽停止时移除监听，避免内存泄漏和重复处理。
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleEnd);
      window.removeEventListener('pointercancel', handleCancel);
    };
  }, [dragging, optionsRef]);

  return { dragging, dragStateRef, onPointerDown };
}
