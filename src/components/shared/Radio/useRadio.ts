/**
 * Radio / MRadio 共享状态 hook。
 * 组用法维护当前选中值并生成稳定的 groupName，单用法维护 boolean 选中态；
 * 两者都基于 useControllableState 支持受控/非受控，并在 disabled 时忽略选择。
 */
import { useId } from 'react';
import { useControllableState } from '../../../hooks/useControllableState';

export interface RadioGroupStateOptions {
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  name?: string;
  onChange?: (value: string) => void;
}

export function useRadioGroupState({
  value,
  defaultValue,
  disabled = false,
  name,
  onChange
}: RadioGroupStateOptions) {
  // 组用法默认没有选中项，空字符串表示未选择。
  const [currentValue, setValue] = useControllableState<string>({
    value,
    defaultValue: defaultValue ?? '',
    onChange
  });
  // 未传 name 时用 useId 生成稳定名称，保证同组 radio 互斥且 SSR 结果一致。
  const autoName = useId();
  const groupName = name ?? autoName;

  const handleSelect = (id: string) => {
    // 禁用状态下不响应选择。
    if (disabled) return;
    setValue(id);
  };

  return { currentValue, groupName, handleSelect };
}

export interface RadioSingleStateOptions {
  value?: boolean;
  defaultValue?: boolean;
  disabled?: boolean;
  onChange?: (value: boolean) => void;
}

export function useRadioSingleState({
  value,
  defaultValue,
  disabled = false,
  onChange
}: RadioSingleStateOptions) {
  // 单用法默认未选中。
  const [isChecked, setValue] = useControllableState<boolean>({
    value,
    defaultValue: defaultValue ?? false,
    onChange
  });

  const handleSelect = () => {
    // 禁用或已选中时重复点击不再通知 onChange。
    if (disabled || isChecked) return;
    setValue(true);
  };

  return { isChecked, handleSelect };
}
