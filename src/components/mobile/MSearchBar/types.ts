import type { FocusEvent, ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type MSearchBarShape = 'default' | 'round';

export interface MSearchBarProps extends BaseComponentProps {
  /** 输入值（受控） */
  value?: string;
  /** 初始输入值（非受控） */
  defaultValue?: string;
  /** 占位文案 */
  placeholder?: string;
  /** 搜索框形状 */
  shape?: MSearchBarShape;
  /** 是否禁用 */
  disabled?: boolean;
  /** 是否显示清除按钮 */
  clearable?: boolean;
  /** 是否显示取消按钮 */
  showCancel?: boolean;
  /** 取消按钮文案 */
  cancelText?: ReactNode;
  /** 是否吸顶 */
  sticky?: boolean;
  /** 左侧图标，默认使用搜索图标 */
  leftIcon?: ReactNode;
  /** 输入变化回调 */
  onChange?: (value: string) => void;
  /** 提交搜索回调 */
  onSearch?: (value: string) => void;
  /** 清除回调 */
  onClear?: () => void;
  /** 取消回调 */
  onCancel?: () => void;
  /** 获取焦点回调 */
  onFocus?: (event: FocusEvent<HTMLInputElement>) => void;
  /** 失去焦点回调 */
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
}
