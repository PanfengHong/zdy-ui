import { useCallback, useState } from 'react';
import type { ChangeEvent } from 'react';
import { formatDate, parseDate } from '../../../utils/picker-utils';
import type { DateRange } from './types';

export interface UseRangeValueOptions {
  value?: Date | DateRange | null;
  defaultValue?: Date | DateRange | null;
  format: string;
  onChange?: (value: Date | DateRange | null) => void;
  /** 输入框手动解析出合法日期时回调，用于同步日历视图月份。 */
  onInputParsed?: (date: Date) => void;
}

const toRange = (value?: Date | DateRange | null): DateRange | null =>
  Array.isArray(value) ? value : null;

/**
 * 范围选择器共用的值管理：
 * 受控与非受控、起止输入框草稿、外部值格式化、手动输入解析。
 */
export function useRangeValue({
  value,
  defaultValue,
  format,
  onChange,
  onInputParsed,
}: UseRangeValueOptions) {
  const [internalValue, setInternalValue] = useState<DateRange | null>(() => toRange(defaultValue));
  const isControlled = value !== undefined;
  const selected = isControlled ? toRange(value) : internalValue;

  const startText = selected ? formatDate(selected[0], format) : '';
  const endText = selected ? formatDate(selected[1], format) : '';

  // 草稿记录生成时的格式化基准：外部值变化后直接派生新值，避免 effect 同步。
  const [draft, setDraft] = useState({
    base: [startText, endText] as [string, string],
    text: [startText, endText] as [string, string],
  });
  const sameDraft = draft.base[0] === startText && draft.base[1] === endText;
  const inputText = sameDraft ? draft.text[0] : startText;
  const endInputText = sameDraft ? draft.text[1] : endText;

  const applyChange = useCallback(
    (next: DateRange | null) => {
      if (!isControlled) {
        setInternalValue(next);
      }
      onChange?.(next);
    },
    [isControlled, onChange]
  );

  const handleInputChange = useCallback(
    (index: 0 | 1) => (event: ChangeEvent<HTMLInputElement>) => {
      const text = event.target.value;
      const nextText: [string, string] = [draft.text[0], draft.text[1]];
      nextText[index] = text;
      setDraft({ base: [startText, endText], text: nextText });

      const parsed = parseDate(text, format);
      if (!parsed) return;

      const base: DateRange = selected ?? [parsed, parsed];
      const next: DateRange = index === 0 ? [parsed, base[1]] : [base[0], parsed];
      applyChange(next);
      onInputParsed?.(parsed);
    },
    [applyChange, draft.text, endText, format, onInputParsed, selected, startText]
  );

  return {
    selected,
    isControlled,
    inputText,
    endInputText,
    applyChange,
    handleInputChange,
  };
}
