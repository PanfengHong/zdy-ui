import React, { useRef, useState } from 'react';
import type { DatePickerProps } from './types';
import DatePanel from './DatePanel';
import Icon from '../Icon';
import PickerTrigger from '../../internal/Picker/PickerTrigger';
import PickerDropdown from '../../internal/Picker/PickerDropdown';
import PickerPresets from '../../internal/Picker/PickerPresets';
import { usePickerValue } from '../../internal/Picker/usePickerValue';
import '../../../styles/picker.less';

const DEFAULT_FORMAT = 'YYYY-MM-DD';
const PANEL_HEIGHT = 320;
const PANEL_MIN_WIDTH = 260;
const PRESET_SIDEBAR_WIDTH = 112;

const DatePicker: React.FC<DatePickerProps> = ({
  value: valueProp,
  defaultValue,
  format = DEFAULT_FORMAT,
  placeholder = '请选择日期',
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
  const [viewDate, setViewDate] = useState<Date>(() => valueProp ?? defaultValue ?? new Date());
  const wrapperRef = useRef<HTMLDivElement>(null);

  const { selected, inputText, applyChange, handleInputChange } = usePickerValue({
    value: valueProp,
    defaultValue,
    format,
    onChange,
    onInputParsed: setViewDate,
  });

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
    setViewDate(selected ?? new Date());
    setOpen(true);
    onOpenChange?.(true);
  };

  const handleSelect = (date: Date) => {
    applyChange(date);
    handleClose();
  };

  const handleClear = (event: React.MouseEvent) => {
    event.stopPropagation();
    applyChange(null);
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
        panelHeight={PANEL_HEIGHT}
        minWidth={PANEL_MIN_WIDTH}
        extraWidth={hasPresets ? PRESET_SIDEBAR_WIDTH : 0}
      >
        <div className="zdy-picker-content">
          {hasPresets && (
            <PickerPresets
              presets={presets}
              selected={selected}
              isDisabled={disabledDate}
              onSelect={handleSelect}
            />
          )}
          <DatePanel
            viewDate={viewDate}
            selectedDate={selected}
            disabledDate={disabledDate}
            onSelect={handleSelect}
            onViewDateChange={setViewDate}
          />
        </div>
      </PickerDropdown>
    </>
  );
};

export default DatePicker;
