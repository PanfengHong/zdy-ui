/**
 * Checkbox / MCheckbox 共享状态 hook。
 * 组用法维护 string[] 选中集合，单用法维护 boolean；
 * 两者都基于 useControllableState 支持受控/非受控，并在 disabled 时忽略切换。
 */
import { useControllableState } from '../../../hooks/useControllableState';

export interface CheckboxGroupStateOptions {
  value?: string[];
  defaultValue?: string[];
  disabled?: boolean;
  onChange?: (value: string[]) => void;
}

export function useCheckboxGroupState({
  value,
  defaultValue,
  disabled = false,
  onChange
}: CheckboxGroupStateOptions) {
  // 组用法默认选中集合为空数组，避免各平台重复处理 undefined。
  const [currentValue, setValue] = useControllableState<string[]>({
    value,
    defaultValue: defaultValue ?? [],
    onChange
  });

  const handleToggle = (id: string, checked: boolean) => {
    // 禁用状态下不更新受控值，也不触发 onChange。
    if (disabled) return;
    // 勾选时追加 id，取消时从集合中过滤掉 id。
    const nextValue = checked
      ? [...currentValue, id]
      : currentValue.filter(item => item !== id);
    setValue(nextValue);
  };

  return { currentValue, handleToggle };
}

export interface CheckboxSingleStateOptions {
  value?: boolean;
  defaultValue?: boolean;
  disabled?: boolean;
  onChange?: (value: boolean) => void;
}

export function useCheckboxSingleState({
  value,
  defaultValue,
  disabled = false,
  onChange
}: CheckboxSingleStateOptions) {
  // 单选框用法默认未选中。
  const [isChecked, setValue] = useControllableState<boolean>({
    value,
    defaultValue: defaultValue ?? false,
    onChange
  });

  const handleToggle = (checked: boolean) => {
    // 禁用状态下忽略本次切换。
    if (disabled) return;
    setValue(checked);
  };

  return { isChecked, handleToggle };
}
