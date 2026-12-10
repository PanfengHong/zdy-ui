import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import classNames from 'classnames';
import type { VerificationCodeProps } from './types';

import './VerificationCode.less';

const VerificationCode = forwardRef<HTMLInputElement, VerificationCodeProps>(({
  length = 6,
  value,
  defaultValue = '',
  onChange,
  onComplete,
  onFocus,
  onBlur,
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

  // 统一清洗输入：数字模式过滤非数字，并截断到 length 位
  const commit = (raw: string) => {
    const sanitized = inputMode === 'numeric' ? raw.replace(/\D/g, '') : raw;
    const next = sanitized.slice(0, length);
    if (next === currentValue) return;
    if (!isControlled) setInnerValue(next);
    onChange?.(next);
    if (next.length === length) onComplete?.(next);
  };

  // 当前待输入的格子：已填满时不额外高亮，避免误以为还能继续输入
  const activeIndex = currentValue.length < length ? currentValue.length : -1;

  return (
    <div
      className={classNames(
        'zdy-verification-code',
        `zdy-verification-code--${size}`,
        { 'zdy-verification-code--disabled': disabled },
        className
      )}
      style={style}
      onClick={() => inputRef.current?.focus()}
    >
      <input
        ref={inputRef}
        className="zdy-verification-code__input"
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
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
      />
      {Array.from({ length }).map((_, index) => {
        const char = currentValue[index];
        return (
          <span
            key={index}
            aria-hidden="true"
            className={classNames('zdy-verification-code__cell', {
              'zdy-verification-code__cell--active': focused && index === activeIndex,
              'zdy-verification-code__cell--filled': Boolean(char),
            })}
          >
            {char ? (mask ? '•' : char) : ''}
          </span>
        );
      })}
    </div>
  );
});

VerificationCode.displayName = 'VerificationCode';
export default VerificationCode;
