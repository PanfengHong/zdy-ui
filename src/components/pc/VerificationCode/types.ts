import type React from 'react';
import type { BaseComponentProps, SizeType } from '../../../types';

export interface VerificationCodeProps extends BaseComponentProps {
  /** 验证码位数 */
  length?: number;
  /** 当前值（受控） */
  value?: string;
  /** 默认值（非受控） */
  defaultValue?: string;
  /** 值变化回调 */
  onChange?: (value: string) => void;
  /** 输入长度达到 length 时触发 */
  onComplete?: (value: string) => void;
  onFocus?: React.FocusEventHandler<HTMLInputElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  /** 是否禁用 */
  disabled?: boolean;
  /** 挂载后是否自动聚焦 */
  autoFocus?: boolean;
  /** 尺寸 */
  size?: SizeType;
  /** 是否以圆点遮罩已输入内容 */
  mask?: boolean;
  /** 允许输入的内容：数字或任意字符 */
  inputMode?: 'numeric' | 'text';
  /** 原生输入框 name，便于表单提交 */
  name?: string;
  /** 无障碍描述 */
  ariaLabel?: string;
}
