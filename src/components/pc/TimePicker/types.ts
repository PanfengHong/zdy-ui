import type { BaseComponentProps, SizeType } from '../../../types';
import type { DateRange, PickerPreset } from '../../internal/Picker/types';

export interface TimePickerProps extends BaseComponentProps {
  /** 是否为范围选择 */
  range?: boolean;
  value?: Date | DateRange | null;
  defaultValue?: Date | DateRange | null;
  format?: string;
  /** 范围模式下可传入 [开始占位, 结束占位] */
  placeholder?: string | [string, string];
  disabled?: boolean;
  allowClear?: boolean;
  size?: SizeType;
  hourStep?: number;
  minuteStep?: number;
  secondStep?: number;
  use12Hours?: boolean;
  hideDisabledOptions?: boolean;
  disabledHours?: () => number[];
  disabledMinutes?: (selectedHour: number) => number[];
  disabledSeconds?: (selectedHour: number, selectedMinute: number) => number[];
  presets?: PickerPreset[];
  onChange?: (value: Date | DateRange | null) => void;
  onOpenChange?: (open: boolean) => void;
}
