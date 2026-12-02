import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';

import './MActionSheetGrid.less';
import type { MActionSheetGridAction, MActionSheetGridProps } from './types';

const ANIMATION_DURATION = 220;

const MActionSheetGrid = ({
  visible,
  defaultVisible = false,
  title,
  description,
  actions = [],
  columns = 4,
  cancelText = '取消',
  closeOnMaskClick = true,
  inline = false,
  onClose,
  onSelect,
  className = '',
  style,
}: MActionSheetGridProps) => {
  const isControlled = visible !== undefined;
  const [innerVisible, setInnerVisible] = useState(defaultVisible);
  const open = isControlled ? Boolean(visible) : innerVisible;
  const [mounted, setMounted] = useState(open);
  const [prevOpen, setPrevOpen] = useState(open);
  const [container, setContainer] = useState<HTMLElement | null>(null);
  const anchorRef = useRef<HTMLSpanElement>(null);

  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) setMounted(true);
  }

  const closing = mounted && !open;

  useEffect(() => {
    if (!inline || !mounted) return;
    const anchor = anchorRef.current;
    let node: HTMLElement | null = anchor?.parentElement ?? null;
    while (node && window.getComputedStyle(node).position === 'static') {
      node = node.parentElement;
    }
    setContainer(node ?? document.body);
  }, [inline, mounted]);

  const close = useCallback(() => {
    if (!isControlled) setInnerVisible(false);
    onClose?.();
  }, [isControlled, onClose]);

  useEffect(() => {
    if (!closing) return;
    const timer = window.setTimeout(() => setMounted(false), ANIMATION_DURATION);
    return () => window.clearTimeout(timer);
  }, [closing]);

  useEffect(() => {
    if (!mounted) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mounted, close]);

  useEffect(() => {
    if (!mounted || inline) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mounted, inline]);

  const showSheet = mounted && (!inline || container !== null);

  const handleSelect = (action: MActionSheetGridAction, index: number) => {
    if (action.disabled) return;
    action.onClick?.();
    onSelect?.(action, index);
    close();
  };

  const sheet = (
    <div
      className={classNames('zdy-mobile-action-sheet-grid-root', {
        'zdy-mobile-action-sheet-grid-root--inline': inline,
        'zdy-mobile-action-sheet-grid-root--closing': closing,
      })}
    >
      <div
        className="zdy-mobile-action-sheet-grid-mask"
        onClick={closeOnMaskClick ? close : undefined}
      />
      <div
        className={classNames('zdy-mobile-action-sheet-grid', className)}
        style={style}
        role="dialog"
        aria-modal="true"
        aria-label="操作面板"
      >
        {(title || description) && (
          <div className="zdy-mobile-action-sheet-grid-header">
            {title && <div className="zdy-mobile-action-sheet-grid-title">{title}</div>}
            {description && (
              <div className="zdy-mobile-action-sheet-grid-description">{description}</div>
            )}
          </div>
        )}

        <div
          className="zdy-mobile-action-sheet-grid-actions"
          style={{ gridTemplateColumns: `repeat(${Math.max(1, columns)}, minmax(0, 1fr))` }}
        >
          {actions.map((action, index) => (
            <button
              key={action.key ?? index}
              type="button"
              className={classNames('zdy-mobile-action-sheet-grid-item', {
                'zdy-mobile-action-sheet-grid-item--disabled': action.disabled,
              })}
              aria-disabled={action.disabled || undefined}
              disabled={action.disabled}
              onClick={() => handleSelect(action, index)}
            >
              <span
                className="zdy-mobile-action-sheet-grid-item-icon"
                style={action.color && !action.disabled ? { color: action.color } : undefined}
              >
                {action.icon}
                {action.dot && <span className="zdy-mobile-action-sheet-grid-item-dot" />}
              </span>
              <span className="zdy-mobile-action-sheet-grid-item-label">{action.label}</span>
              {action.badge !== undefined && action.badge !== null && (
                <span className="zdy-mobile-action-sheet-grid-item-badge">{action.badge}</span>
              )}
            </button>
          ))}
        </div>

        {cancelText !== null && (
          <div className="zdy-mobile-action-sheet-grid-cancel-wrap">
            <button
              type="button"
              className="zdy-mobile-action-sheet-grid-cancel"
              onClick={close}
            >
              {cancelText}
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {inline && <span ref={anchorRef} style={{ display: 'none' }} aria-hidden="true" />}
      {showSheet && createPortal(sheet, inline && container ? container : document.body)}
    </>
  );
};

export default MActionSheetGrid;
