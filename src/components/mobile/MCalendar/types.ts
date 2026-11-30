import React from 'react';
import type { BaseComponentProps } from '../../../types';

export type MCalendarMode = 'month' | 'year';

export interface MCalendarProps extends BaseComponentProps {
  value?: Date;
  defaultValue?: Date;
  mode?: MCalendarMode;
  defaultMode?: MCalendarMode;
  disabledDate?: (date: Date) => boolean;
  dateCellRender?: (date: Date) => React.ReactNode;
  monthCellRender?: (date: Date) => React.ReactNode;
  headerRender?: (date: Date, mode: MCalendarMode) => React.ReactNode;
  onChange?: (date: Date, mode: MCalendarMode) => void;
  onPanelChange?: (date: Date, mode: MCalendarMode) => void;
  onSelect?: (date: Date) => void;
}
