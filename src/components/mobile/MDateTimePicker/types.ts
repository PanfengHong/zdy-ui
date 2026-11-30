import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type MDateTimePickerMode = 'picker' | 'calendar';

export interface MDateTimePickerProps extends BaseComponentProps {
  value?: Date | null;
  defaultValue?: Date | null;
  format?: string;
  placeholder?: string;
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
  onChange?: (date: Date | null) => void;
  title?: ReactNode;
  inline?: boolean;
  closeOnMaskClick?: boolean;
}
