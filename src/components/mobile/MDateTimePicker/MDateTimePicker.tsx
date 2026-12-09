import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';
import type {
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
  UIEvent
} from 'react';

import Icon from '../../shared/Icon/Icon';
import MCalendar from '../MCalendar/MCalendar';
import { useBodyScrollLock } from '../../../hooks/useBodyScrollLock';
import { useControllableState } from '../../../hooks/useControllableState';
import { useEscapeKey } from '../../../hooks/useEscapeKey';
import { formatDate, pad } from '../../../utils/picker-utils';
import type { DateRange, DateRangeDraft } from '../../internal/Picker/types';
import type { MDateTimePickerMode, MDateTimePickerProps } from './types';

import './MDateTimePicker.less';

const ANIMATION_DURATION = 220;
const ITEM_HEIGHT = 44;
const YEAR_RANGE = 20;

interface PickerDragConfig {
  /** 跟手位移倍率：1 为 1:1，越大越灵敏 */
  dragSensitivity: number;
  /** 松手速度采样窗口，单位 ms */
  sampleWindow: number;
  /** 惯性强度倍率：越大松手后滚得越远 */
  momentumIntensity: number;
  /** 惯性投影时长，单位 ms */
  momentumDuration: number;
  /** 速度上限，单位 px/ms */
  maxVelocity: number;
  /** 惯性动画时长下限，单位 ms */
  minInertiaDuration: number;
  /** 惯性动画时长上限，单位 ms */
  maxInertiaDuration: number;
  /** 惯性距离换算成动画时长的系数 */
  inertiaDurationFactor: number;
  /** 点击选项时的吸附动画时长，单位 ms */
  snapDuration: number;
  /** 判定为拖拽而非点击的位移阈值，单位 px */
  clickThreshold: number;
}

// 滚轮拖拽灵敏度内部配置；只在此处调整，不对外暴露
const PICKER_DRAG_CONFIG: PickerDragConfig = {
  dragSensitivity: 1,
  sampleWindow: 120,
  momentumIntensity: 1,
  momentumDuration: 360,
  maxVelocity: 2.4,
  minInertiaDuration: 220,
  maxInertiaDuration: 520,
  inertiaDurationFactor: 0.6,
  snapDuration: 260,
  clickThreshold: 4
};

const MIN_OPTION_OPACITY = 0.04;
const OPTION_OPACITY_STEP = 0.38;
const DISABLED_OPTION_OPACITY = 0.3;

const getOptionOpacity = (distance: number, disabled?: boolean) => {
  const opacity = Math.max(MIN_OPTION_OPACITY, 1 - distance * OPTION_OPACITY_STEP);
  return disabled ? Math.min(opacity, DISABLED_OPTION_OPACITY) : opacity;
};

type PickerPart = 'year' | 'month' | 'day' | 'hour' | 'minute' | 'second';

interface PickerOption {
  value: number;
  label: string;
  disabled?: boolean;
}

interface PointerSample {
  y: number;
  time: number;
}

interface ColumnDragState {
  pointerId: number;
  startY: number;
  startScrollTop: number;
  lastY: number;
  lastTime: number;
  velocity: number;
  frame: number | null;
  previousSnap: string;
  samples: PointerSample[];
}

interface ColumnAnimation {
  frame: number;
  previousSnap: string;
}

// 拖拽状态按 DOM 节点保存，避免组件重渲染时丢失当前手势
const columnDragState = new WeakMap<HTMLElement, ColumnDragState>();
const columnAnimation = new WeakMap<HTMLElement, ColumnAnimation>();
const suppressColumnClick = new WeakMap<HTMLElement, boolean>();

const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));

const clampIndex = (index: number, length: number) => Math.max(0, Math.min(index, length - 1));

const getPointerVelocity = (samples: PointerSample[], now: number) => {
  const recent = samples.filter(sample => now - sample.time <= PICKER_DRAG_CONFIG.sampleWindow);
  if (recent.length < 2) return 0;
  const first = recent[0];
  const last = recent[recent.length - 1];
  const elapsed = last.time - first.time;
  if (elapsed <= 0) return 0;
  return (first.y - last.y) / elapsed;
};

const cancelDragFrame = (column: HTMLElement) => {
  const drag = columnDragState.get(column);
  if (!drag || drag.frame === null) return;
  cancelAnimationFrame(drag.frame);
  drag.frame = null;
};

const stopColumnAnimation = (column: HTMLElement) => {
  const animation = columnAnimation.get(column);
  if (!animation) return;
  cancelAnimationFrame(animation.frame);
  column.style.scrollSnapType = animation.previousSnap;
  columnAnimation.delete(column);
};

const findEnabledIndex = (options: PickerOption[], index: number) => {
  if (!options[index]?.disabled) return index;
  for (let offset = 1; offset < options.length; offset += 1) {
    const previous = index - offset;
    const next = index + offset;
    if (previous >= 0 && !options[previous].disabled) return previous;
    if (next < options.length && !options[next].disabled) return next;
  }
  return index;
};

const MDateTimePicker = ({
  range = false,
  value,
  defaultValue = null,
  format,
  placeholder,
  disabled = false,
  disabledDate,
  showTime = true,
  allowClear = false,
  mode,
  defaultMode = 'picker',
  onModeChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  onChange,
  title = '选择日期时间',
  inline = false,
  closeOnMaskClick = true,
  className = '',
  style
}: MDateTimePickerProps) => {
  const activeFormat = format ?? (showTime ? 'YYYY-MM-DD HH:mm:ss' : 'YYYY-MM-DD');
  const [currentValue, setCurrentValue] = useControllableState<Date | DateRange | null>({
    value,
    defaultValue
  });
  const currentDate: Date | null = Array.isArray(currentValue) ? null : currentValue;
  const currentRange: DateRange | null = Array.isArray(currentValue) ? currentValue : null;

  const [activeMode] = useControllableState<MDateTimePickerMode>({
    value: mode,
    defaultValue: defaultMode,
    onChange: onModeChange
  });
  const [isOpen, setIsOpen] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange
  });

  const [rendered, setRendered] = useState(isOpen);
  const [draftDate, setDraftDate] = useState<Date | null>(currentDate);
  // 范围草稿与当前编辑的端点（0 开始 / 1 结束）
  const [draftRange, setDraftRange] = useState<DateRangeDraft>([null, null]);
  const [activeBoundary, setActiveBoundary] = useState<0 | 1>(0);
  // 清除后递增，用于把滚轮重新校准到当前时间
  const [resetToken, setResetToken] = useState(0);
  const [viewDate, setViewDate] = useState(currentDate ?? currentRange?.[0] ?? new Date());
  const [prevOpen, setPrevOpen] = useState(isOpen);
  const pickerRef = useRef<HTMLDivElement>(null);

  if (isOpen !== prevOpen) {
    setPrevOpen(isOpen);
    if (isOpen && !rendered) {
      setRendered(true);
      if (range) {
        if (currentRange) {
          setDraftRange([currentRange[0], currentRange[1]]);
          setViewDate(currentRange[0]);
        } else {
          // 无历史范围时先以当前时刻填充起点，保证打开面板后无需滚动滚轮即可回填
          const now = new Date();
          setDraftRange([now, null]);
          setViewDate(now);
        }
        setActiveBoundary(0);
        setDraftDate(null);
      } else {
        const start = currentDate ?? new Date();
        setDraftDate(start);
        setViewDate(start);
      }
    }
  }

  useEffect(() => {
    if (isOpen || !rendered) return;
    const timer = window.setTimeout(() => setRendered(false), ANIMATION_DURATION);
    return () => window.clearTimeout(timer);
  }, [isOpen, rendered]);

  const close = () => setIsOpen(false);
  useEscapeKey(isOpen, close);
  useBodyScrollLock(isOpen, inline);

  // 范围模式下以当前端点为基准，未选择时回退到另一端或当前时间
  const rangeBase = draftRange[activeBoundary]
    ?? draftRange[activeBoundary === 0 ? 1 : 0]
    ?? new Date();
  const baseDate = range ? rangeBase : (draftDate ?? viewDate ?? new Date());
  const hour = baseDate.getHours();
  const minute = baseDate.getMinutes();
  const second = baseDate.getSeconds();

  const anchorYear = (currentDate ?? currentRange?.[0] ?? new Date()).getFullYear();
  const years = useMemo<PickerOption[]>(() => {
    const start = anchorYear - YEAR_RANGE;
    return Array.from({ length: YEAR_RANGE * 2 + 1 }, (_, index) => ({
      value: start + index,
      label: `${start + index}年`
    }));
  }, [anchorYear]);

  const months = useMemo<PickerOption[]>(
    () => Array.from({ length: 12 }, (_, index) => ({
      value: index + 1,
      label: `${index + 1}月`
    })),
    []
  );

  const baseYear = baseDate.getFullYear();
  const baseMonth = baseDate.getMonth();
  const dayCount = getDaysInMonth(baseYear, baseMonth);
  const days = useMemo<PickerOption[]>(() => Array.from({ length: dayCount }, (_, index) => {
    const day = index + 1;
    const date = new Date(baseYear, baseMonth, day);
    return {
      value: day,
      label: `${day}日`,
      disabled: disabledDate ? disabledDate(date) : false
    };
  }), [baseMonth, baseYear, dayCount, disabledDate]);

  const hours = useMemo<PickerOption[]>(
    () => Array.from({ length: 24 }, (_, value) => ({ value, label: `${pad(value)}时` })),
    []
  );
  const minutes = useMemo<PickerOption[]>(
    () => Array.from({ length: 60 }, (_, value) => ({ value, label: `${pad(value)}分` })),
    []
  );
  const seconds = useMemo<PickerOption[]>(
    () => Array.from({ length: 60 }, (_, value) => ({ value, label: `${pad(value)}秒` })),
    []
  );

  const getColumnOptions = (part: PickerPart): PickerOption[] => {
    if (part === 'year') return years;
    if (part === 'month') return months;
    if (part === 'day') return days;
    if (part === 'hour') return hours;
    if (part === 'minute') return minutes;
    return seconds;
  };

  const getPartValue = (part: PickerPart): number => {
    if (part === 'year') return baseDate.getFullYear();
    if (part === 'month') return baseDate.getMonth() + 1;
    if (part === 'day') return baseDate.getDate();
    if (part === 'hour') return hour;
    if (part === 'minute') return minute;
    return second;
  };

  const replaceDraft = (next: Date) => {
    if (range) {
      const boundary = activeBoundary;
      setDraftRange(previous => {
        const copy: DateRangeDraft = [previous[0], previous[1]];
        copy[boundary] = next;
        return copy;
      });
      setViewDate(next);
      return;
    }
    setDraftDate(next);
    setViewDate(next);
  };

  const updatePart = (part: PickerPart, value: number) => {
    const previous = baseDate;
    if (part === 'year' || part === 'month') {
      const year = part === 'year' ? value : previous.getFullYear();
      const month = part === 'month' ? value - 1 : previous.getMonth();
      const day = Math.min(previous.getDate(), getDaysInMonth(year, month));
      replaceDraft(new Date(year, month, day, hour, minute, second));
      return;
    }
    if (part === 'day') {
      replaceDraft(new Date(previous.getFullYear(), previous.getMonth(), value, hour, minute, second));
      return;
    }
    if (part === 'hour') {
      replaceDraft(new Date(previous.getFullYear(), previous.getMonth(), previous.getDate(), value, minute, second));
      return;
    }
    if (part === 'minute') {
      replaceDraft(new Date(previous.getFullYear(), previous.getMonth(), previous.getDate(), hour, value, second));
      return;
    }
    replaceDraft(new Date(previous.getFullYear(), previous.getMonth(), previous.getDate(), hour, minute, value));
  };

  const handleDateSelect = (date: Date) => {
    if (range) {
      // 保留当前端点原有的时分秒，仅替换日期部分
      const source = draftRange[activeBoundary]
        ?? draftRange[activeBoundary === 0 ? 1 : 0]
        ?? new Date();
      const next = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
        showTime ? source.getHours() : 0,
        showTime ? source.getMinutes() : 0,
        showTime ? source.getSeconds() : 0
      );
      replaceDraft(next);
      if (!draftRange[activeBoundary === 0 ? 1 : 0]) {
        setActiveBoundary(activeBoundary === 0 ? 1 : 0);
      }
      return;
    }
    const base = draftDate ?? viewDate ?? new Date();
    replaceDraft(new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      showTime ? base.getHours() : 0,
      showTime ? base.getMinutes() : 0,
      showTime ? base.getSeconds() : 0
    ));
  };

  const updateTime = (part: 'hour' | 'minute' | 'second', value: number) => {
    updatePart(part, value);
  };

  const commit = (next: Date | DateRange | null) => {
    setCurrentValue(next);
    onChange?.(next);
    close();
  };

  const handleConfirm = () => {
    if (!range) {
      commit(draftDate);
      return;
    }
    const [start, end] = draftRange;
    let next: DateRange | null = null;
    if (start && end) {
      next = start <= end ? [start, end] : [end, start];
    } else if (start) {
      next = [start, start];
    } else if (end) {
      next = [end, end];
    }
    commit(next);
  };

  const handleClear = () => {
    // 清除只重置取值，不关闭面板，方便继续选择
    setCurrentValue(null);
    onChange?.(null);
    if (range) {
      setDraftRange([null, null]);
      setActiveBoundary(0);
    } else {
      setDraftDate(null);
    }
    setViewDate(new Date());
    setResetToken(token => token + 1);
  };

  const selectBoundary = (side: 0 | 1) => {
    setActiveBoundary(side);
    const target = draftRange[side];
    if (target) {
      setViewDate(target);
      return;
    }
    // 端点尚未选择时，用另一端或当前时刻补齐，避免切换后必须滚动滚轮才会填值
    const fallback = draftRange[side === 0 ? 1 : 0] ?? new Date();
    setDraftRange(previous => {
      const copy: DateRangeDraft = [previous[0], previous[1]];
      copy[side] = fallback;
      return copy;
    });
    setViewDate(fallback);
  };

  const lockColumn = (column: HTMLElement, duration = 300) => {
    column.dataset.locked = 'true';
    window.setTimeout(() => {
      delete column.dataset.locked;
    }, duration);
  };

  const syncColumnToScroll = (part: PickerPart, options: PickerOption[], column: HTMLElement) => {
    const rawIndex = clampIndex(Math.round(column.scrollTop / ITEM_HEIGHT), options.length);
    const index = findEnabledIndex(options, rawIndex);
    const option = options[index];
    if (!option || option.disabled || option.value === getPartValue(part)) return;
    updatePart(part, option.value);
  };

  const animateColumnScroll = (
    part: PickerPart,
    options: PickerOption[],
    column: HTMLElement,
    targetIndex: number,
    duration = PICKER_DRAG_CONFIG.snapDuration,
    restoreSnap?: string
  ) => {
    stopColumnAnimation(column);
    const previousSnap = restoreSnap ?? column.style.scrollSnapType;
    const from = column.scrollTop;
    const to = targetIndex * ITEM_HEIGHT;
    let startTime: number | null = null;
    column.style.scrollSnapType = 'none';

    const finish = () => {
      column.scrollTop = to;
      syncColumnToScroll(part, options, column);
      column.style.scrollSnapType = previousSnap;
      columnAnimation.delete(column);
    };

    if (Math.abs(to - from) < 0.5) {
      finish();
      return;
    }

    const step = (now: number) => {
      if (startTime === null) startTime = now;
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      column.scrollTop = from + (to - from) * eased;
      syncColumnToScroll(part, options, column);

      if (progress < 1) {
        columnAnimation.set(column, { frame: requestAnimationFrame(step), previousSnap });
        return;
      }
      finish();
    };

    columnAnimation.set(column, { frame: requestAnimationFrame(step), previousSnap });
  };

  const handleColumnScroll = (part: PickerPart, options: PickerOption[]) =>
    (event: UIEvent<HTMLDivElement>) => {
      if (event.currentTarget.dataset.locked === 'true') return;
      syncColumnToScroll(part, options, event.currentTarget);
    };

  const handleColumnPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    const column = event.currentTarget;
    cancelDragFrame(column);
    stopColumnAnimation(column);
    const previousSnap = column.style.scrollSnapType;
    column.style.scrollSnapType = 'none';
    const now = performance.now();
    columnDragState.set(column, {
      pointerId: event.pointerId,
      startY: event.clientY,
      startScrollTop: column.scrollTop,
      lastY: event.clientY,
      lastTime: now,
      velocity: 0,
      frame: null,
      previousSnap,
      samples: [{ y: event.clientY, time: now }]
    });
    column.dataset.dragging = 'true';
    try {
      column.setPointerCapture(event.pointerId);
    } catch {
      // 合成指针事件没有活跃指针时无法捕获，拖拽逻辑仍可通过元素内事件完成
    }
  };

  const handleColumnPointerMove = (part: PickerPart, options: PickerOption[]) =>
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const column = event.currentTarget;
      const drag = columnDragState.get(column);
      if (!drag || drag.pointerId !== event.pointerId) return;
      const now = performance.now();
      const elapsed = Math.max(1, now - drag.lastTime);
      const instantVelocity = (drag.lastY - event.clientY) / elapsed;
      drag.velocity = drag.velocity * 0.6 + instantVelocity * 0.4;
      drag.samples.push({ y: event.clientY, time: now });
      while (drag.samples.length > 2 && now - drag.samples[0].time > PICKER_DRAG_CONFIG.sampleWindow) {
        drag.samples.shift();
      }
      drag.lastY = event.clientY;
      drag.lastTime = now;

      const pointerId = event.pointerId;
      if (drag.frame !== null) return;
      drag.frame = requestAnimationFrame(() => {
        const current = columnDragState.get(column);
        if (!current || current.pointerId !== pointerId) return;
        current.frame = null;
        const maxScroll = Math.max(0, column.scrollHeight - column.clientHeight);
        const deltaY = (current.startY - current.lastY) * PICKER_DRAG_CONFIG.dragSensitivity;
        column.scrollTop = clamp(current.startScrollTop + deltaY, 0, maxScroll);
        syncColumnToScroll(part, options, column);
      });
    };

  const handleColumnPointerEnd = (part: PickerPart, options: PickerOption[]) =>
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const column = event.currentTarget;
      const drag = columnDragState.get(column);
      if (!drag || drag.pointerId !== event.pointerId) return;
      cancelDragFrame(column);

      const maxScroll = Math.max(0, column.scrollHeight - column.clientHeight);
      const deltaY = (drag.startY - drag.lastY) * PICKER_DRAG_CONFIG.dragSensitivity;
      column.scrollTop = clamp(drag.startScrollTop + deltaY, 0, maxScroll);
      syncColumnToScroll(part, options, column);
      columnDragState.delete(column);
      delete column.dataset.dragging;

      if (Math.abs(event.clientY - drag.startY) > PICKER_DRAG_CONFIG.clickThreshold) {
        suppressColumnClick.set(column, true);
        window.setTimeout(() => suppressColumnClick.delete(column), 50);
      }

      const now = performance.now();
      const sampledVelocity = getPointerVelocity(drag.samples, now);
      const rawVelocity = drag.samples.length > 1 ? sampledVelocity : drag.velocity;
      const velocity = clamp(
        rawVelocity * PICKER_DRAG_CONFIG.dragSensitivity * PICKER_DRAG_CONFIG.momentumIntensity,
        -PICKER_DRAG_CONFIG.maxVelocity,
        PICKER_DRAG_CONFIG.maxVelocity
      );
      const projectedScroll = column.scrollTop + velocity * PICKER_DRAG_CONFIG.momentumDuration;
      const rawIndex = clampIndex(Math.round(projectedScroll / ITEM_HEIGHT), options.length);
      const index = findEnabledIndex(options, rawIndex);
      const duration = clamp(
        PICKER_DRAG_CONFIG.minInertiaDuration
          + Math.abs(projectedScroll - column.scrollTop) * PICKER_DRAG_CONFIG.inertiaDurationFactor,
        PICKER_DRAG_CONFIG.minInertiaDuration,
        PICKER_DRAG_CONFIG.maxInertiaDuration
      );
      lockColumn(column, duration + 60);
      animateColumnScroll(part, options, column, index, duration, drag.previousSnap);

      try {
        if (column.hasPointerCapture(event.pointerId)) {
          column.releasePointerCapture(event.pointerId);
        }
      } catch {
        // 合成指针事件无需释放捕获
      }
    };

  const handleOptionClick = (
    part: PickerPart,
    option: PickerOption,
    index: number,
    event: ReactMouseEvent<HTMLButtonElement>
  ) => {
    if (option.disabled) return;
    const column = event.currentTarget.parentElement;
    if (!column || suppressColumnClick.get(column)) return;
    stopColumnAnimation(column);
    lockColumn(column);
    column.scrollTop = index * ITEM_HEIGHT;
    updatePart(part, option.value);
  };

  useLayoutEffect(() => {
    if (!isOpen || activeMode !== 'picker' || !pickerRef.current) return;
    pickerRef.current.querySelectorAll<HTMLElement>('[data-picker-part]').forEach(column => {
      lockColumn(column);
      const part = column.dataset.pickerPart as PickerPart;
      const options = getColumnOptions(part);
      const current = getPartValue(part);
      const index = Math.max(0, options.findIndex(option => option.value === current));
      column.scrollTop = index * ITEM_HEIGHT;
    });
  // 只在打开、切换模式、切换起止端点或清除后校准滚动位置，避免用户滚动时与 draft 更新互相覆盖
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeMode, isOpen, activeBoundary, resetToken]);

  const renderStepper = (
    label: string,
    current: number,
    max: number,
    part: 'hour' | 'minute' | 'second'
  ) => (
    <div className="zdy-mobile-datetimepicker-stepper">
      <span className="zdy-mobile-datetimepicker-stepper-label">{label}</span>
      <button
        type="button"
        className="zdy-mobile-datetimepicker-stepper-button"
        onClick={() => updateTime(part, (current + max - 1) % max)}
        aria-label={`减少${label}`}
      >
        −
      </button>
      <span className="zdy-mobile-datetimepicker-stepper-value">{pad(current)}</span>
      <button
        type="button"
        className="zdy-mobile-datetimepicker-stepper-button"
        onClick={() => updateTime(part, (current + 1) % max)}
        aria-label={`增加${label}`}
      >
        +
      </button>
    </div>
  );

  const pickerColumns: { part: PickerPart; label: string; options: PickerOption[] }[] = [
    { part: 'year', label: '年', options: years },
    { part: 'month', label: '月', options: months },
    { part: 'day', label: '日', options: days },
    ...(showTime ? [
      { part: 'hour' as const, label: '时', options: hours },
      { part: 'minute' as const, label: '分', options: minutes },
      { part: 'second' as const, label: '秒', options: seconds }
    ] : [])
  ];

  const renderPicker = () => (
    <div className="zdy-mobile-datetimepicker-picker" ref={pickerRef}>
      <div className="zdy-mobile-datetimepicker-picker-indicator" />
      {pickerColumns.map(column => {
        const current = getPartValue(column.part);
        const activeIndex = column.options.findIndex(option => option.value === current);
        return (
          <div className="zdy-mobile-datetimepicker-column" key={column.part}>
            <div className="zdy-mobile-datetimepicker-column-label">{column.label}</div>
            <div
              className="zdy-mobile-datetimepicker-column-scroll"
              data-picker-part={column.part}
              onScroll={handleColumnScroll(column.part, column.options)}
              onPointerDown={handleColumnPointerDown}
              onPointerMove={handleColumnPointerMove(column.part, column.options)}
              onPointerUp={handleColumnPointerEnd(column.part, column.options)}
              onPointerCancel={handleColumnPointerEnd(column.part, column.options)}
            >
              <div className="zdy-mobile-datetimepicker-column-spacer" />
              {column.options.map((option, index) => {
                const distance = activeIndex < 0 ? index : Math.abs(index - activeIndex);
                const opacity = getOptionOpacity(distance, option.disabled);
                return (
                  <button
                    type="button"
                    key={`${column.part}-${option.value}`}
                    className={classNames('zdy-mobile-datetimepicker-column-item', {
                      'zdy-mobile-datetimepicker-column-item--active': option.value === current,
                      'zdy-mobile-datetimepicker-column-item--disabled': option.disabled
                    })}
                    style={{ opacity }}
                    disabled={option.disabled}
                    onClick={event => handleOptionClick(column.part, option, index, event)}
                  >
                    {option.label}
                  </button>
                );
              })}
              <div className="zdy-mobile-datetimepicker-column-spacer" />
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderCalendar = () => (
    <>
      <MCalendar
        value={range
          ? (draftRange[activeBoundary] ?? viewDate)
          : (draftDate ?? viewDate)}
        range={range}
        rangeValue={range ? draftRange : undefined}
        disabledDate={disabledDate}
        onSelect={handleDateSelect}
        onPanelChange={date => setViewDate(date)}
      />
      {showTime && (
        <div className="zdy-mobile-datetimepicker-time">
          <div className="zdy-mobile-datetimepicker-time-hint">
            {range ? (activeBoundary === 0 ? '开始时间' : '结束时间') : '时间'}
          </div>
          <div className="zdy-mobile-datetimepicker-steppers">
            {renderStepper('时', hour, 24, 'hour')}
            {renderStepper('分', minute, 60, 'minute')}
            {renderStepper('秒', second, 60, 'second')}
          </div>
        </div>
      )}
    </>
  );

  const sheet = rendered ? (
    <div
      className={classNames('zdy-mobile-datetimepicker-root', {
        'zdy-mobile-datetimepicker-root--inline': inline,
        'zdy-mobile-datetimepicker-root--closing': !isOpen
      })}
    >
      <div
        className="zdy-mobile-datetimepicker-mask"
        onClick={closeOnMaskClick ? close : undefined}
      />
      <div
        className={classNames('zdy-mobile-datetimepicker-panel', className)}
        style={style}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === 'string' ? title : undefined}
      >
        <div className="zdy-mobile-datetimepicker-header">
          <span className="zdy-mobile-datetimepicker-title">{title}</span>
          <button
            type="button"
            className="zdy-mobile-datetimepicker-close"
            onClick={close}
            aria-label="关闭"
          >
            <Icon type="close" size={18} />
          </button>
        </div>

        {range && (
          <div className="zdy-mobile-datetimepicker-range-tabs">
            {([0, 1] as const).map(side => (
              <button
                type="button"
                key={side}
                className={classNames('zdy-mobile-datetimepicker-range-tab', {
                  'zdy-mobile-datetimepicker-range-tab--active': activeBoundary === side
                })}
                onClick={() => selectBoundary(side)}
              >
                <span className="zdy-mobile-datetimepicker-range-tab-label">
                  {side === 0 ? '开始' : '结束'}
                </span>
                <span className="zdy-mobile-datetimepicker-range-tab-value">
                  {draftRange[side] ? formatDate(draftRange[side], activeFormat) : '请选择'}
                </span>
              </button>
            ))}
          </div>
        )}

        <div className={classNames('zdy-mobile-datetimepicker-body', {
          'zdy-mobile-datetimepicker-body--calendar': activeMode === 'calendar'
        })}
        >
          {activeMode === 'picker' ? renderPicker() : renderCalendar()}
        </div>

        <div className="zdy-mobile-datetimepicker-footer">
          {allowClear && (
            <button
              type="button"
              className="zdy-mobile-datetimepicker-action zdy-mobile-datetimepicker-action--clear"
              onClick={handleClear}
            >
              清除
            </button>
          )}
          <button
            type="button"
            className="zdy-mobile-datetimepicker-action"
            onClick={close}
          >
            取消
          </button>
          <button
            type="button"
            className="zdy-mobile-datetimepicker-action zdy-mobile-datetimepicker-action--confirm"
            onClick={handleConfirm}
          >
            确定
          </button>
        </div>
      </div>
    </div>
  ) : null;

  const triggerText = range
    ? (currentRange
      ? `${formatDate(currentRange[0], activeFormat)} ~ ${formatDate(currentRange[1], activeFormat)}`
      : '')
    : (currentDate ? formatDate(currentDate, activeFormat) : '');
  const resolvedPlaceholder = Array.isArray(placeholder)
    ? placeholder.join(' ~ ')
    : (placeholder ?? (range ? '请选择日期范围' : '请选择日期时间'));
  const isTriggerEmpty = range ? !currentRange : !currentDate;

  return (
    <>
      <button
        type="button"
        className={classNames('zdy-mobile-datetimepicker-trigger', {
          'zdy-mobile-datetimepicker-trigger--disabled': disabled,
          'zdy-mobile-datetimepicker-trigger--empty': isTriggerEmpty
        }, className)}
        style={style}
        disabled={disabled}
        onClick={() => setIsOpen(true)}
      >
        <span className="zdy-mobile-datetimepicker-trigger-text">
          {triggerText || resolvedPlaceholder}
        </span>
        <Icon type="chevron-down" size={16} />
      </button>
      {inline ? sheet : sheet && createPortal(sheet, document.body)}
    </>
  );
};

export default MDateTimePicker;
