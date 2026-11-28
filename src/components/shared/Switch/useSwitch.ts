/**
 * Switch / MSwitch 共享状态 hook。
 * 基于 useControllableState 统一受控/非受控切换，并在 disabled 或 loading 时阻止状态变化。
 * 移动端传入 loading 守卫，PC 端不传时默认为 false。
 */
import { useControllableState } from '../../../hooks/useControllableState';

export interface SwitchStateOptions {
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  loading?: boolean;
  onChange?: (checked: boolean) => void;
}

export function useSwitchState({
  checked,
  defaultChecked,
  disabled = false,
  loading = false,
  onChange
}: SwitchStateOptions) {
  // 兼容 checked/defaultChecked 命名，其余受控逻辑交给通用 hook。
  const [isChecked, setValue] = useControllableState<boolean>({
    value: checked,
    defaultValue: defaultChecked ?? false,
    onChange
  });

  const handleClick = () => {
    // 禁用或加载中不允许切换，避免异步提交期间状态抖动。
    if (disabled || loading) return;
    setValue(!isChecked);
  };

  return { isChecked, handleClick };
}
