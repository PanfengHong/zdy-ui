import React, { useRef, useState } from 'react';
import type { DatePickerProps } from './types';
import type { DateRange } from '../../internal/Picker/types';
import DatePanel from './DatePanel';
import DateRangePanel from '../../internal/Picker/DateRangePanel';
import Icon from '../Icon';
import PickerTrigger from '../../internal/Picker/PickerTrigger';
import PickerDropdown from '../../internal/Picker/PickerDropdown';
import PickerPresets from '../../internal/Picker/PickerPresets';
import { usePickerValue } from '../../internal/Picker/usePickerValue';
import { useRangeValue } from '../../internal/Picker/useRangeValue';
import '../../../styles/picker.less';

const DEFAULT_FORMAT = 'YYYY-MM-DD';
const PANEL_HEIGHT = 320;
const PANEL_MIN_WIDTH = 260;
const RANGE_PANEL_MIN_WIDTH = 560;
const PRESET_SIDEBAR_WIDTH = 112;

const DatePicker: React.FC<DatePickerProps> = ({
  range = false,
  value: valueProp,
  defaultValue,
  format = DEFAULT_FORMAT,
  placeholder,
  disabled = false,
  disabledDate,
  allowClear = true,
  size = 'medium',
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

  // 范围选择中的草稿：第一次点击确定起点，第二次点击确定终点并提交
  const [pendingStart, setPendingStart] = useState<Date | null>(null);
  const [pendingEnd, setPendingEnd] = useState<Date | null>(null);
  const [hoverDate, setHoverDate] = useState<Date | null>(null);

  const hasPresets = presets.length > 0;

  const handleClose = () => {
    setOpen(false);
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
    }
    setOpen(true);
    onOpenChange?.(true);
  };

  const handleSelect = (date: Date) => {
    single.applyChange(date);
    handleClose();
  };

  const handleRangeSelect = (date: Date) => {
    if (!pendingStart || pendingEnd) {
      setPendingStart(date);
      setPendingEnd(null);
      setHoverDate(null);
      return;
    }
    const next: DateRange = date < pendingStart ? [date, pendingStart] : [pendingStart, date];
    rangeValue.applyChange(next);
    setPendingStart(next[0]);
    setPendingEnd(next[1]);
    handleClose();
  };

  const handleRangePresetSelect = (date: Date) => {
    if (!pendingStart) {
      setPendingStart(date);
      setPendingEnd(null);
      setViewDate(date);
      return;
    }
    if (!pendingEnd) {
      const next: DateRange = date < pendingStart ? [date, pendingStart] : [pendingStart, date];
      rangeValue.applyChange(next);
      setPendingStart(next[0]);
      setPendingEnd(next[1]);
      handleClose();
      return;
    }
    // 已有完整范围时，以预设日期作为新的起点重新选择
    setPendingStart(date);
    setPendingEnd(null);
    setViewDate(date);
  };

  const handleClear = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (range) {
      rangeValue.applyChange(null);
    } else {
      single.applyChange(null);
    }
  };

  const startPlaceholder = Array.isArray(placeholder)
    ? placeholder[0]
    : placeholder ?? (range ? '开始日期' : '请选择日期');
  const endPlaceholder = Array.isArray(placeholder) ? placeholder[1] : '结束日期';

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
        panelHeight={PANEL_HEIGHT}
        minWidth={range ? RANGE_PANEL_MIN_WIDTH : PANEL_MIN_WIDTH}
        extraWidth={hasPresets ? PRESET_SIDEBAR_WIDTH : 0}
      >
        <div className="zdy-picker-content">
          {hasPresets && (
            <PickerPresets
              presets={presets}
              selected={range ? pendingStart : single.selected}
              isDisabled={disabledDate}
              onSelect={range ? handleRangePresetSelect : handleSelect}
            />
          )}
          {range ? (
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
          ) : (
            <DatePanel
              viewDate={viewDate}
              selectedDate={single.selected}
              disabledDate={disabledDate}
              onSelect={handleSelect}
              onViewDateChange={setViewDate}
            />
          )}
        </div>
      </PickerDropdown>
    </>
  );
};

export default DatePicker;
