import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import { useDragClickGuard } from '../../../hooks/useDragClickGuard';
import { usePointerDrag } from '../../../hooks/usePointerDrag';
import type {
  CSSProperties,
  MouseEvent as ReactMouseEvent,
  ReactNode
} from 'react';

import './MSwipeAction.less';

// 滑动操作项
export interface MSwipeActionItem {
  key?: string;
  text: ReactNode;
  danger?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export interface MSwipeActionProps {
  // 左侧滑动后展示的操作项
  actions?: MSwipeActionItem[];
  children?: ReactNode;
  // 禁用滑动
  disabled?: boolean;
  // 触发展开的位移比例，0 ~ 1
  threshold?: number;
  // 点击操作项后是否自动收起
  closeOnAction?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
  className?: string;
  style?: CSSProperties;
}

const MSwipeAction = ({
  actions = [],
  children,
  disabled = false,
  threshold = 0.4,
  closeOnAction = true,
  onOpen,
  onClose,
  className = '',
  style
}: MSwipeActionProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  // 操作区宽度（用于计算位移与吸附）
  const [actionsWidth, setActionsWidth] = useState(0);
  // 内容区当前位移，范围 [-actionsWidth, 0]
  const [offset, setOffset] = useState(0);
  const [opened, setOpened] = useState(false);

  const offsetRef = useRef(0);
  const openedRef = useRef(false);
  const baseRef = useRef(0);
  const dragClickGuard = useDragClickGuard();

  const syncOffset = (value: number) => {
    offsetRef.current = value;
    setOffset(value);
  };

  const syncOpened = (value: boolean) => {
    openedRef.current = value;
    setOpened(value);
  };

  // 测量操作区宽度
  useLayoutEffect(() => {
    const el = actionsRef.current;
    if (!el) return;

    const measure = () => setActionsWidth(el.offsetWidth);
    measure();

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [actions.length]);

  // 容器宽度变化时保持展开状态下的位移正确
  useEffect(() => {
    if (openedRef.current) syncOffset(-actionsWidth);
  }, [actionsWidth]);

  // 禁用时自动收起
  useEffect(() => {
    if (disabled && openedRef.current) {
      syncOpened(false);
      syncOffset(0);
      onClose?.();
    }
  }, [disabled, onClose]);

  const finishDrag = () => {
    const shouldOpen = offsetRef.current <= -actionsWidth * threshold;
    if (shouldOpen !== openedRef.current) {
      syncOpened(shouldOpen);
      if (shouldOpen) {
        onOpen?.();
      } else {
        onClose?.();
      }
    }
    syncOffset(shouldOpen ? -actionsWidth : 0);
  };

  const pointerDrag = usePointerDrag({
    enabled: !disabled && actionsWidth > 0,
    axis: 'x',
    minDistance: 6,
    onStart: () => {
      baseRef.current = openedRef.current ? -actionsWidth : 0;
      dragClickGuard.reset();
    },
    onMove: (state) => {
      let next = baseRef.current + state.dx;
      if (next > 0) next = 0;
      if (next < -actionsWidth) next = -actionsWidth;
      if (Math.abs(state.dx) > 6) dragClickGuard.markDragged();
      syncOffset(next);
    },
    onEnd: finishDrag,
    onCancel: finishDrag
  });

  // 展开状态下点击空白处收起
  useEffect(() => {
    if (!opened) return;

    const handleDocPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        syncOpened(false);
        syncOffset(0);
        onClose?.();
      }
    };

    document.addEventListener('pointerdown', handleDocPointerDown);
    return () => document.removeEventListener('pointerdown', handleDocPointerDown);
  }, [opened, onClose]);

  // 拖动结束后拦截一次点击，避免误触内容；展开时点击内容先收起
  const handleContentClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (dragClickGuard.onClickCapture(event)) return;
    if (openedRef.current) {
      syncOpened(false);
      syncOffset(0);
      onClose?.();
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const handleActionClick = (action: MSwipeActionItem) => {
    if (action.disabled) return;
    action.onClick?.();
    if (closeOnAction) {
      syncOpened(false);
      syncOffset(0);
      onClose?.();
    }
  };

  return (
    <div
      ref={rootRef}
      className={classNames('zdy-mobile-swipe-action', {
        'zdy-mobile-swipe-action--disabled': disabled,
        'zdy-mobile-swipe-action--opened': opened
      }, className)}
      style={style}
    >
      <div ref={actionsRef} className="zdy-mobile-swipe-action-actions">
        {actions.map((action, index) => (
          <button
            key={action.key ?? index}
            type="button"
            className={classNames('zdy-mobile-swipe-action-item', {
              'zdy-mobile-swipe-action-item--danger': action.danger,
              'zdy-mobile-swipe-action-item--disabled': action.disabled
            })}
            disabled={action.disabled}
            onClick={() => handleActionClick(action)}
          >
            {action.text}
          </button>
        ))}
      </div>

      <div
        className={classNames('zdy-mobile-swipe-action-content', {
          'zdy-mobile-swipe-action-content--dragging': pointerDrag.dragging
        })}
        style={{ transform: `translateX(${offset}px)` }}
        onPointerDown={pointerDrag.onPointerDown}
        onClickCapture={handleContentClickCapture}
      >
        {children}
      </div>
    </div>
  );
};

export default MSwipeAction;
