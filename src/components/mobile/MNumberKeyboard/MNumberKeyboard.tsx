import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';

import Icon from '../../shared/Icon/Icon';
import { useBodyScrollLock } from '../../../hooks/useBodyScrollLock';
import { useEscapeKey } from '../../../hooks/useEscapeKey';
import type { MNumberKeyboardProps } from './types';

import './MNumberKeyboard.less';

// 与 CSS 中的退出动画时长保持一致
const ANIMATION_DURATION = 220;

const BackspaceIcon = () => (
  <svg
    className="zdy-mobile-number-keyboard-backspace"
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 5H9.5L3 12l6.5 7H21a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1Z" />
    <path d="m12 9.5 5 5M17 9.5l-5 5" />
  </svg>
);

const MNumberKeyboard = ({
  visible,
  defaultVisible = false,
  title,
  value,
  defaultValue = '',
  maxLength,
  decimal = true,
  confirmText = '确认',
  mask = true,
  closeOnMaskClick = true,
  inline = false,
  onClose,
  onChange,
  onConfirm,
  className = '',
  style
}: MNumberKeyboardProps) => {
  const isControlled = visible !== undefined;
  const [innerVisible, setInnerVisible] = useState(defaultVisible);
  const open = isControlled ? Boolean(visible) : innerVisible;
  const [mounted, setMounted] = useState(open);
  const [closing, setClosing] = useState(false);

  const [innerValue, setInnerValue] = useState(defaultValue);
  const currentValue = value !== undefined ? value : innerValue;

  // 控制挂载与退出动画
  useEffect(() => {
    if (open) {
      setMounted(true);
      setClosing(false);
      return;
    }
    if (!mounted) return;
    setClosing(true);
    const timer = window.setTimeout(() => {
      setMounted(false);
      setClosing(false);
    }, ANIMATION_DURATION);
    return () => window.clearTimeout(timer);
  }, [open, mounted]);

  const close = () => {
    if (!isControlled) {
      setInnerVisible(false);
    }
    onClose?.();
  };

  useEscapeKey(open, close);
  useBodyScrollLock(open, inline);

  const updateValue = (next: string) => {
    if (value === undefined) {
      setInnerValue(next);
    }
    onChange?.(next);
  };

  const handleKey = (key: string) => {
    if (key === 'delete') {
      updateValue(currentValue.slice(0, -1));
      return;
    }
    if (key === '.') {
      if (!decimal || currentValue.includes('.')) return;
      const next = currentValue ? `${currentValue}.` : '0.';
      if (maxLength !== undefined && next.length > maxLength) return;
      updateValue(next);
      return;
    }
    if (maxLength !== undefined && currentValue.length >= maxLength) return;
    updateValue(`${currentValue}${key}`);
  };

  const handleConfirm = () => {
    onConfirm?.(currentValue);
  };

  if (!mounted) return null;

  const digitKeys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
  const hasConfirm = confirmText !== null;

  const keyboard = (
    <div
      className={classNames('zdy-mobile-number-keyboard-root', {
        'zdy-mobile-number-keyboard-root--inline': inline,
        'zdy-mobile-number-keyboard-root--closing': closing
      })}
    >
      {mask && (
        <div
          className="zdy-mobile-number-keyboard-mask"
          onClick={closeOnMaskClick ? close : undefined}
        />
      )}
      <div
        className={classNames('zdy-mobile-number-keyboard', className)}
        style={style}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === 'string' ? title : '数字键盘'}
      >
        <div className="zdy-mobile-number-keyboard-header">
          <span className="zdy-mobile-number-keyboard-title">{title}</span>
          <button
            type="button"
            className="zdy-mobile-number-keyboard-close"
            onClick={close}
            aria-label="关闭"
          >
            <Icon type="close" size={18} />
          </button>
        </div>

        <div
          className={classNames('zdy-mobile-number-keyboard-grid', {
            'zdy-mobile-number-keyboard-grid--with-confirm': hasConfirm
          })}
        >
          {digitKeys.map(key => (
            <button
              key={key}
              type="button"
              className="zdy-mobile-number-keyboard-key"
              onClick={() => handleKey(key)}
            >
              {key}
            </button>
          ))}

          {decimal ? (
            <button
              type="button"
              className="zdy-mobile-number-keyboard-key"
              onClick={() => handleKey('.')}
            >
              .
            </button>
          ) : (
            <span className="zdy-mobile-number-keyboard-key zdy-mobile-number-keyboard-key--placeholder" />
          )}

          <button
            type="button"
            className="zdy-mobile-number-keyboard-key"
            onClick={() => handleKey('0')}
          >
            0
          </button>

          <button
            type="button"
            className="zdy-mobile-number-keyboard-key zdy-mobile-number-keyboard-key--function"
            onClick={() => handleKey('delete')}
            aria-label="删除"
          >
            <BackspaceIcon />
          </button>

          {hasConfirm && (
            <button
              type="button"
              className="zdy-mobile-number-keyboard-confirm"
              onClick={handleConfirm}
            >
              {confirmText}
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return inline ? keyboard : createPortal(keyboard, document.body);
};

export default MNumberKeyboard;
