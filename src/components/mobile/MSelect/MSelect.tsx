import { Fragment, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';
import Icon from '../../shared/Icon/Icon';
import type { CSSProperties, ReactNode } from 'react';

import './MSelect.less';

// 选择项配置
export type MSelectValue = string | number;
export type MSelectValueType = MSelectValue | MSelectValue[];

export interface MSelectOption {
  label: ReactNode;
  value: MSelectValue;
  disabled?: boolean;
}

export interface MSelectProps<T extends MSelectValueType = MSelectValue> {
  options?: MSelectOption[];
  // 受控值，多选时为数组
  value?: T;
  // 非受控初始值，多选时为数组
  defaultValue?: T;
  placeholder?: string;
  // 弹层标题
  title?: ReactNode;
  disabled?: boolean;
  // 点击遮罩是否关闭
  closeOnMaskClick?: boolean;
  // 内联渲染：相对最近的定位父级铺满（用于手机预览等受限容器）
  inline?: boolean;
  // 是否多选
  multiple?: boolean;
  // 是否可搜索
  showSearch?: boolean;
  // 搜索框占位文案
  searchPlaceholder?: string;
  // 自定义搜索过滤规则，默认按选项文案包含匹配
  filterOption?: (input: string, option: MSelectOption) => boolean;
  // 选项列数，大于 1 时以宫格展示
  columns?: number;
  onChange?: (value: T, option: MSelectOption | MSelectOption[]) => void;
  onOpen?: () => void;
  onClose?: () => void;
  className?: string;
  style?: CSSProperties;
}

// 与 CSS 中的退出动画时长保持一致
const ANIMATION_DURATION = 220;

const toValueArray = (value?: MSelectValueType): MSelectValue[] => {
  if (value == null) return [];
  return Array.isArray(value) ? value : [value];
};

function MSelect<T extends MSelectValueType = MSelectValue>({
  options = [],
  value,
  defaultValue,
  placeholder = '请选择',
  title = '请选择',
  disabled = false,
  closeOnMaskClick = true,
  inline = false,
  multiple = false,
  showSearch = false,
  searchPlaceholder = '搜索选项',
  filterOption,
  columns = 1,
  onChange,
  onOpen,
  onClose,
  className = '',
  style
}: MSelectProps<T>) {
  const isControlled = value !== undefined;
  const [innerValue, setInnerValue] = useState<T | undefined>(defaultValue);
  const currentValue = isControlled ? value : innerValue;
  const selectedValues = toValueArray(currentValue);

  const [opened, setOpened] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [closing, setClosing] = useState(false);
  const [query, setQuery] = useState('');

  const columnCount = Math.max(1, Math.floor(columns));
  const useGrid = columnCount > 1;

  const keyword = query.trim();
  const filteredOptions = showSearch && keyword
    ? options.filter(option => (
      filterOption ? filterOption(keyword, option) : String(option.label).includes(keyword)
    ))
    : options;

  const selectedOptions = selectedValues
    .map(item => options.find(option => option.value === item))
    .filter((option): option is MSelectOption => Boolean(option));

  const closeTimerRef = useRef<number | null>(null);

  const openSheet = () => {
    if (disabled) return;
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpened(true);
    setMounted(true);
    setClosing(false);
    onOpen?.();
  };

  const closeSheet = () => {
    if (!opened) return;
    setOpened(false);
    setClosing(true);
    onClose?.();
    // 退出动画结束后卸载并清空搜索词
    closeTimerRef.current = window.setTimeout(() => {
      setMounted(false);
      setClosing(false);
      setQuery('');
      closeTimerRef.current = null;
    }, ANIMATION_DURATION);
  };

  useEffect(() => () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }
  }, []);

  // 支持 ESC 关闭
  useEffect(() => {
    if (!mounted) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeSheet();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  });

  // 非内联模式下锁定页面滚动
  useEffect(() => {
    if (!mounted || inline) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mounted, inline]);

  const handleSelect = (option: MSelectOption) => {
    if (option.disabled) return;

    if (multiple) {
      const nextValues = selectedValues.includes(option.value)
        ? selectedValues.filter(item => item !== option.value)
        : [...selectedValues, option.value];
      const nextOptions = nextValues
        .map(item => options.find(opt => opt.value === item))
        .filter((opt): opt is MSelectOption => Boolean(opt));

      if (!isControlled) {
        setInnerValue(nextValues as unknown as T);
      }
      onChange?.(nextValues as unknown as T, nextOptions);
      return;
    }

    if (!isControlled) {
      setInnerValue(option.value as unknown as T);
    }
    onChange?.(option.value as unknown as T, option);
    closeSheet();
  };

  const activeOptionStyle = useGrid
    ? { gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }
    : undefined;

  const sheet = (
    <div
      className={classNames('zdy-mobile-select-root', {
        'zdy-mobile-select-root--inline': inline,
        'zdy-mobile-select-root--closing': closing
      })}
    >
      <div
        className="zdy-mobile-select-mask"
        onClick={closeOnMaskClick ? closeSheet : undefined}
      />
      <div className="zdy-mobile-select-panel" role="dialog" aria-modal="true">
        <div className="zdy-mobile-select-header">
          <span className="zdy-mobile-select-title">{title}</span>
          <button
            type="button"
            className="zdy-mobile-select-close"
            aria-label="关闭"
            onClick={closeSheet}
          >
            <Icon type="close" size={16} />
          </button>
        </div>

        {showSearch && (
          <div className="zdy-mobile-select-search">
            <Icon type="search" size={16} className="zdy-mobile-select-search-icon" />
            <input
              className="zdy-mobile-select-search-input"
              value={query}
              placeholder={searchPlaceholder}
              onChange={event => setQuery(event.target.value)}
            />
            {query && (
              <button
                type="button"
                className="zdy-mobile-select-search-clear"
                aria-label="清空搜索"
                onClick={() => setQuery('')}
              >
                <Icon type="close" size={10} />
              </button>
            )}
          </div>
        )}

        <div
          className={classNames('zdy-mobile-select-options', {
            'zdy-mobile-select-options--grid': useGrid
          })}
          style={activeOptionStyle}
        >
          {filteredOptions.length === 0 ? (
            <div className={classNames('zdy-mobile-select-empty', { 'zdy-mobile-select-empty--grid': useGrid })}>
              {showSearch && keyword ? '未找到匹配项' : '暂无可选项'}
            </div>
          ) : (
            filteredOptions.map(option => {
              const active = selectedValues.includes(option.value);
              return (
                <button
                  key={option.value}
                  type="button"
                  className={classNames('zdy-mobile-select-option', {
                    'zdy-mobile-select-option--active': active,
                    'zdy-mobile-select-option--disabled': option.disabled
                  })}
                  disabled={option.disabled}
                  onClick={() => handleSelect(option)}
                >
                  <span className="zdy-mobile-select-option-label">{option.label}</span>
                  {active && <Icon type="check" size={16} />}
                </button>
              );
            })
          )}
        </div>

        <div className="zdy-mobile-select-cancel-wrap">
          <button type="button" className="zdy-mobile-select-cancel" onClick={closeSheet}>
            {multiple ? '完成' : '取消'}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button
        type="button"
        className={classNames('zdy-mobile-select', className)}
        style={style}
        disabled={disabled}
        onClick={openSheet}
        aria-haspopup="dialog"
        aria-expanded={opened}
      >
        <span
          className={classNames('zdy-mobile-select-value', {
            'zdy-mobile-select-value--placeholder': selectedOptions.length === 0
          })}
        >
          {multiple && selectedOptions.length > 0
            ? selectedOptions.map((option, index) => (
              <Fragment key={String(option.value)}>
                {index > 0 && '、'}
                {option.label}
              </Fragment>
            ))
            : selectedOptions[0]?.label ?? placeholder}
        </span>
        <Icon
          type="chevron-down"
          size={14}
          className={classNames('zdy-mobile-select-arrow', {
            'zdy-mobile-select-arrow--opened': opened
          })}
        />
      </button>

      {mounted && (inline ? sheet : createPortal(sheet, document.body))}
    </>
  );
}

export default MSelect;
