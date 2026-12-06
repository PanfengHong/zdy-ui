import { useCallback, useState } from 'react';
import type { ChangeEvent } from 'react';
import { formatDate, parseDate } from '../../../utils/picker-utils';

export interface UsePickerValueOptions {
  value?: Date | null;
  defaultValue?: Date | null;
  format: string;
  onChange?: (date: Date | null) => void;
  /** 输入框手动解析出合法日期时回调，用于同步日历视图月份。 */
  onInputParsed?: (date: Date) => void;
}

/**
 * 日期 / 时间选择器共用的值管理：
 * 受控与非受控、输入框草稿、外部值格式化、手动输入解析。
 */
export function usePickerValue({
  value,
  defaultValue,
  format,
  onChange,
  onInputParsed,
}: UsePickerValueOptions) {
  const [internalValue, setInternalValue] = useState<Date | null>(defaultValue ?? null);
  const isControlled = value !== undefined;
  const selected = isControlled ? (value ?? null) : internalValue;
  const formatted = formatDate(selected, format);

  // 草稿记录生成时的格式化基准：外部值变化后直接派生新值，避免 effect 同步。
  const [draft, setDraft] = useState({ base: formatted, text: formatted });
  const inputText = draft.base === formatted ? draft.text : formatted;

  const applyChange = useCallback(
    (date: Date | null) => {
      if (!isControlled) {
        setInternalValue(date);
      }
      onChange?.(date);
    },
    [isControlled, onChange]
  );

  const handleInputChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const text = event.target.value;
      setDraft({ base: formatted, text });

      const parsed = parseDate(text, format);
      if (!parsed) return;

      if (!isControlled) {
        setInternalValue(parsed);
      }
      onInputParsed?.(parsed);
      onChange?.(parsed);
    },
    [format, formatted, isControlled, onChange, onInputParsed]
  );

  return {
    selected,
    isControlled,
    inputText,
    applyChange,
    handleInputChange,
  };
}
