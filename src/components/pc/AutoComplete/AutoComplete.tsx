import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';
import type { ChangeEvent, KeyboardEvent } from 'react';
import Input from '../Input/Input';
import type {
  AutoCompleteOption,
  AutoCompleteOptionItem,
  AutoCompleteProps
} from './types';

import './AutoComplete.less';

const normalizeOptions = (options: AutoCompleteOptionItem[] = []): AutoCompleteOption[] => (
  options.map(option => (
    typeof option === 'string'
      ? { value: option, label: option }
      : { ...option, label: option.label ?? option.value }
  ))
);

const defaultFilter = (input: string, option: AutoCompleteOption) => {
  const keyword = input.trim().toLowerCase();
  if (!keyword) return true;
  return String(option.label ?? option.value).toLowerCase().includes(keyword)
    || option.value.toLowerCase().includes(keyword);
};

const AutoComplete = ({
  value,
  defaultValue,
  options = [],
  placeholder,
  disabled = false,
  size = 'medium',
  prefix,
  suffix,
  filterOption = true,
  notFoundContent = '暂无匹配项',
  onSearch,
  onChange,
  onSelect,
  onFocus,
  onBlur,
  className = '',
  style
}: AutoCompleteProps) => {
  const isControlled = value !== undefined;
  const [innerValue, setInnerValue] = useState(defaultValue ?? '');
  const inputValue = isControlled ? value : innerValue;

  const [open, setOpen] = useState(false);
  // 仅用户输入时才做本地过滤，聚焦时展示全部候选
  const [filtering, setFiltering] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const rootRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const normalizedOptions = useMemo(() => normalizeOptions(options), [options]);

  const filteredOptions = useMemo(() => {
    if (filterOption === false || !filtering || !inputValue) return normalizedOptions;
    const matcher = typeof filterOption === 'function' ? filterOption : defaultFilter;
    return normalizedOptions.filter(option => matcher(inputValue, option));
  }, [normalizedOptions, filtering, inputValue, filterOption]);

  // 弹层位置跟随输入框，直接写 DOM 样式避免额外渲染
  useLayoutEffect(() => {
    if (!open) return;
    const update = () => {
      const root = rootRef.current;
      const dropdown = dropdownRef.current;
      if (!root || !dropdown) return;
      const rect = root.getBoundingClientRect();
      dropdown.style.top = `${rect.bottom + 4}px`;
      dropdown.style.left = `${rect.left}px`;
      dropdown.style.width = `${rect.width}px`;
      dropdown.style.visibility = 'visible';
    };
    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [open]);

  // 键盘切换高亮项时保证其可见
  useEffect(() => {
    if (activeIndex < 0) return;
    optionRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const handleFocus = () => {
    onFocus?.();
    if (disabled) return;
    setFiltering(false);
    setActiveIndex(-1);
    if (normalizedOptions.length > 0) setOpen(true);
  };

  const handleBlur = () => {
    onBlur?.();
    setOpen(false);
    setActiveIndex(-1);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value;
    if (!isControlled) setInnerValue(nextValue);
    setFiltering(true);
    setActiveIndex(-1);
    setOpen(true);
    onChange?.(nextValue);
    onSearch?.(nextValue);
  };

  const selectOption = (option: AutoCompleteOption) => {
    if (option.disabled) return;
    if (!isControlled) setInnerValue(option.value);
    setOpen(false);
    setFiltering(false);
    setActiveIndex(-1);
    onChange?.(option.value);
    onSelect?.(option.value, option);
  };

  const moveActive = (step: number) => {
    const total = filteredOptions.length;
    if (total === 0) return;
    let next = activeIndex;
    for (let i = 0; i < total; i += 1) {
      next = (next + step + total) % total;
      if (!filteredOptions[next].disabled) {
        setActiveIndex(next);
        return;
      }
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!open) {
      if (event.key === 'ArrowDown' && filteredOptions.length > 0) {
        event.preventDefault();
        setFiltering(false);
        setActiveIndex(filteredOptions.findIndex(option => !option.disabled));
        setOpen(true);
      }
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        moveActive(1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        moveActive(-1);
        break;
      case 'Enter': {
        const activeOption = filteredOptions[activeIndex];
        if (activeOption && !activeOption.disabled) {
          event.preventDefault();
          selectOption(activeOption);
        }
        break;
      }
      case 'Escape':
        event.preventDefault();
        setOpen(false);
        setActiveIndex(-1);
        break;
      default:
        break;
    }
  };

  const dropdown = open && typeof document !== 'undefined' && createPortal(
    <div
      ref={dropdownRef}
      className="zdy-autocomplete-dropdown"
      style={{ position: 'fixed', top: 0, left: 0, visibility: 'hidden' }}
      onMouseDown={event => event.preventDefault()}
    >
      {filteredOptions.length === 0 ? (
        <div className="zdy-autocomplete-empty">{notFoundContent}</div>
      ) : (
        filteredOptions.map((option, index) => (
          <button
            key={`${option.value}-${index}`}
            ref={node => {
              optionRefs.current[index] = node;
            }}
            type="button"
            className={classNames('zdy-autocomplete-option', {
              'zdy-autocomplete-option--active': index === activeIndex,
              'zdy-autocomplete-option--disabled': option.disabled
            })}
            disabled={option.disabled}
            onMouseEnter={() => setActiveIndex(index)}
            onClick={() => selectOption(option)}
          >
            <span className="zdy-autocomplete-option-label">{option.label}</span>
          </button>
        ))
      )}
    </div>,
    document.body
  );

  return (
    <div ref={rootRef} className={classNames('zdy-autocomplete', className)} style={style}>
      <Input
        size={size}
        placeholder={placeholder}
        disabled={disabled}
        value={inputValue}
        prefix={prefix}
        suffix={suffix}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
      />
      {dropdown}
    </div>
  );
};

export default AutoComplete;
