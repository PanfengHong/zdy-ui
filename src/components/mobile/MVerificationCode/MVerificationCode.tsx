import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import classNames from 'classnames';
import type { BaseComponentProps, SizeType } from '../../../types';

import './MVerificationCode.less';

export interface MVerificationCodeProps extends BaseComponentProps {
  /** 验证码位数 */
  length?: number;
  /** 当前值（受控） */
  value?: string;
  /** 默认值（非受控） */
  defaultValue?: string;
  /** 值变化回调 */
  onChange?: (value: string) => void;
  /** 输入长度达到 length 时触发 */
  onComplete?: (value: string) => void;
  /** 是否禁用 */
  disabled?: boolean;
  /** 挂载后是否自动聚焦 */
  autoFocus?: boolean;
  /** 格子尺寸 */
  size?: SizeType;
  /** 是否以圆点遮罩已输入内容 */
  mask?: boolean;
  /** 允许输入的内容：数字或任意字符 */
  inputMode?: 'numeric' | 'text';
  /** 原生输入框 name，便于表单提交 */
  name?: string;
  /** 无障碍描述 */
  ariaLabel?: string;
}

const MVerificationCode = forwardRef<HTMLInputElement, MVerificationCodeProps>(({
  length = 6,
  value,
  defaultValue = '',
  onChange,
  onComplete,
  disabled = false,
  autoFocus = false,
  size = 'medium',
  mask = false,
  inputMode = 'numeric',
  name,
  ariaLabel = '验证码',
  className = '',
  style,
}, ref) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [innerValue, setInnerValue] = useState(defaultValue);
  const [focused, setFocused] = useState(false);

  useImperativeHandle(ref, () => inputRef.current as HTMLInputElement, []);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : innerValue;

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  const commit = (raw: string) => {
    const sanitized = inputMode === 'numeric' ? raw.replace(/\D/g, '') : raw;
    const next = sanitized.slice(0, length);
    if (next === currentValue) return;
    if (!isControlled) setInnerValue(next);
    onChange?.(next);
    if (next.length === length) onComplete?.(next);
  };

  const activeIndex = currentValue.length < length ? currentValue.length : -1;

  return (
    <div
      className={classNames(
        'zdy-mobile-verification-code',
        `zdy-mobile-verification-code--${size}`,
        { 'zdy-mobile-verification-code--disabled': disabled },
        className
      )}
      style={style}
      onClick={() => inputRef.current?.focus()}
    >
      <input
        ref={inputRef}
        className="zdy-mobile-verification-code__input"
        type="text"
        inputMode={inputMode === 'numeric' ? 'numeric' : 'text'}
        autoComplete="one-time-code"
        pattern={inputMode === 'numeric' ? '[0-9]*' : undefined}
        maxLength={length}
        name={name}
        aria-label={ariaLabel}
        disabled={disabled}
        value={currentValue}
        onChange={(event) => commit(event.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      {Array.from({ length }).map((_, index) => {
        const char = currentValue[index];
        return (
          <span
            key={index}
            aria-hidden="true"
            className={classNames('zdy-mobile-verification-code__cell', {
              'zdy-mobile-verification-code__cell--active': focused && index === activeIndex,
              'zdy-mobile-verification-code__cell--filled': Boolean(char),
            })}
          >
            {char ? (mask ? '•' : char) : ''}
          </span>
        );
      })}
    </div>
  );
});

MVerificationCode.displayName = 'MVerificationCode';
export default MVerificationCode;
