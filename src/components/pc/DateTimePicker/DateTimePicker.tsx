import React, { useRef, useState } from 'react';
import type { DateTimePickerProps } from './types';
import { DatePanel } from '../DatePicker';
import { TimePanel } from '../TimePicker';
import Icon from '../Icon';
import PickerTrigger from '../../internal/Picker/PickerTrigger';
import PickerDropdown from '../../internal/Picker/PickerDropdown';
import PickerPresets from '../../internal/Picker/PickerPresets';
import { usePickerValue } from '../../internal/Picker/usePickerValue';
import { isSameDay, pad } from '../../../utils/picker-utils';
import '../../../styles/picker.less';

const DEFAULT_FORMAT = 'YYYY-MM-DD HH:mm:ss';
const PANEL_MIN_WIDTH = 420;
const PRESET_SIDEBAR_WIDTH = 112;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

const isSameDateTime = (a: Date, b: Date) =>
  isSameDay(a, b) &&
  a.getHours() === b.getHours() &&
  a.getMinutes() === b.getMinutes() &&
  a.getSeconds() === b.getSeconds();

const DateTimePicker: React.FC<DateTimePickerProps> = ({
  value: valueProp,
  defaultValue,
  format = DEFAULT_FORMAT,
  placeholder = '请选择日期时间',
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
  const [viewDate, setViewDate] = useState<Date>(() => valueProp ?? defaultValue ?? new Date());
  const [timePanelOpen, setTimePanelOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const timeBoxRef = useRef<HTMLDivElement>(null);

  const { selected, inputText, applyChange, handleInputChange } = usePickerValue({
    value: valueProp,
    defaultValue,
    format,
    onChange,
    onInputParsed: setViewDate,
  });

  const hour = selected?.getHours() ?? 0;
  const minute = selected?.getMinutes() ?? 0;
  const second = selected?.getSeconds() ?? 0;
  const hasPresets = presets.length > 0;

  // 时间条草稿：选中时间变化后直接派生新值，避免 effect 同步。
  const timeText = `${pad(hour)}:${pad(minute)}:${pad(second)}`;
  const [timeDraft, setTimeDraft] = useState({ base: timeText, text: timeText });
  const timeInputText = timeDraft.base === timeText ? timeDraft.text : timeText;

  const handleClose = () => {
    setOpen(false);
    setTimePanelOpen(false);
    onOpenChange?.(false);
  };

  const handleToggle = () => {
    if (disabled) return;
    if (open) {
      handleClose();
      return;
    }
    setViewDate(selected ?? new Date());
    setTimePanelOpen(false);
    setOpen(true);
    onOpenChange?.(true);
  };

  const handleDateSelect = (date: Date) => {
    const d = new Date(date);
    d.setHours(hour, minute, second);
    applyChange(d);
  };

  const handleTimeSelect = (h: number, m: number, s: number) => {
    const base = selected ?? new Date();
    const d = new Date(base);
    d.setHours(h, m, s);
    applyChange(d);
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
    applyChange(date);
    setViewDate(date);
    handleClose();
  };

  const handleNow = () => {
    applyChange(new Date());
    handleClose();
  };

  const handleClear = (event: React.MouseEvent) => {
    event.stopPropagation();
    applyChange(null);
  };

  const toggleTimePanel = (event: React.MouseEvent) => {
    event.stopPropagation();
    setTimePanelOpen((o) => !o);
  };

  return (
    <>
      <PickerTrigger
        wrapperRef={wrapperRef}
        inputText={inputText}
        placeholder={placeholder}
        disabled={disabled}
        open={open}
        size={size}
        allowClear={allowClear}
        clearable={!!selected}
        icon={<Icon type="calendar" size={14} />}
        onToggle={handleToggle}
        onClear={handleClear}
        onInputChange={handleInputChange}
        className={className}
        style={style}
      />
      <PickerDropdown
        open={open}
        anchorRef={wrapperRef}
        onClose={handleClose}
        panelHeight={showTime ? 340 : 320}
        minWidth={PANEL_MIN_WIDTH}
        extraWidth={hasPresets ? PRESET_SIDEBAR_WIDTH : 0}
        className="zdy-picker-dropdown--datetime"
      >
        <div className="zdy-picker-content">
          {hasPresets && (
            <PickerPresets
              presets={presets}
              selected={selected}
              isDisabled={disabledDate}
              isActive={isSameDateTime}
              onSelect={handlePresetSelect}
            />
          )}
          <div className="zdy-picker-datetime-wrapper">
            {showTime && (
              <div className="zdy-picker-datetime-timebar">
                <span className="zdy-picker-datetime-time-label">选择时间</span>
                <div className="zdy-picker-datetime-time-box" ref={timeBoxRef}>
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
              selectedDate={selected}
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
        </div>
      </PickerDropdown>
    </>
  );
};

export default DateTimePicker;
