import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';
import type { PointerEvent as ReactPointerEvent } from 'react';

import Icon from '../../shared/Icon/Icon';
import { useBodyScrollLock } from '../../../hooks/useBodyScrollLock';
import { useControllableState } from '../../../hooks/useControllableState';
import { useEscapeKey } from '../../../hooks/useEscapeKey';
import { usePointerDrag } from '../../../hooks/usePointerDrag';
import type { PointerDragState } from '../../../hooks/usePointerDrag';
import {
  checkerBg,
  clamp,
  formatColor,
  hsbToRgb,
  parseColor,
  rgbToHex,
  rgbToHsb
} from './color-utils';
import type { RGB } from './color-utils';
import type { MColorInfo, MColorPickerProps } from './types';

import './MColorPicker.less';

const ANIMATION_DURATION = 220;

const DEFAULT_PRESETS = [
  {
    label: '常用',
    colors: ['#1677ff', '#52c41a', '#faad14', '#f5222d', '#722ed1', '#000000', '#ffffff']
  }
];

const toColorInfo = (rgb: RGB): MColorInfo => {
  const hsb = rgbToHsb(rgb);
  return {
    hex: rgbToHex(rgb),
    rgb: { ...rgb },
    hsb: { ...hsb }
  };
};

const MColorPicker = ({
  value,
  defaultValue = '#1677ff',
  format = 'hex',
  disabled = false,
  disabledAlpha = false,
  showText = false,
  presets = DEFAULT_PRESETS,
  allowClear = false,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  title = '选择颜色',
  inline = false,
  closeOnMaskClick = true,
  onChange,
  onClear,
  className = '',
  style
}: MColorPickerProps) => {
  const [currentValue, setCurrentValue] = useControllableState<string>({
    value,
    defaultValue
  });
  const [isOpen, setIsOpen] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange
  });
  const [draft, setDraft] = useState<string | null>(null);

  const [rendered, setRendered] = useState(isOpen);
  const [prevOpen, setPrevOpen] = useState(isOpen);
  if (isOpen !== prevOpen) {
    setPrevOpen(isOpen);
    if (isOpen && !rendered) setRendered(true);
  }

  useEffect(() => {
    if (isOpen || !rendered) return;
    const timer = window.setTimeout(() => setRendered(false), ANIMATION_DURATION);
    return () => window.clearTimeout(timer);
  }, [isOpen, rendered]);

  const close = () => setIsOpen(false);
  useEscapeKey(isOpen, close);
  useBodyScrollLock(isOpen, inline);

  const currentRgb = useMemo(() => parseColor(currentValue), [currentValue]);
  const currentHsb = useMemo(() => rgbToHsb(currentRgb), [currentRgb]);
  const displayText = draft ?? formatColor(currentRgb, format);

  const commit = (rgb: RGB) => {
    const output = formatColor(rgb, format);
    setCurrentValue(output);
    setDraft(null);
    onChange?.(output, toColorInfo(rgb));
  };

  const applyPoint = (
    area: 'sv' | 'hue' | 'alpha',
    rect: DOMRect,
    clientX: number,
    clientY: number
  ) => {
    if (!rect.width || !rect.height) return;
    const x = clamp((clientX - rect.left) / rect.width, 0, 1);
    const y = clamp((clientY - rect.top) / rect.height, 0, 1);

    if (area === 'sv') {
      commit(hsbToRgb({ ...currentHsb, s: x * 100, b: (1 - y) * 100 }));
      return;
    }
    if (area === 'hue') {
      commit(hsbToRgb({ ...currentHsb, h: x * 360 }));
      return;
    }
    commit({ ...currentRgb, a: Math.round(x * 100) / 100 });
  };

  const dragOptions = (area: 'sv' | 'hue' | 'alpha') => {
    let rect: DOMRect | null = null;
    return {
      enabled: !disabled && isOpen,
      axis: 'both' as const,
      minDistance: 0,
      onStart: (_state: PointerDragState, event: ReactPointerEvent) => {
        event.preventDefault();
        rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
        applyPoint(area, rect, event.clientX, event.clientY);
      },
      onMove: (_state: PointerDragState, event: PointerEvent) => {
        if (rect) applyPoint(area, rect, event.clientX, event.clientY);
      }
    };
  };

  const svDrag = usePointerDrag(dragOptions('sv'));
  const hueDrag = usePointerDrag(dragOptions('hue'));
  const alphaDrag = usePointerDrag(dragOptions('alpha'));

  const applyDraft = () => {
    if (!draft) {
      setDraft(null);
      return;
    }
    commit(parseColor(draft));
  };

  const handleClear = () => {
    onClear?.();
    close();
  };

  const svBaseColor = rgbToHex(hsbToRgb({ h: currentHsb.h, s: 100, b: 100, a: 1 }));
  const opaqueColor = rgbToHex({ ...currentRgb, a: 1 });
  const alphaGradient = `linear-gradient(to right, transparent, ${opaqueColor})`;

  const sheet = rendered ? (
    <div
      className={classNames('zdy-mobile-colorpicker-root', {
        'zdy-mobile-colorpicker-root--inline': inline,
        'zdy-mobile-colorpicker-root--closing': !isOpen
      })}
    >
      <div
        className="zdy-mobile-colorpicker-mask"
        onClick={closeOnMaskClick ? close : undefined}
      />
      <div
        className={classNames('zdy-mobile-colorpicker-panel', className)}
        style={style}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === 'string' ? title : undefined}
      >
        <div className="zdy-mobile-colorpicker-header">
          <span className="zdy-mobile-colorpicker-title">{title}</span>
          <button
            type="button"
            className="zdy-mobile-colorpicker-close"
            onClick={close}
            aria-label="关闭"
          >
            <Icon type="close" size={18} />
          </button>
        </div>

        <div className="zdy-mobile-colorpicker-body">
          <div
            className="zdy-mobile-colorpicker-sv"
            style={{ backgroundColor: svBaseColor }}
            onPointerDown={svDrag.onPointerDown}
          >
            <span className="zdy-mobile-colorpicker-sv-white" />
            <span className="zdy-mobile-colorpicker-sv-black" />
            <span
              className="zdy-mobile-colorpicker-sv-thumb"
              style={{ left: `${currentHsb.s}%`, top: `${100 - currentHsb.b}%` }}
            />
          </div>

          <div className="zdy-mobile-colorpicker-slider-row">
            <span className="zdy-mobile-colorpicker-slider-label">色相</span>
            <div
              className="zdy-mobile-colorpicker-hue"
              onPointerDown={hueDrag.onPointerDown}
            >
              <span
                className="zdy-mobile-colorpicker-slider-thumb"
                style={{ left: `${(currentHsb.h / 360) * 100}%` }}
              />
            </div>
          </div>

          {!disabledAlpha && (
            <div className="zdy-mobile-colorpicker-slider-row">
              <span className="zdy-mobile-colorpicker-slider-label">透明度</span>
              <div
                className="zdy-mobile-colorpicker-alpha"
                style={{ backgroundImage: checkerBg }}
                onPointerDown={alphaDrag.onPointerDown}
              >
                <span
                  className="zdy-mobile-colorpicker-alpha-gradient"
                  style={{ backgroundImage: alphaGradient }}
                />
                <span
                  className="zdy-mobile-colorpicker-slider-thumb"
                  style={{ left: `${currentRgb.a * 100}%` }}
                />
              </div>
            </div>
          )}

          <div className="zdy-mobile-colorpicker-value-row">
            <span className="zdy-mobile-colorpicker-value-label">颜色值</span>
            <input
              className="zdy-mobile-colorpicker-input"
              value={displayText}
              disabled={disabled}
              onChange={event => setDraft(event.target.value)}
              onBlur={applyDraft}
              onKeyDown={event => {
                if (event.key === 'Enter') event.currentTarget.blur();
              }}
              aria-label="颜色值"
            />
            {allowClear && (
              <button
                type="button"
                className="zdy-mobile-colorpicker-clear"
                onClick={handleClear}
              >
                清除
              </button>
            )}
          </div>

          {presets.map((group, groupIndex) => (
            <div className="zdy-mobile-colorpicker-preset-group" key={`${String(group.label)}-${groupIndex}`}>
              <div className="zdy-mobile-colorpicker-preset-label">{group.label}</div>
              <div className="zdy-mobile-colorpicker-preset-colors">
                {group.colors.map(color => (
                  <button
                    type="button"
                    key={color}
                    className="zdy-mobile-colorpicker-preset"
                    style={{ backgroundColor: color }}
                    onClick={() => commit(parseColor(color))}
                    aria-label={`选择颜色 ${color}`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="zdy-mobile-colorpicker-footer">
          <button type="button" className="zdy-mobile-colorpicker-done" onClick={close}>
            完成
          </button>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <button
        type="button"
        className={classNames('zdy-mobile-colorpicker-trigger', {
          'zdy-mobile-colorpicker-trigger--disabled': disabled
        }, className)}
        style={style}
        disabled={disabled}
        onClick={() => setIsOpen(true)}
      >
        <span
          className="zdy-mobile-colorpicker-swatch"
          style={{ backgroundImage: checkerBg }}
        >
          <span
            className="zdy-mobile-colorpicker-swatch-color"
            style={{ backgroundColor: rgbToHex(currentRgb) }}
          />
        </span>
        {showText && <span className="zdy-mobile-colorpicker-trigger-text">{displayText}</span>}
        <Icon type="chevron-down" size={16} />
      </button>
      {inline ? sheet : sheet && createPortal(sheet, document.body)}
    </>
  );
};

export default MColorPicker;
