import React, { useState, useRef, useEffect, useCallback, useLayoutEffect } from 'react';
import ReactDOM from 'react-dom';
import classNames from 'classnames';
import type { PopoverProps, PopoverPlacement } from './types';
import Icon from '../Icon/Icon';
import { computePopupPlacement } from '../../internal/Popup/position';

import './Popover.less';

const Popover: React.FC<PopoverProps> = ({
  content,
  title,
  trigger = 'hover',
  placement = 'top',
  defaultOpen = false,
  open: openProp,
  onOpenChange,
  disabled = false,
  arrow = true,
  showClose = false,
  width,
  mouseEnterDelay = 0.1,
  mouseLeaveDelay = 0.1,
  destroyOnHide = false,
  zIndex = 1050,
  getPopupContainer,
  onVisibleChange,
  className = '',
  style,
  children,
}) => {
  const isControlled = openProp !== undefined;
  const [internalOpen, setInternalOpen] = useState<boolean>(defaultOpen);
  const open = isControlled ? openProp! : internalOpen;

  // 初始即使用绝对定位并落在 (0,0)，避免首次渲染时以静态位置参与文档布局、撑出滚动条
  const [popupStyle, setPopupStyle] = useState<React.CSSProperties>({
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex,
  });
  const [arrowStyle, setArrowStyle] = useState<React.CSSProperties>({});
  const [actualPlacement, setActualPlacement] = useState<PopoverPlacement>(placement);
  const [mounted, setMounted] = useState<boolean>(open);
  const [visible, setVisible] = useState<boolean>(open);

  const triggerRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const enterTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const leaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const containerRef = useRef<HTMLElement | null>(null);

  // 获取挂载容器
  const getContainer = useCallback((): HTMLElement => {
    if (containerRef.current) return containerRef.current;
    if (getPopupContainer && triggerRef.current) {
      containerRef.current = getPopupContainer(triggerRef.current);
    } else {
      containerRef.current = document.body;
    }
    return containerRef.current;
  }, [getPopupContainer]);

  const setOpenState = useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalOpen(next);
      onOpenChange?.(next);
      onVisibleChange?.(next);
    },
    [isControlled, onOpenChange, onVisibleChange]
  );

  // 计算 & 更新位置
  const updatePosition = useCallback(() => {
    if (!open || !triggerRef.current || !popupRef.current) return;
    const triggerRect = triggerRef.current.getBoundingClientRect();
    const popup = popupRef.current;
    // 用 offsetWidth / offsetHeight 量气泡尺寸，而不是 getBoundingClientRect()：
    // 首次定位发生在出场动画里（此时还带着 transform: scale(0.9)），
    // getBoundingClientRect() 拿到的是缩放后的尺寸，会让气泡整体偏移、箭头也跟着错位。
    const { placement: finalPlacement, position, arrowX, arrowY } = computePopupPlacement(
      triggerRect,
      popup.offsetWidth,
      popup.offsetHeight,
      placement,
      getContainer()
    );
    setActualPlacement(finalPlacement);
    setPopupStyle({
      position: 'absolute',
      top: position.top,
      left: position.left,
      zIndex,
    });
    setArrowStyle({
      ...(arrowX !== null ? { '--zdy-popover-arrow-x': `${arrowX}px` } : null),
      ...(arrowY !== null ? { '--zdy-popover-arrow-y': `${arrowY}px` } : null),
    } as React.CSSProperties);
  }, [open, placement, getContainer, zIndex]);

  // 挂载/卸载与动画
  useLayoutEffect(() => {
    if (open) {
      setMounted(true);
      // 下一帧再触发进场动画
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }
    setVisible(false);
    if (destroyOnHide) {
      const t = setTimeout(() => setMounted(false), 200);
      return () => clearTimeout(t);
    }
  }, [open, destroyOnHide]);

  // 气泡进入 DOM 后在绘制前同步定位，避免页面因滚动条闪现而抖动
  useLayoutEffect(() => {
    if (open && mounted) {
      updatePosition();
    }
  }, [open, mounted, updatePosition]);

  // 监听窗口变化
  useEffect(() => {
    if (!open) return;
    const handleResize = () => updatePosition();
    const handleScroll = () => updatePosition();
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, true);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll, true);
    };
  }, [open, updatePosition]);

  // 点击外部关闭
  useEffect(() => {
    if (!open || trigger !== 'click') return;
    const handleClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current && !triggerRef.current.contains(target) &&
        popupRef.current && !popupRef.current.contains(target)
      ) {
        setOpenState(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open, trigger, setOpenState]);

  // 清理定时器
  useEffect(() => {
    return () => {
      if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    };
  }, []);

  // 触发器事件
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

  const handleFocus = useCallback(() => {
    if (disabled || trigger !== 'focus') return;
    setOpenState(true);
  }, [disabled, trigger, setOpenState]);

  const handleBlur = useCallback(() => {
    if (disabled || trigger !== 'focus') return;
    setOpenState(false);
  }, [disabled, trigger, setOpenState]);

  // 阻止 popup 上的 hover 事件导致气泡关闭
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

  const handleClose = useCallback(() => {
    setOpenState(false);
  }, [setOpenState]);

  // 渲染气泡内容
  const renderPopup = () => {
    if (!mounted) return null;
    const popupCls = classNames(
      'zdy-popover',
      `zdy-popover--${actualPlacement}`,
      {
        'zdy-popover--visible': visible,
        'zdy-popover--hidden': !visible,
        'zdy-popover--no-arrow': !arrow,
      },
      className
    );

    const popup = (
      <div
        ref={popupRef}
        className={popupCls}
        style={{ ...popupStyle, ...style, ...(width ? { width } : null) }}
        onMouseEnter={handlePopupMouseEnter}
        onMouseLeave={handlePopupMouseLeave}
      >
        {arrow && <div className="zdy-popover-arrow" style={arrowStyle} />}
        <div className="zdy-popover-inner">
          {title && <div className="zdy-popover-title">{title}</div>}
          {content != null && <div className="zdy-popover-content">{content}</div>}
          {showClose && (
            <span className="zdy-popover-close" onClick={handleClose}>
              <Icon type="close" size={12} color="#999" />
            </span>
          )}
        </div>
      </div>
    );

    const container = getContainer();
    if (container === document.body) {
      return typeof window !== 'undefined' ? ReactDOM.createPortal(popup, document.body) : null;
    }
    return popup;
  };

  return (
    <>
      <div
        ref={triggerRef}
        className="zdy-popover-trigger"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        onFocus={handleFocus}
        onBlur={handleBlur}
      >
        {children}
      </div>
      {renderPopup()}
    </>
  );
};

export default Popover;
