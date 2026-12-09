export interface PickerPreset {
  label: string;
  value: Date | (() => Date);
}

/** 范围值：起止日期（闭区间） */
export type DateRange = [Date, Date];

/** 范围草稿：选择过程中起止日期可能为空 */
export type DateRangeDraft = [Date | null, Date | null];
