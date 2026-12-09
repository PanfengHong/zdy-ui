import { useLayoutEffect, useRef } from 'react';
import classNames from 'classnames';
import type { KeyboardEvent } from 'react';
import { useTabs } from '../../shared/Tabs/useTabs';
import type { SegmentedProps } from './types';

import './Segmented.less';

const Segmented = ({
  options = [],
  value,
  defaultValue,
  size = 'medium',
  block = false,
  disabled = false,
  onChange,
  className = '',
  style
}: SegmentedProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // 激活项状态、禁用守卫与键盘相邻项查找复用 Tabs 组件族共享 hook
  const { activeKey, handleTabClick, getAdjacentKey } = useTabs({
    activeKey: value !== undefined ? String(value) : undefined,
    defaultActiveKey: defaultValue !== undefined ? String(defaultValue) : undefined,
    options: options.map(option => ({
      key: String(option.value),
      disabled: disabled || option.disabled
    })),
    onChange: key => {
      const option = options.find(item => String(item.value) === key);
      if (option) onChange?.(option.value);
    }
  });

  // 滑动指示块的位置与宽度直接写 DOM 样式，避免额外渲染
  useLayoutEffect(() => {
    const update = () => {
      const thumb = thumbRef.current;
      const activeEl = activeKey ? itemRefs.current[activeKey] : null;
      if (!thumb) return;
      if (!activeEl) {
        thumb.style.opacity = '0';
        return;
      }
      thumb.style.opacity = '1';
      thumb.style.width = `${activeEl.offsetWidth}px`;
      thumb.style.transform = `translateX(${activeEl.offsetLeft}px)`;
    };

    update();

    const root = rootRef.current;
    if (!root || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update);
      return () => window.removeEventListener('resize', update);
    }

    const observer = new ResizeObserver(update);
    observer.observe(root);
    Object.values(itemRefs.current).forEach(item => {
      if (item) observer.observe(item);
    });
    return () => observer.disconnect();
  }, [activeKey, size, block, options.length]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, key: string) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const nextKey = getAdjacentKey(key, event.key === 'ArrowRight' ? 1 : -1);
    if (!nextKey) return;
    handleTabClick(nextKey);
    itemRefs.current[nextKey]?.focus();
  };

  return (
    <div
      ref={rootRef}
      className={classNames(
        'zdy-segmented',
        `zdy-segmented--${size}`,
        {
          'zdy-segmented--block': block,
          'zdy-segmented--disabled': disabled
        },
        className
      )}
      style={style}
      role="radiogroup"
      aria-disabled={disabled || undefined}
    >
      <span ref={thumbRef} className="zdy-segmented-thumb" aria-hidden="true" />
      {options.map(option => {
        const key = String(option.value);
        const active = key === activeKey;
        const itemDisabled = disabled || option.disabled;

        return (
          <button
            key={key}
            ref={node => {
              itemRefs.current[key] = node;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            disabled={itemDisabled}
            className={classNames('zdy-segmented-item', {
              'zdy-segmented-item--active': active,
              'zdy-segmented-item--disabled': itemDisabled
            })}
            onClick={() => handleTabClick(key)}
            onKeyDown={event => handleKeyDown(event, key)}
          >
            {option.icon != null && <span className="zdy-segmented-item-icon">{option.icon}</span>}
            <span className="zdy-segmented-item-label">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default Segmented;
