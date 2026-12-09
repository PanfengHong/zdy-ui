import React, { useRef, useState } from 'react';
import type { TimePickerProps } from './types';
import type { DateRange } from '../../internal/Picker/types';
import TimePanel from './TimePanel';
import Icon from '../Icon';
import PickerTrigger from '../../internal/Picker/PickerTrigger';
import PickerDropdown from '../../internal/Picker/PickerDropdown';
import PickerPresets from '../../internal/Picker/PickerPresets';
import { usePickerValue } from '../../internal/Picker/usePickerValue';
import { useRangeValue } from '../../internal/Picker/useRangeValue';
import '../../../styles/picker.less';

const DEFAULT_FORMAT = 'HH:mm:ss';
const PANEL_HEIGHT = 280;
const PANEL_MIN_WIDTH = 200;
const RANGE_PANEL_MIN_WIDTH = 440;
const PRESET_SIDEBAR_WIDTH = 112;

const isSameTime = (a: Date, b: Date) =>
  a.getHours() === b.getHours() &&
  a.getMinutes() === b.getMinutes() &&
  a.getSeconds() === b.getSeconds();

const TimePicker: React.FC<TimePickerProps> = ({
  range = false,
  value: valueProp,
  defaultValue,
  format = DEFAULT_FORMAT,
  placeholder,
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

  const single = usePickerValue({
    value: range ? undefined : (valueProp as Date | null | undefined),
    defaultValue: range ? undefined : (defaultValue as Date | null | undefined),
    format,
    onChange: range ? undefined : (onChange as ((date: Date | null) => void) | undefined),
  });

  const rangeValue = useRangeValue({
    value: range ? valueProp : undefined,
    defaultValue: range ? defaultValue : undefined,
    format,
    onChange: range ? (onChange as ((value: Date | DateRange | null) => void) | undefined) : undefined,
  });

  // 范围草稿：面板打开时以已选值为基准，未选时以当前时刻为基准
  const [draft, setDraft] = useState<DateRange | null>(null);
  const [activeSide, setActiveSide] = useState<0 | 1>(0);

  const hour = single.selected?.getHours() ?? 0;
  const minute = single.selected?.getMinutes() ?? 0;
  const second = single.selected?.getSeconds() ?? 0;
  const hasPresets = presets.length > 0;

  const draftStart = draft?.[0] ?? new Date();
  const draftEnd = draft?.[1] ?? new Date();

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
      const now = new Date();
      setDraft(rangeValue.selected ?? [now, now]);
      setActiveSide(0);
    }
    setOpen(true);
    onOpenChange?.(true);
  };

  const handleSelect = (h: number, m: number, s: number) => {
    const base = single.selected ?? new Date();
    single.applyChange(new Date(base.getFullYear(), base.getMonth(), base.getDate(), h, m, s));
  };

  const handleRangeSelect = (side: 0 | 1, h: number, m: number, s: number) => {
    const base = side === 0 ? draftStart : draftEnd;
    const nextDate = new Date(base.getFullYear(), base.getMonth(), base.getDate(), h, m, s);
    let next: DateRange = side === 0 ? [nextDate, draftEnd] : [draftStart, nextDate];
    // 起点晚于终点时收敛为同一时刻，避免出现反向区间
    if (next[0] > next[1]) {
      next = [nextDate, nextDate];
    }
    setDraft(next);
    setActiveSide(side);
    rangeValue.applyChange(next);
  };

  const handlePresetSelect = (date: Date) => {
    single.applyChange(date);
    handleClose();
  };

  const handleRangePresetSelect = (date: Date) => {
    handleRangeSelect(activeSide, date.getHours(), date.getMinutes(), date.getSeconds());
  };

  const handleNow = () => {
    if (range) {
      const now = new Date();
      const next: DateRange = [now, now];
      setDraft(next);
      rangeValue.applyChange(next);
    } else {
      single.applyChange(new Date());
    }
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

  const isPresetDisabled = (date: Date) => {
    const h = date.getHours();
    const m = date.getMinutes();
    const s = date.getSeconds();
    if (disabledHours?.().includes(h)) return true;
    if (disabledMinutes?.(h).includes(m)) return true;
    if (disabledSeconds?.(h, m).includes(s)) return true;
    return false;
  };

  const startPlaceholder = Array.isArray(placeholder)
    ? placeholder[0]
    : placeholder ?? (range ? '开始时间' : '请选择时间');
  const endPlaceholder = Array.isArray(placeholder) ? placeholder[1] : '结束时间';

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
        icon={<Icon type="clock" size={14} />}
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
        panelHeight={range ? 320 : PANEL_HEIGHT}
        minWidth={range ? RANGE_PANEL_MIN_WIDTH : PANEL_MIN_WIDTH}
        extraWidth={hasPresets ? PRESET_SIDEBAR_WIDTH : 0}
      >
        <div className="zdy-picker-content">
          {hasPresets && (
            <PickerPresets
              presets={presets}
              selected={range ? (activeSide === 0 ? draftStart : draftEnd) : single.selected}
              isDisabled={isPresetDisabled}
              isActive={isSameTime}
              onSelect={range ? handleRangePresetSelect : handlePresetSelect}
            />
          )}
          <div className="zdy-picker-panel-column">
            {range ? (
              <div className="zdy-picker-range-time-panels">
                {([0, 1] as const).map((side) => (
                  <div className="zdy-picker-range-time-side" key={side}>
                    <div className="zdy-picker-range-side-title">
                      {side === 0 ? '开始时间' : '结束时间'}
                    </div>
                    <TimePanel
                      hour={(side === 0 ? draftStart : draftEnd).getHours()}
                      minute={(side === 0 ? draftStart : draftEnd).getMinutes()}
                      second={(side === 0 ? draftStart : draftEnd).getSeconds()}
                      hourStep={hourStep}
                      minuteStep={minuteStep}
                      secondStep={secondStep}
                      use12Hours={use12Hours}
                      hideDisabledOptions={hideDisabledOptions}
                      disabledHours={disabledHours}
                      disabledMinutes={disabledMinutes}
                      disabledSeconds={disabledSeconds}
                      onSelect={(h, m, s) => handleRangeSelect(side, h, m, s)}
                    />
                  </div>
                ))}
              </div>
            ) : (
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
            )}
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
