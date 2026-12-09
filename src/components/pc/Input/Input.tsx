import { forwardRef, useLayoutEffect, useRef } from 'react';
import classNames from 'classnames';
import type { BaseInputProps } from './types';

import './Input.less';
const Input = forwardRef<HTMLInputElement, BaseInputProps>(({
  type = 'text',
  size = 'medium',
  placeholder,
  disabled = false,
  value,
  onChange,
  onFocus,
  onBlur,
  onKeyDown,
  prefix,
  suffix,
  prepend,
  append,
  clearable = false,
  className = '',
  style
}, ref) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const prefixRef = useRef<HTMLSpanElement>(null);
  const suffixRef = useRef<HTMLSpanElement>(null);

  const hasPrefix = Boolean(prefix);
  const hasSuffix = Boolean(suffix);

  // 前缀/后缀宽度不固定（图标、文本或两者组合），按实际宽度写入 CSS 变量，
  // 让输入框内边距随内容自适应，保证文字与前后缀之间的间距一致
  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const update = () => {
      wrapper.style.setProperty('--zdy-input-prefix-width', `${prefixRef.current?.offsetWidth ?? 0}px`);
      wrapper.style.setProperty('--zdy-input-suffix-width', `${suffixRef.current?.offsetWidth ?? 0}px`);
    };
    update();
    const observer = new ResizeObserver(update);
    if (prefixRef.current) observer.observe(prefixRef.current);
    if (suffixRef.current) observer.observe(suffixRef.current);
    return () => observer.disconnect();
  }, [hasPrefix, hasSuffix]);

  return (
    <div
      ref={wrapperRef}
      className={classNames(
        'zdy-input-wrapper',
        `zdy-input-wrapper--${size}`,
        {'zdy-input-wrapper--disabled': disabled},
        {'zdy-input-wrapper--prefix': prefix},
        {'zdy-input-wrapper--suffix': suffix},
        className
      )}
      style={style}
    >
      {prepend && <span className="zdy-input__prepend">{prepend}</span>}
      {prefix && <span ref={prefixRef} className="zdy-input__prefix">{prefix}</span>}
      <input
        ref={ref}
        type={type}
        className="zdy-input"
        placeholder={placeholder}
        disabled={disabled}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
      />
      {clearable && <span className="zdy-input__clearable">x</span>}
      {suffix && <span ref={suffixRef} className="zdy-input__suffix">{suffix}</span>}
      {append && <span className="zdy-input__append">{append}</span>}
    </div>
  );
});
Input.displayName = 'Input';
export default Input;
