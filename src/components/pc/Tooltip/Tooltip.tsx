import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import classNames from 'classnames';
import type { TooltipProps, TooltipPlacement } from './types';
import { useEscapeKey } from '../../../hooks';
import { computePopupPlacement } from '../../internal/Popup/position';

import './Tooltip.less';

const Tooltip: React.FC<TooltipProps> = ({
  content,
  trigger = 'hover',
  placement = 'top',
  defaultOpen = false,
  open: openProp,
  onOpenChange,
  disabled = false,
  arrow = true,
  mouseEnterDelay = 0.1,
  mouseLeaveDelay = 0.1,
  zIndex = 1000,
  className = '',
  style,
  children,
}) => {
  const isControlled = openProp !== undefined;
  const [internalOpen, setInternalOpen] = useState<boolean>(defaultOpen);
  const open = isControlled ? openProp : internalOpen;
  const tooltipId = useId();

  // 初始即使用绝对定位并落在 (0,0)，避免首次渲染时以静态位置参与文档布局、撑出滚动条
  const [popupStyle, setPopupStyle] = useState<React.CSSProperties>({
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex,
  });
  const [arrowStyle, setArrowStyle] = useState<React.CSSProperties>({});
  const [actualPlacement, setActualPlacement] = useState<TooltipPlacement>(placement);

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

  // 计算 & 更新位置
  const updatePosition = useCallback(() => {
    if (!open || !triggerRef.current || !popupRef.current) return;
    const triggerRect = triggerRef.current.getBoundingClientRect();
    const popup = popupRef.current;
    // 使用 offsetWidth / offsetHeight 而非 getBoundingClientRect：
    // 首次定位发生在出场动画中（带 scale），缩放后的尺寸会让气泡偏移。
    const { placement: finalPlacement, position, arrowX, arrowY } = computePopupPlacement(
      triggerRect,
      popup.offsetWidth,
      popup.offsetHeight,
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
    setArrowStyle({
      ...(arrowX !== null ? { '--zdy-tooltip-arrow-x': `${arrowX}px` } : null),
      ...(arrowY !== null ? { '--zdy-tooltip-arrow-y': `${arrowY}px` } : null),
    } as React.CSSProperties);
  }, [open, placement, zIndex]);

  // 气泡进入 DOM 后在绘制前同步定位，避免滚动条抖动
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

  useEscapeKey(open, () => setOpenState(false));

  // 清理定时器
  useEffect(() => {
    return () => {
      if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    };
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (disabled) return;
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    enterTimerRef.current = setTimeout(() => setOpenState(true), mouseEnterDelay * 1000);
  }, [disabled, mouseEnterDelay, setOpenState]);

  const handleMouseLeave = useCallback(() => {
    if (disabled) return;
    if (enterTimerRef.current) {
      clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    }
    leaveTimerRef.current = setTimeout(() => setOpenState(false), mouseLeaveDelay * 1000);
  }, [disabled, mouseLeaveDelay, setOpenState]);

  const handleFocus = useCallback(() => {
    if (disabled) return;
    if (trigger === 'hover' || trigger === 'focus') {
      setOpenState(true);
    }
  }, [disabled, trigger, setOpenState]);

  const handleBlur = useCallback(() => {
    if (disabled) return;
    if (trigger === 'hover' || trigger === 'focus') {
      setOpenState(false);
    }
  }, [disabled, trigger, setOpenState]);

  // 移入气泡时保持显示，避免鼠标从触发器移到气泡的间隙导致闪烁
  const handlePopupMouseEnter = useCallback(() => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  }, []);

  const handlePopupMouseLeave = useCallback(() => {
    if (disabled) return;
    leaveTimerRef.current = setTimeout(() => setOpenState(false), mouseLeaveDelay * 1000);
  }, [disabled, mouseLeaveDelay, setOpenState]);

  const renderPopup = () => {
    if (!open || typeof window === 'undefined') return null;

    return ReactDOM.createPortal(
      <div
        ref={popupRef}
        id={tooltipId}
        role="tooltip"
        className={classNames(
          'zdy-tooltip',
          `zdy-tooltip--${actualPlacement}`,
          { 'zdy-tooltip--no-arrow': !arrow },
          className
        )}
        style={{ ...popupStyle, ...style }}
        onMouseEnter={handlePopupMouseEnter}
        onMouseLeave={handlePopupMouseLeave}
      >
        {arrow && <div className="zdy-tooltip-arrow" style={arrowStyle} />}
        <div className="zdy-tooltip-content">{content}</div>
      </div>,
      document.body
    );
  };

  return (
    <>
      <div
        ref={triggerRef}
        className="zdy-tooltip-trigger"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        aria-describedby={open ? tooltipId : undefined}
      >
        {children}
      </div>
      {renderPopup()}
    </>
  );
};

export default Tooltip;
