import React, { useState, useEffect, useLayoutEffect, useMemo, useRef, useCallback } from 'react';
import ReactDOM from 'react-dom';
import classNames from 'classnames';
import { useClickOutside } from '../../../hooks/useClickOutside';
import type { BaseSelectProps, SelectGroup, SelectItem, SelectOption, SelectValue } from './types';
import Icon from '../Icon/Icon';

import './Select.less';

const isSelectGroup = (item: SelectItem): item is SelectGroup => 'options' in item;

const getOptionText = (label: React.ReactNode) => {
  if (typeof label === 'string' || typeof label === 'number') {
    return String(label);
  }
  return '';
};

function Select<T extends SelectValue = string>({
  value: valueProp,
  defaultValue,
  options = [],
  placeholder = '请选择',
  disabled = false,
  multiple = false,
  showSearch = false,
  searchPlaceholder = '搜索',
  filterOption,
  maxTagCount,
  onChange,
  className = '',
  style
}: BaseSelectProps<T>) {
  const [internalValue, setInternalValue] = useState<T | undefined>(defaultValue);
  const [isOpen, setIsOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);
  // 首次打开时先完成测量再渲染，避免下拉层短暂进入文档流造成页面抖动
  const [dropdownStyle, setDropdownStyle] = useState<React.CSSProperties | null>(null);
  const selectRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const isControlled = valueProp !== undefined;
  const currentValue = isControlled ? valueProp : internalValue;

  const allOptions = useMemo(
    () => options.flatMap((item) => (isSelectGroup(item) ? item.options : [item])),
    [options]
  );

  const selectedValues = useMemo(() => {
    if (multiple) {
      return Array.isArray(currentValue) ? (currentValue as string[]) : [];
    }
    return currentValue === undefined || currentValue === '' ? [] : [currentValue as string];
  }, [multiple, currentValue]);

  const keyword = searchValue.trim();

  const filteredItems = useMemo(() => {
    if (!keyword) return options;

    const matched = (option: SelectOption) => {
      if (filterOption) {
        return filterOption(keyword, option);
      }
      return getOptionText(option.label).toLowerCase().includes(keyword.toLowerCase());
    };

    return options.reduce<SelectItem[]>((result, item) => {
      if (isSelectGroup(item)) {
        const groupOptions = item.options.filter(matched);
        if (groupOptions.length > 0) {
          result.push({ ...item, options: groupOptions });
        }
        return result;
      }
      if (matched(item)) {
        result.push(item);
      }
      return result;
    }, []);
  }, [options, keyword, filterOption]);

  const visibleOptions = useMemo(
    () => filteredItems.flatMap((item) => (isSelectGroup(item) ? item.options : [item])),
    [filteredItems]
  );

  const dropdownHeight = useMemo(
    () => Math.min(allOptions.length * 36 + (showSearch ? 44 : 0) + 8, 260),
    [allOptions.length, showSearch]
  );

  const closeDropdown = useCallback(() => {
    setIsOpen(false);
    setSearchValue('');
    setActiveIndex(-1);
  }, []);

  const updateDropdownPosition = useCallback(() => {
    if (!selectRef.current) return;

    const triggerRect = selectRef.current.getBoundingClientRect();
    const dropdownWidth = triggerRect.width;

    let top = triggerRect.bottom + 4;
    let left = triggerRect.left;

    if (top + dropdownHeight > window.innerHeight) {
      top = triggerRect.top - dropdownHeight - 4;
    }

    if (left + dropdownWidth > window.innerWidth) {
      left = window.innerWidth - dropdownWidth;
    }

    setDropdownStyle({
      position: 'absolute' as const,
      top: top + window.scrollY,
      left: left + window.scrollX,
      width: dropdownWidth,
      maxHeight: dropdownHeight,
    });
  }, [dropdownHeight]);

  // 在浏览器绘制前完成定位，首次打开不会出现跳动
  useLayoutEffect(() => {
    if (isOpen) {
      updateDropdownPosition();
      window.addEventListener('resize', updateDropdownPosition);
    }

    return () => {
      window.removeEventListener('resize', updateDropdownPosition);
    };
  }, [isOpen, updateDropdownPosition]);

  useEffect(() => {
    if (isOpen && showSearch) {
      searchRef.current?.focus();
    }
  }, [isOpen, showSearch]);

  const handleSelect = useCallback(
    (optionValue: string) => {
      const nextValues = multiple
        ? selectedValues.includes(optionValue)
          ? selectedValues.filter((value) => value !== optionValue)
          : [...selectedValues, optionValue]
        : [optionValue];
      const nextValue = (multiple ? nextValues : nextValues[0]) as T;

      if (!isControlled) {
        setInternalValue(nextValue);
      }
      onChange?.(nextValue);

      if (!multiple) {
        closeDropdown();
      }
    },
    [multiple, selectedValues, isControlled, onChange, closeDropdown]
  );

  const handleRemove = (event: React.MouseEvent, optionValue: string) => {
    event.stopPropagation();
    handleSelect(optionValue);
  };

  const handleToggle = () => {
    if (disabled) return;
    if (isOpen) {
      closeDropdown();
    } else {
      setIsOpen(true);
    }
  };

  useClickOutside(selectRef, closeDropdown, {
    enabled: isOpen,
    ignoreSelector: '.zdy-select-dropdown'
  });

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeDropdown();
        return;
      }

      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (visibleOptions.length === 0) return;

        const step = event.key === 'ArrowDown' ? 1 : -1;
        let nextIndex = activeIndex;
        for (let i = 0; i < visibleOptions.length; i += 1) {
          nextIndex = (nextIndex + step + visibleOptions.length) % visibleOptions.length;
          if (!visibleOptions[nextIndex].disabled) break;
        }
        setActiveIndex(nextIndex);
        return;
      }

      if (event.key === 'Enter') {
        const activeOption = visibleOptions[activeIndex];
        if (activeOption && !activeOption.disabled) {
          event.preventDefault();
          handleSelect(activeOption.value);
        } else if (!multiple) {
          event.preventDefault();
          closeDropdown();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, visibleOptions, activeIndex, handleSelect, closeDropdown, multiple]);

  const singleOption = allOptions.find((option) => option.value === selectedValues[0]);
  const singleLabel = singleOption?.label ?? selectedValues[0];

  const visibleTags = maxTagCount !== undefined ? selectedValues.slice(0, maxTagCount) : selectedValues;
  const restTagCount = selectedValues.length - visibleTags.length;

  const renderOption = (option: SelectOption) => {
    const isSelected = selectedValues.includes(option.value);
    const isActive = visibleOptions[activeIndex]?.value === option.value;

    return (
      <div
        key={option.value}
        className={classNames(
          'zdy-select-option',
          { 'zdy-select-option--selected': isSelected && !multiple },
          { 'zdy-select-option--active': isActive },
          { 'zdy-select-option--disabled': option.disabled }
        )}
        onMouseEnter={() => {
          const index = visibleOptions.findIndex((item) => item.value === option.value);
          if (index >= 0) setActiveIndex(index);
        }}
        onClick={() => {
          if (!option.disabled) {
            handleSelect(option.value);
          }
        }}
      >
        <span className="zdy-select-option-label">{option.label}</span>
        {multiple && isSelected && (
          <span className="zdy-select-option-check">
            <Icon type="check" size={14} color="currentColor" />
          </span>
        )}
      </div>
    );
  };

  const dropdownContent = (
    <div
      className={classNames('zdy-select-dropdown', { 'zdy-select-dropdown--open': isOpen })}
      style={dropdownStyle ?? undefined}
    >
      {showSearch && (
        <div className="zdy-select-search">
          <input
            ref={searchRef}
            className="zdy-select-search-input"
            value={searchValue}
            placeholder={searchPlaceholder}
            onChange={(event) => {
              setSearchValue(event.target.value);
              setActiveIndex(-1);
            }}
          />
        </div>
      )}
      <div className="zdy-select-options">
        {visibleOptions.length === 0 && <div className="zdy-select-empty">无匹配选项</div>}
        {filteredItems.map((item, index) =>
          isSelectGroup(item) ? (
            <div className="zdy-select-group" key={`group-${index}`}>
              <div className="zdy-select-group-label">{item.label}</div>
              {item.options.map(renderOption)}
            </div>
          ) : (
            renderOption(item)
          )
        )}
      </div>
    </div>
  );

  return (
    <>
      <div
        ref={selectRef}
        className={classNames(
          'zdy-select',
          { 'zdy-select--open': isOpen },
          { 'zdy-select--disabled': disabled },
          { 'zdy-select--multiple': multiple },
          className
        )}
        style={style}
      >
        <div className="zdy-select-trigger" onClick={handleToggle}>
          {multiple ? (
            selectedValues.length > 0 ? (
              <span className="zdy-select-tags">
                {visibleTags.map((value) => {
                  const option = allOptions.find((item) => item.value === value);
                  return (
                    <span className="zdy-select-tag" key={value}>
                      <span className="zdy-select-tag-label">{option?.label ?? value}</span>
                      <span
                        className="zdy-select-tag-remove"
                        role="button"
                        aria-label="移除"
                        onClick={(event) => handleRemove(event, value)}
                      >
                        <Icon type="close" size={12} color="currentColor" />
                      </span>
                    </span>
                  );
                })}
                {restTagCount > 0 && (
                  <span className="zdy-select-tag zdy-select-tag--rest">+{restTagCount}</span>
                )}
              </span>
            ) : (
              <span className="zdy-select-value zdy-select-value--placeholder">{placeholder}</span>
            )
          ) : (
            <span className={classNames('zdy-select-value', { 'zdy-select-value--placeholder': !singleLabel })}>
              {singleLabel || placeholder}
            </span>
          )}
          <span className="zdy-select-arrow">
            <Icon type="chevron-down" size={14} color="currentColor" />
          </span>
        </div>
      </div>

      {isOpen && dropdownStyle && typeof window !== 'undefined' && ReactDOM.createPortal(dropdownContent, document.body)}
    </>
  );
}

export default Select;
