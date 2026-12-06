import React, { useRef, useState } from 'react';
import type { TimePickerProps } from './types';
import TimePanel from './TimePanel';
import Icon from '../Icon';
import PickerTrigger from '../../internal/Picker/PickerTrigger';
import PickerDropdown from '../../internal/Picker/PickerDropdown';
import PickerPresets from '../../internal/Picker/PickerPresets';
import { usePickerValue } from '../../internal/Picker/usePickerValue';
import '../../../styles/picker.less';

const DEFAULT_FORMAT = 'HH:mm:ss';
const PANEL_HEIGHT = 280;
const PANEL_MIN_WIDTH = 200;
const PRESET_SIDEBAR_WIDTH = 112;

const isSameTime = (a: Date, b: Date) =>
  a.getHours() === b.getHours() &&
  a.getMinutes() === b.getMinutes() &&
  a.getSeconds() === b.getSeconds();

const TimePicker: React.FC<TimePickerProps> = ({
  value: valueProp,
  defaultValue,
  format = DEFAULT_FORMAT,
  placeholder = '请选择时间',
  disabled = false,
  allowClear = true,
  size = 'medium',
  hourStep = 1,
  minuteStep = 1,
  secondStep = 1,
  use12Hours = false,
  hideDisabledOptions = false,
  disabledHours,
  disabledMinutes,
  disabledSeconds,
  presets = [],
  onChange,
  onOpenChange,
  className = '',
  style,
}) => {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const { selected, inputText, applyChange, handleInputChange } = usePickerValue({
    value: valueProp,
    defaultValue,
    format,
    onChange,
  });

  const hour = selected?.getHours() ?? 0;
  const minute = selected?.getMinutes() ?? 0;
  const second = selected?.getSeconds() ?? 0;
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
    setOpen(true);
    onOpenChange?.(true);
  };

  const handleSelect = (h: number, m: number, s: number) => {
    const base = selected ?? new Date();
    applyChange(new Date(base.getFullYear(), base.getMonth(), base.getDate(), h, m, s));
  };

  const handlePresetSelect = (date: Date) => {
    applyChange(date);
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

  const isPresetDisabled = (date: Date) => {
    const h = date.getHours();
    const m = date.getMinutes();
    const s = date.getSeconds();
    if (disabledHours?.().includes(h)) return true;
    if (disabledMinutes?.(h).includes(m)) return true;
    if (disabledSeconds?.(h, m).includes(s)) return true;
    return false;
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
        icon={<Icon type="clock" size={14} />}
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
              isDisabled={isPresetDisabled}
              isActive={isSameTime}
              onSelect={handlePresetSelect}
            />
          )}
          <div className="zdy-picker-panel-column">
            <TimePanel
              hour={hour}
              minute={minute}
              second={second}
              hourStep={hourStep}
              minuteStep={minuteStep}
              secondStep={secondStep}
              use12Hours={use12Hours}
              hideDisabledOptions={hideDisabledOptions}
              disabledHours={disabledHours}
              disabledMinutes={disabledMinutes}
              disabledSeconds={disabledSeconds}
              onSelect={handleSelect}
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

export default TimePicker;
