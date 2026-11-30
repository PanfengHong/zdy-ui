import { useEffect, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';
import type { CSSProperties } from 'react';

import Icon from '../../shared/Icon/Icon';
import { useControllableState } from '../../../hooks/useControllableState';
import { useEscapeKey } from '../../../hooks/useEscapeKey';
import type { MPopoverProps } from './types';

import './MPopover.less';

const GAP = 8;

const MPopover = ({
  content,
  title,
  trigger = 'click',
  placement = 'bottom',
  open,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  arrow = true,
  showClose = false,
  width,
  inline = false,
  closeOnClickOutside = true,
  closeOnEsc = true,
  children,
  className = '',
  style
}: MPopoverProps) => {
  const [isOpen, setIsOpen] = useControllableState<boolean>({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange
  });
  const wrapperRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const close = () => setIsOpen(false);

  useEscapeKey(isOpen && closeOnEsc, close);

  useEffect(() => {
    if (!isOpen || !closeOnClickOutside) return;
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (wrapperRef.current?.contains(target) || overlayRef.current?.contains(target)) return;
      setIsOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [closeOnClickOutside, isOpen, setIsOpen]);

  useLayoutEffect(() => {
    if (!isOpen || inline) return;

    const updatePosition = () => {
      const triggerElement = wrapperRef.current;
      const popupElement = overlayRef.current;
      if (!triggerElement || !popupElement) return;

      const rect = triggerElement.getBoundingClientRect();
      const popupWidth = popupElement.offsetWidth;
      const popupHeight = popupElement.offsetHeight;
      let top = 0;
      let left = 0;

      if (placement === 'top') {
        top = rect.top - popupHeight - GAP;
        left = rect.left + (rect.width - popupWidth) / 2;
      } else if (placement === 'bottom') {
        top = rect.bottom + GAP;
        left = rect.left + (rect.width - popupWidth) / 2;
      } else if (placement === 'left') {
        top = rect.top + (rect.height - popupHeight) / 2;
        left = rect.left - popupWidth - GAP;
      } else {
        top = rect.top + (rect.height - popupHeight) / 2;
        left = rect.right + GAP;
      }

      const maxLeft = Math.max(GAP, window.innerWidth - popupWidth - GAP);
      const maxTop = Math.max(GAP, window.innerHeight - popupHeight - GAP);
      popupElement.style.top = `${Math.min(Math.max(top, GAP), maxTop)}px`;
      popupElement.style.left = `${Math.min(Math.max(left, GAP), maxLeft)}px`;
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [isOpen, inline, placement]);

  const handleTriggerClick = () => {
    if (disabled || trigger !== 'click') return;
    setIsOpen(!isOpen);
  };

  const popupStyle: CSSProperties = width === undefined
    ? {}
    : { width: typeof width === 'number' ? `${width}px` : width };

  const overlay = isOpen ? (
    <div
      ref={overlayRef}
      className={classNames('zdy-mobile-popover', `zdy-mobile-popover--${placement}`, {
        'zdy-mobile-popover--inline': inline
      })}
      style={popupStyle}
      role="dialog"
      aria-modal="false"
      onClick={event => event.stopPropagation()}
    >
      {arrow && <span className="zdy-mobile-popover-arrow" />}
      {(title || showClose) && (
        <div className="zdy-mobile-popover-header">
          {title && <span className="zdy-mobile-popover-title">{title}</span>}
          {showClose && (
            <button
              type="button"
              className="zdy-mobile-popover-close"
              onClick={close}
              aria-label="关闭"
            >
              <Icon type="close" size={16} />
            </button>
          )}
        </div>
      )}
      <div className="zdy-mobile-popover-content">{content}</div>
    </div>
  ) : null;

  return (
    <>
      <div
        ref={wrapperRef}
        className={classNames('zdy-mobile-popover-trigger', {
          'zdy-mobile-popover-trigger--open': isOpen,
          'zdy-mobile-popover-trigger--disabled': disabled
        }, className)}
        style={style}
        onClick={handleTriggerClick}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        {children}
        {inline && overlay}
      </div>
      {!inline && overlay && createPortal(overlay, document.body)}
    </>
  );
};

export default MPopover;
