import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import classNames from 'classnames';
import type { DropdownProps, DropdownPlacement } from './types';
import { useClickOutside, useEscapeKey } from '../../../hooks';
import { computePopupPlacement } from '../../internal/Popup/position';

import './Dropdown.less';

const Dropdown: React.FC<DropdownProps> = ({
  overlay,
  trigger = 'hover',
  placement = 'bottomLeft',
  defaultOpen = false,
  open: openProp,
  onOpenChange,
  disabled = false,
  mouseEnterDelay = 0.1,
  mouseLeaveDelay = 0.1,
  zIndex = 1050,
  className = '',
  style,
  children,
}) => {
  const isControlled = openProp !== undefined;
  const [internalOpen, setInternalOpen] = useState<boolean>(defaultOpen);
  const open = isControlled ? openProp : internalOpen;

  // 初始即使用绝对定位并落在 (0,0)，避免首次渲染时以静态位置参与文档布局、撑出滚动条
  const [popupStyle, setPopupStyle] = useState<React.CSSProperties>({
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex,
  });
  const [actualPlacement, setActualPlacement] = useState<DropdownPlacement>(placement);

  const triggerRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const enterTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const leaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setOpenState = useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );

  const close = useCallback(() => setOpenState(false), [setOpenState]);

  // 计算 & 更新位置
  const updatePosition = useCallback(() => {
    if (!open || !triggerRef.current || !popupRef.current) return;
    const triggerRect = triggerRef.current.getBoundingClientRect();
    const { placement: finalPlacement, position } = computePopupPlacement(
      triggerRect,
      popupRef.current.offsetWidth,
      popupRef.current.offsetHeight,
      placement,
      document.body
    );
    setActualPlacement(finalPlacement);
    setPopupStyle({
      position: 'absolute',
      top: position.top,
      left: position.left,
      zIndex,
    });
  }, [open, placement, zIndex]);

  // 面板进入 DOM 后在绘制前同步定位，避免滚动条抖动
  useLayoutEffect(() => {
    if (open) {
      updatePosition();
    }
  }, [open, updatePosition]);

  // 监听窗口变化
  useEffect(() => {
    if (!open) return undefined;
    const handleResize = () => updatePosition();
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleResize, true);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleResize, true);
    };
  }, [open, updatePosition]);

  // click 触发时点击外部关闭
  useClickOutside([triggerRef, popupRef], close, {
    enabled: open && trigger === 'click',
  });

  useEscapeKey(open, close);

  // 清理定时器
  useEffect(() => {
    return () => {
      if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    };
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (disabled || trigger !== 'hover') return;
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    enterTimerRef.current = setTimeout(() => setOpenState(true), mouseEnterDelay * 1000);
  }, [disabled, trigger, mouseEnterDelay, setOpenState]);

  const handleMouseLeave = useCallback(() => {
    if (disabled || trigger !== 'hover') return;
    if (enterTimerRef.current) {
      clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    }
    leaveTimerRef.current = setTimeout(() => setOpenState(false), mouseLeaveDelay * 1000);
  }, [disabled, trigger, mouseLeaveDelay, setOpenState]);

  const handleClick = useCallback(() => {
    if (disabled || trigger !== 'click') return;
    setOpenState(!open);
  }, [disabled, trigger, open, setOpenState]);

  // 移入面板时保持显示，避免鼠标从触发器移到面板的间隙导致闪烁
  const handlePopupMouseEnter = useCallback(() => {
    if (trigger !== 'hover') return;
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  }, [trigger]);

  const handlePopupMouseLeave = useCallback(() => {
    if (disabled || trigger !== 'hover') return;
    leaveTimerRef.current = setTimeout(() => setOpenState(false), mouseLeaveDelay * 1000);
  }, [disabled, trigger, mouseLeaveDelay, setOpenState]);

  return (
    <>
      <div
        ref={triggerRef}
        className="zdy-dropdown-trigger"
        aria-expanded={open}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      >
        {children}
      </div>
      {open &&
        typeof window !== 'undefined' &&
        ReactDOM.createPortal(
          <div
            ref={popupRef}
            className={classNames(
              'zdy-dropdown',
              `zdy-dropdown--${actualPlacement}`,
              className
            )}
            style={{ ...popupStyle, ...style }}
            onMouseEnter={handlePopupMouseEnter}
            onMouseLeave={handlePopupMouseLeave}
          >
            {overlay}
          </div>,
          document.body
        )}
    </>
  );
};

export default Dropdown;
