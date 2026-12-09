import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';
import type { DateRange } from '../../internal/Picker/types';

export type MDateTimePickerMode = 'picker' | 'calendar';

export interface MDateTimePickerProps extends BaseComponentProps {
  /** 是否为范围选择 */
  range?: boolean;
  value?: Date | DateRange | null;
  defaultValue?: Date | DateRange | null;
  format?: string;
  placeholder?: string | [string, string];
  disabled?: boolean;
  disabledDate?: (date: Date) => boolean;
  showTime?: boolean;
  allowClear?: boolean;
  mode?: MDateTimePickerMode;
  defaultMode?: MDateTimePickerMode;
  onModeChange?: (mode: MDateTimePickerMode) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onChange?: (value: Date | DateRange | null) => void;
  title?: ReactNode;
  inline?: boolean;
  closeOnMaskClick?: boolean;
}
