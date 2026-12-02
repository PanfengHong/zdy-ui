import { useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import classNames from 'classnames';
import Icon from '../../shared/Icon/Icon';

import './MSearchBar.less';
import type { MSearchBarProps } from './types';

const MSearchBar = ({
  value,
  defaultValue = '',
  placeholder,
  shape = 'round',
  disabled = false,
  clearable = true,
  showCancel = false,
  cancelText = '取消',
  sticky = false,
  leftIcon = <Icon type="search" size={20} />,
  onChange,
  onSearch,
  onClear,
  onCancel,
  onFocus,
  onBlur,
  className = '',
  style,
}: MSearchBarProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const isControlled = value !== undefined;
  const [innerValue, setInnerValue] = useState(defaultValue);
  const currentValue = isControlled ? value : innerValue;

  const updateValue = (next: string) => {
    if (!isControlled) setInnerValue(next);
    onChange?.(next);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    updateValue(event.target.value);
  };

  const handleClear = () => {
    if (disabled) return;
    updateValue('');
    onClear?.();
    inputRef.current?.focus();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (disabled) return;
    onSearch?.(currentValue);
  };

  const showClear = clearable && !disabled && currentValue.length > 0;

  return (
    <div
      className={classNames(
        'zdy-mobile-search-bar',
        `zdy-mobile-search-bar--${shape}`,
        {
          'zdy-mobile-search-bar--sticky': sticky,
          'zdy-mobile-search-bar--disabled': disabled,
        },
        className
      )}
      style={style}
    >
      <form className="zdy-mobile-search-bar-inner" role="search" onSubmit={handleSubmit}>
        <span className="zdy-mobile-search-bar-icon">{leftIcon}</span>
        <input
          ref={inputRef}
          className="zdy-mobile-search-bar-input"
          type="text"
          enterKeyHint="search"
          autoComplete="off"
          placeholder={placeholder}
          disabled={disabled}
          value={currentValue}
          aria-label={placeholder || '搜索'}
          onChange={handleChange}
          onFocus={onFocus}
          onBlur={onBlur}
        />
        {showClear && (
          <button
            type="button"
            className="zdy-mobile-search-bar-clear"
            aria-label="清除搜索内容"
            onClick={handleClear}
          >
            <Icon type="close" size={16} />
          </button>
        )}
      </form>

      {showCancel && (
        <button
          type="button"
          className="zdy-mobile-search-bar-cancel"
          onClick={onCancel}
        >
          {cancelText}
        </button>
      )}
    </div>
  );
};

export default MSearchBar;
