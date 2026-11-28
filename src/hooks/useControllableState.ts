/**
 * 通用受控/非受控状态 hook。
 * value 有值时以外部 value 为准（受控模式）；否则使用内部 defaultValue（非受控模式）。
 * 两种模式下都会调用 onChange，便于组件统一处理回调与状态同步。
 */
import { useState } from 'react';

export interface UseControllableStateOptions<T> {
  value: T | undefined;
  defaultValue: T;
  onChange?: (value: T) => void;
}

export function useControllableState<T>({
  value,
  defaultValue,
  onChange
}: UseControllableStateOptions<T>): [T, (nextValue: T) => void] {
  const [internalValue, setInternalValue] = useState<T>(defaultValue);
  // value !== undefined 表示外部传入了受控值，此时内部 state 只用于非受控兜底。
  const isControlled = value !== undefined;
  // 受控模式始终读取外部 value，非受控模式读取内部 state。
  const currentValue = isControlled ? (value as T) : internalValue;

  const setValue = (nextValue: T) => {
    // 非受控模式才更新内部 state，避免与受控 props 双写导致状态不一致。
    if (!isControlled) {
      setInternalValue(nextValue);
    }
    // 无论是否受控都向外通知最新值；受控组件应自行更新传入的 value。
    onChange?.(nextValue);
  };

  return [currentValue, setValue];
}
