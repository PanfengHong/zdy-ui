import { useCallback, useState } from 'react';
import type { ChangeEvent, KeyboardEvent } from 'react';
import type { InputNumberLogicOptions, InputNumberValue } from './types';

// 消除 0.1 + 0.2 这类浮点误差
const toSafeNumber = (value: number) => Number(value.toPrecision(12));

/**
 * PC 与移动端数值输入框共用的逻辑：
 * 受控/非受控、输入草稿、区间钳制、步进、精度与键盘操作。
 */
export function useInputNumber({
  value,
  defaultValue = null,
  min = Number.NEGATIVE_INFINITY,
  max = Number.POSITIVE_INFINITY,
  step = 1,
  precision,
  disabled = false,
  readOnly = false,
  formatter,
  parser,
  onChange,
}: InputNumberLogicOptions) {
  const isControlled = value !== undefined;
  const [innerValue, setInnerValue] = useState<number | null>(defaultValue ?? null);
  const currentValue: InputNumberValue = isControlled ? (value ?? null) : innerValue;

  const formatValue = useCallback(
    (val: number | null) => {
      if (val === null || !Number.isFinite(val)) return '';
      if (formatter) return formatter(val);
      if (precision !== undefined) return val.toFixed(precision);
      return String(val);
    },
    [formatter, precision]
  );

  // 草稿记录生成时的格式化基准：外部值变化后直接派生新值，避免 effect 同步
  const formatted = formatValue(currentValue);
  const [draft, setDraft] = useState({ base: formatted, text: formatted });
  const text = draft.base === formatted ? draft.text : formatted;

  const normalize = useCallback(
    (val: number) => {
      let next = toSafeNumber(val);
      if (precision !== undefined) {
        next = Number(next.toFixed(precision));
      }
      return next;
    },
    [precision]
  );

  const clamp = useCallback(
    (val: number) => Math.min(max, Math.max(min, val)),
    [min, max]
  );

  const commit = useCallback(
    (next: InputNumberValue) => {
      if (!isControlled) {
        setInnerValue(next);
      }
      onChange?.(next);
    },
    [isControlled, onChange]
  );

  const parseText = useCallback(
    (raw: string): number | null => {
      const trimmed = raw.trim();
      if (!trimmed) return null;
      const parsed = parser ? parser(trimmed) : Number(trimmed);
      return Number.isFinite(parsed) ? parsed : null;
    },
    [parser]
  );

  // 只保留数字、负号与一个小数点，并按 precision 限制小数位
  const sanitize = useCallback(
    (raw: string) => {
      let next = raw.replace(/[^\d.-]/g, '');
      const negative = next.startsWith('-');
      next = next.replace(/-/g, '');

      const dotIndex = next.indexOf('.');
      if (dotIndex >= 0) {
        next = `${next.slice(0, dotIndex + 1)}${next.slice(dotIndex + 1).replace(/\./g, '')}`;
      }

      if (precision !== undefined) {
        if (precision <= 0) {
          next = next.split('.')[0];
        } else if (next.includes('.')) {
          const [intPart, decPart = ''] = next.split('.');
          next = `${intPart}.${decPart.slice(0, precision)}`;
        }
      }

      return negative ? `-${next}` : next;
    },
    [precision]
  );

  const commitText = useCallback(
    (raw: string) => {
      const parsed = parseText(raw);
      if (parsed === null) {
        // 输入为空或非法，回退到当前值
        setDraft({ base: formatted, text: formatted });
        return;
      }
      const next = normalize(clamp(parsed));
      commit(next);
      setDraft({ base: formatted, text: formatValue(next) });
    },
    [parseText, normalize, clamp, commit, formatted, formatValue]
  );

  const doStep = useCallback(
    (delta: number) => {
      if (disabled || readOnly) return;
      // 值为空时以最小值为基准，否则从当前值开始
      const base = currentValue ?? (Number.isFinite(min) ? min : 0);
      const stepSize = Number.isFinite(step) && step > 0 ? step : 1;
      const next = normalize(clamp(base + stepSize * delta));
      commit(next);
      setDraft({ base: formatted, text: formatValue(next) });
    },
    [disabled, readOnly, currentValue, min, step, normalize, clamp, commit, formatted, formatValue]
  );

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      if (disabled || readOnly) return;
      const nextText = sanitize(event.target.value);
      setDraft({ base: formatted, text: nextText });
    },
    [disabled, readOnly, sanitize, formatted]
  );

  const handleBlur = useCallback(() => {
    commitText(text);
  }, [commitText, text]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      if (disabled) return;
      switch (event.key) {
        case 'ArrowUp':
          event.preventDefault();
          doStep(1);
          break;
        case 'ArrowDown':
          event.preventDefault();
          doStep(-1);
          break;
        case 'Enter':
          commitText(text);
          break;
        case 'Escape':
          setDraft({ base: formatted, text: formatted });
          break;
        default:
          break;
      }
    },
    [disabled, doStep, commitText, text, formatted]
  );

  const canStepUp = !disabled && !readOnly && (currentValue === null || currentValue < max);
  const canStepDown = !disabled && !readOnly && (currentValue === null || currentValue > min);

  return {
    value: currentValue,
    text,
    canStepUp,
    canStepDown,
    handleChange,
    handleBlur,
    handleKeyDown,
    stepUp: () => doStep(1),
    stepDown: () => doStep(-1),
  };
}

export type UseInputNumberReturn = ReturnType<typeof useInputNumber>;
