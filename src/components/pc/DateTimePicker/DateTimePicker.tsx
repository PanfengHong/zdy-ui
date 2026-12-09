import React, { useRef, useState } from 'react';
import type { DateTimePickerProps } from './types';
import type { DateRange } from '../../internal/Picker/types';
import { DatePanel } from '../DatePicker';
import { TimePanel } from '../TimePicker';
import DateRangePanel from '../../internal/Picker/DateRangePanel';
import Icon from '../Icon';
import PickerTrigger from '../../internal/Picker/PickerTrigger';
import PickerDropdown from '../../internal/Picker/PickerDropdown';
import PickerPresets from '../../internal/Picker/PickerPresets';
import { usePickerValue } from '../../internal/Picker/usePickerValue';
import { useRangeValue } from '../../internal/Picker/useRangeValue';
import { isSameDay, pad } from '../../../utils/picker-utils';
import '../../../styles/picker.less';

const DEFAULT_FORMAT = 'YYYY-MM-DD HH:mm:ss';
const PANEL_MIN_WIDTH = 420;
const RANGE_PANEL_MIN_WIDTH = 560;
const PRESET_SIDEBAR_WIDTH = 112;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

const isSameDateTime = (a: Date, b: Date) =>
  isSameDay(a, b) &&
  a.getHours() === b.getHours() &&
  a.getMinutes() === b.getMinutes() &&
  a.getSeconds() === b.getSeconds();

const formatTime = (date: Date | null) =>
  date ? `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}` : '';

/** 取某一天的 00:00:00 / 23:59:59，用作范围起点与终点的默认时间 */
const atStartOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate(), 0, 0, 0);
const atEndOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59);

const DateTimePicker: React.FC<DateTimePickerProps> = ({
  range = false,
  value: valueProp,
  defaultValue,
  format = DEFAULT_FORMAT,
  placeholder,
  disabled = false,
  disabledDate,
  allowClear = true,
  size = 'medium',
  showTime = true,
  presets = [],
  onChange,
  onOpenChange,
  className = '',
  style,
}) => {
  const [open, setOpen] = useState(false);
  const [viewDate, setViewDate] = useState<Date>(() => {
    const raw = valueProp ?? defaultValue;
    if (Array.isArray(raw)) return raw[0];
    return raw ?? new Date();
  });
  const [timePanelOpen, setTimePanelOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const single = usePickerValue({
    value: range ? undefined : (valueProp as Date | null | undefined),
    defaultValue: range ? undefined : (defaultValue as Date | null | undefined),
    format,
    onChange: range ? undefined : (onChange as ((date: Date | null) => void) | undefined),
    onInputParsed: setViewDate,
  });

  const rangeValue = useRangeValue({
    value: range ? valueProp : undefined,
    defaultValue: range ? defaultValue : undefined,
    format,
    onChange: range ? (onChange as ((value: Date | DateRange | null) => void) | undefined) : undefined,
    onInputParsed: setViewDate,
  });

  // 范围选择中的草稿
  const [pendingStart, setPendingStart] = useState<Date | null>(null);
  const [pendingEnd, setPendingEnd] = useState<Date | null>(null);
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const [timePanelSide, setTimePanelSide] = useState<'start' | 'end' | null>(null);

  const startTimeText = formatTime(pendingStart);
  const endTimeText = formatTime(pendingEnd);
  const [startTimeDraft, setStartTimeDraft] = useState({ base: startTimeText, text: startTimeText });
  const [endTimeDraft, setEndTimeDraft] = useState({ base: endTimeText, text: endTimeText });
  const startTimeInput = startTimeDraft.base === startTimeText ? startTimeDraft.text : startTimeText;
  const endTimeInput = endTimeDraft.base === endTimeText ? endTimeDraft.text : endTimeText;

  const hour = single.selected?.getHours() ?? 0;
  const minute = single.selected?.getMinutes() ?? 0;
  const second = single.selected?.getSeconds() ?? 0;
  const hasPresets = presets.length > 0;

  // 单值模式的时间条草稿：选中时间变化后直接派生新值，避免 effect 同步。
  const timeText = `${pad(hour)}:${pad(minute)}:${pad(second)}`;
  const [timeDraft, setTimeDraft] = useState({ base: timeText, text: timeText });
  const timeInputText = timeDraft.base === timeText ? timeDraft.text : timeText;

  const handleClose = () => {
    setOpen(false);
    setTimePanelOpen(false);
    setTimePanelSide(null);
    onOpenChange?.(false);
  };

  const handleToggle = () => {
    if (disabled) return;
    if (open) {
      handleClose();
      return;
    }
    if (range) {
      const selected = rangeValue.selected;
      setPendingStart(selected?.[0] ?? null);
      setPendingEnd(selected?.[1] ?? null);
      setHoverDate(null);
      setViewDate(selected?.[0] ?? new Date());
    } else {
      setViewDate(single.selected ?? new Date());
      setTimePanelOpen(false);
    }
    setTimePanelSide(null);
    setOpen(true);
    onOpenChange?.(true);
  };

  const handleDateSelect = (date: Date) => {
    const d = new Date(date);
    d.setHours(hour, minute, second);
    single.applyChange(d);
  };

  const handleTimeSelect = (h: number, m: number, s: number) => {
    const base = single.selected ?? new Date();
    const d = new Date(base);
    d.setHours(h, m, s);
    single.applyChange(d);
  };

  const handleTimeInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const text = event.target.value;
    setTimeDraft({ base: timeText, text });

    const matched = /^\s*(\d{1,2}):(\d{1,2}):(\d{1,2})\s*$/.exec(text);
    if (!matched) return;

    handleTimeSelect(
      clamp(parseInt(matched[1], 10), 0, 23),
      clamp(parseInt(matched[2], 10), 0, 59),
      clamp(parseInt(matched[3], 10), 0, 59)
    );
  };

  const handlePresetSelect = (date: Date) => {
    single.applyChange(date);
    setViewDate(date);
    handleClose();
  };

  const handleNow = () => {
    single.applyChange(new Date());
    handleClose();
  };

  const handleClear = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (range) {
      rangeValue.applyChange(null);
    } else {
      single.applyChange(null);
    }
  };

  const toggleTimePanel = (event: React.MouseEvent) => {
    event.stopPropagation();
    setTimePanelOpen((o) => !o);
  };

  // ============ 范围选择 ============

  const handleRangeSelect = (date: Date) => {
    if (!pendingStart || pendingEnd) {
      setPendingStart(atStartOfDay(date));
      setPendingEnd(null);
      setHoverDate(null);
      return;
    }
    const next: DateRange =
      date < pendingStart ? [atStartOfDay(date), atEndOfDay(pendingStart)] : [pendingStart, atEndOfDay(date)];
    setPendingStart(next[0]);
    setPendingEnd(next[1]);
  };

  const handleRangePresetSelect = (date: Date) => {
    if (!pendingStart || pendingEnd) {
      setPendingStart(atStartOfDay(date));
      setPendingEnd(null);
      setViewDate(date);
      return;
    }
    const next: DateRange =
      date < pendingStart ? [atStartOfDay(date), atEndOfDay(pendingStart)] : [pendingStart, atEndOfDay(date)];
    setPendingStart(next[0]);
    setPendingEnd(next[1]);
    setViewDate(next[0]);
  };

  const updateRangeTime = (side: 'start' | 'end', h: number, m: number, s: number) => {
    if (side === 'start' && pendingStart) {
      const nextStart = new Date(pendingStart);
      nextStart.setHours(h, m, s);
      setPendingStart(nextStart);
      if (pendingEnd && nextStart > pendingEnd) {
        setPendingEnd(nextStart);
      }
      return;
    }
    if (side === 'end' && pendingEnd) {
      const nextEnd = new Date(pendingEnd);
      nextEnd.setHours(h, m, s);
      setPendingEnd(nextEnd);
      if (pendingStart && nextEnd < pendingStart) {
        setPendingStart(nextEnd);
      }
    }
  };

  const handleRangeTimeInputChange = (
    side: 'start' | 'end',
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const text = event.target.value;
    if (side === 'start') {
      setStartTimeDraft({ base: startTimeText, text });
    } else {
      setEndTimeDraft({ base: endTimeText, text });
    }

    const matched = /^\s*(\d{1,2}):(\d{1,2}):(\d{1,2})\s*$/.exec(text);
    if (!matched) return;

    updateRangeTime(
      side,
      clamp(parseInt(matched[1], 10), 0, 23),
      clamp(parseInt(matched[2], 10), 0, 59),
      clamp(parseInt(matched[3], 10), 0, 59)
    );
  };

  const handleRangeConfirm = () => {
    if (!pendingStart && !pendingEnd) {
      handleClose();
      return;
    }
    if (pendingStart && pendingEnd) {
      rangeValue.applyChange(pendingStart <= pendingEnd ? [pendingStart, pendingEnd] : [pendingEnd, pendingStart]);
    } else {
      const only = (pendingStart ?? pendingEnd) as Date;
      rangeValue.applyChange([only, only]);
    }
    handleClose();
  };

  const renderRangeTimeField = (side: 'start' | 'end') => {
    const value = side === 'start' ? pendingStart : pendingEnd;
    const text = side === 'start' ? startTimeInput : endTimeInput;
    const timeValue = value ?? pendingStart ?? pendingEnd ?? new Date();
    return (
      <div className="zdy-picker-range-time-field">
        <span className="zdy-picker-range-time-field-label">{side === 'start' ? '开始' : '结束'}</span>
        <div className="zdy-picker-datetime-time-box">
          <input
            className="zdy-picker-datetime-time-input"
            value={text}
            placeholder="HH:mm:ss"
            disabled={!value}
            onChange={(event) => handleRangeTimeInputChange(side, event)}
            onClick={(event) => event.stopPropagation()}
          />
          <span
            className="zdy-picker-datetime-time-icon"
            onClick={(event) => {
              event.stopPropagation();
              setTimePanelSide(timePanelSide === side ? null : side);
            }}
          >
            <Icon type="clock" size={12} />
          </span>
          {timePanelSide === side && value && (
            <div className="zdy-picker-datetime-time-popover" onClick={(event) => event.stopPropagation()}>
              <TimePanel
                hour={timeValue.getHours()}
                minute={timeValue.getMinutes()}
                second={timeValue.getSeconds()}
                onSelect={(h, m, s) => updateRangeTime(side, h, m, s)}
              />
            </div>
          )}
        </div>
      </div>
    );
  };

  const startPlaceholder = Array.isArray(placeholder)
    ? placeholder[0]
    : placeholder ?? (range ? '开始日期时间' : '请选择日期时间');
  const endPlaceholder = Array.isArray(placeholder) ? placeholder[1] : '结束日期时间';

  return (
    <>
      <PickerTrigger
        wrapperRef={wrapperRef}
        inputText={range ? rangeValue.inputText : single.inputText}
        placeholder={startPlaceholder}
        disabled={disabled}
        open={open}
        size={size}
        allowClear={allowClear}
        clearable={range ? !!rangeValue.selected : !!single.selected}
        icon={<Icon type="calendar" size={14} />}
        onToggle={handleToggle}
        onClear={handleClear}
        onInputChange={range ? rangeValue.handleInputChange(0) : single.handleInputChange}
        endInputText={range ? rangeValue.endInputText : undefined}
        endPlaceholder={range ? endPlaceholder : undefined}
        onEndInputChange={range ? rangeValue.handleInputChange(1) : undefined}
        className={className}
        style={style}
      />
      <PickerDropdown
        open={open}
        anchorRef={wrapperRef}
        onClose={handleClose}
        panelHeight={showTime ? (range ? 400 : 340) : range ? 340 : 320}
        minWidth={range ? RANGE_PANEL_MIN_WIDTH : PANEL_MIN_WIDTH}
        extraWidth={hasPresets ? PRESET_SIDEBAR_WIDTH : 0}
        className="zdy-picker-dropdown--datetime"
      >
        <div className="zdy-picker-content">
          {hasPresets && (
            <PickerPresets
              presets={presets}
              selected={range ? pendingStart : single.selected}
              isDisabled={disabledDate}
              isActive={isSameDateTime}
              onSelect={range ? handleRangePresetSelect : handlePresetSelect}
            />
          )}
          {range ? (
            <div className="zdy-picker-datetime-wrapper">
              <DateRangePanel
                viewDate={viewDate}
                start={pendingStart}
                end={pendingEnd}
                hoverDate={hoverDate}
                disabledDate={disabledDate}
                onSelect={handleRangeSelect}
                onViewDateChange={setViewDate}
                onHover={setHoverDate}
              />
              {showTime && (
                <div className="zdy-picker-range-timebar">
                  {renderRangeTimeField('start')}
                  {renderRangeTimeField('end')}
                </div>
              )}
              <div className="zdy-picker-panel-footer">
                <button className="zdy-picker-footer-btn" onClick={handleClose}>
                  取消
                </button>
                <button
                  className="zdy-picker-footer-btn zdy-picker-footer-btn--primary"
                  onClick={handleRangeConfirm}
                >
                  确定
                </button>
              </div>
            </div>
          ) : (
            <div className="zdy-picker-datetime-wrapper">
              {showTime && (
                <div className="zdy-picker-datetime-timebar">
                  <span className="zdy-picker-datetime-time-label">选择时间</span>
                  <div className="zdy-picker-datetime-time-box">
                    <input
                      className="zdy-picker-datetime-time-input"
                      value={timeInputText}
                      onChange={handleTimeInputChange}
                      onClick={(event) => event.stopPropagation()}
                    />
                    <span className="zdy-picker-datetime-time-icon" onClick={toggleTimePanel}>
                      <Icon type="clock" size={12} />
                    </span>
                    {timePanelOpen && (
                      <div
                        className="zdy-picker-datetime-time-popover"
                        onClick={(event) => event.stopPropagation()}
                      >
                        <TimePanel
                          hour={hour}
                          minute={minute}
                          second={second}
                          onSelect={handleTimeSelect}
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}
              <DatePanel
                viewDate={viewDate}
                selectedDate={single.selected}
                disabledDate={disabledDate}
                showToday={false}
                onSelect={handleDateSelect}
                onViewDateChange={setViewDate}
              />
              <div className="zdy-picker-panel-footer">
                <button className="zdy-picker-footer-btn" onClick={handleNow}>
                  此刻
                </button>
                <button
                  className="zdy-picker-footer-btn zdy-picker-footer-btn--primary"
                  onClick={handleClose}
                >
                  确定
                </button>
              </div>
            </div>
          )}
        </div>
      </PickerDropdown>
    </>
  );
};

export default DateTimePicker;
