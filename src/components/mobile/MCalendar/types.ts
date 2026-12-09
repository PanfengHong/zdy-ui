import React from 'react';
import type { BaseComponentProps } from '../../../types';
import type { DateRangeDraft } from '../../internal/Picker/types';

export type MCalendarMode = 'month' | 'year';

export interface MCalendarProps extends BaseComponentProps {
  value?: Date;
  defaultValue?: Date;
  mode?: MCalendarMode;
  defaultMode?: MCalendarMode;
  /** 是否为范围选择（由父级维护范围值） */
  range?: boolean;
  /** 范围高亮值，选择过程中起止可为空 */
  rangeValue?: DateRangeDraft | null;
  disabledDate?: (date: Date) => boolean;
  dateCellRender?: (date: Date) => React.ReactNode;
  monthCellRender?: (date: Date) => React.ReactNode;
  headerRender?: (date: Date, mode: MCalendarMode) => React.ReactNode;
  onChange?: (date: Date, mode: MCalendarMode) => void;
  onPanelChange?: (date: Date, mode: MCalendarMode) => void;
  onSelect?: (date: Date) => void;
}
