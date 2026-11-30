/**
 * Rate 组件族共享状态 hook。
 * 统一受控/非受控、半星取值、allowClear 与 hover 预览逻辑，
 * 供 PC Rate 与移动端 MRate 复用。
 */
import { useCallback, useState } from 'react';
import { useControllableState } from '../../../hooks/useControllableState';
import type { UseRateOptions, UseRateResult } from './types';

export function useRate({
  count,
  value,
  defaultValue,
  allowHalf,
  allowClear,
  disabled,
  onChange,
  onHoverChange
}: UseRateOptions): UseRateResult {
  const [currentValue, setValue] = useControllableState<number>({
    value,
    defaultValue,
    onChange
  });
  const [hoverValue, setHoverValue] = useState(0);

  const displayValue = hoverValue > 0 ? hoverValue : currentValue;

  const getStarFill = useCallback(
    (starIndex: number): number => {
      if (displayValue >= starIndex) return 1;
      if (allowHalf && displayValue >= starIndex - 0.5) return 0.5;
      return 0;
    },
    [allowHalf, displayValue]
  );

  const getValueFromPosition = useCallback(
    (starIndex: number, ratio: number): number => {
      if (!allowHalf) return starIndex;
      const clamped = Math.min(Math.max(ratio, 0), 1);
      return clamped < 0.5 ? starIndex - 0.5 : starIndex;
    },
    [allowHalf]
  );

  const select = useCallback(
    (starIndex: number, ratio: number) => {
      if (disabled || starIndex < 1 || starIndex > count) return;
      const nextValue = getValueFromPosition(starIndex, ratio);
      if (allowClear && nextValue === currentValue) {
        setValue(0);
        return;
      }
      setValue(nextValue);
    },
    [allowClear, count, currentValue, disabled, getValueFromPosition, setValue]
  );

  const updateHover = useCallback(
    (nextValue: number) => {
      if (disabled || nextValue === hoverValue) return;
      setHoverValue(nextValue);
      onHoverChange?.(nextValue);
    },
    [disabled, hoverValue, onHoverChange]
  );

  const clearHover = useCallback(() => {
    if (hoverValue === 0) return;
    setHoverValue(0);
    onHoverChange?.(0);
  }, [hoverValue, onHoverChange]);

  return {
    value: currentValue,
    displayValue,
    hoverValue,
    getStarFill,
    getValueFromPosition,
    select,
    updateHover,
    clearHover
  };
}
