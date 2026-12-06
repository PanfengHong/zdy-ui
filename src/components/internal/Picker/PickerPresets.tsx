import classNames from 'classnames';
import { isSameDay } from '../../../utils/picker-utils';
import type { PickerPreset } from './types';

export interface PickerPresetsProps {
  presets: PickerPreset[];
  selected?: Date | null;
  /** 判断预设值是否禁用，例如命中 disabledDate。 */
  isDisabled?: (date: Date) => boolean;
  /** 判断预设值是否为当前选中态，默认按同一天比较。 */
  isActive?: (date: Date, selected: Date) => boolean;
  onSelect: (date: Date) => void;
}

/**
 * 日期 / 时间选择器共用的快捷选项侧栏。
 */
const PickerPresets = ({ presets, selected, isDisabled, isActive, onSelect }: PickerPresetsProps) => {
  const resolved = presets.map((preset, index) => ({
    key: `${preset.label}-${index}`,
    label: preset.label,
    date: typeof preset.value === 'function' ? preset.value() : preset.value,
  }));

  return (
    <div className="zdy-picker-presets">
      {resolved.map((preset) => {
        const disabled = isDisabled?.(preset.date) ?? false;
        const active = selected ? (isActive ? isActive(preset.date, selected) : isSameDay(preset.date, selected)) : false;

        return (
          <button
            key={preset.key}
            type="button"
            className={classNames('zdy-picker-preset', {
              'zdy-picker-preset--active': active,
            })}
            disabled={disabled}
            onClick={() => !disabled && onSelect(preset.date)}
          >
            {preset.label}
          </button>
        );
      })}
    </div>
  );
};

export default PickerPresets;
