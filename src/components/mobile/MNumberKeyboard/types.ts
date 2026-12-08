import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type MNumberKeyboardKey = string;

export interface MNumberKeyboardProps extends BaseComponentProps {
  /** 是否显示（受控） */
  visible?: boolean;
  /** 初始是否显示（非受控） */
  defaultVisible?: boolean;
  /** 键盘标题 */
  title?: ReactNode;
  /** 受控输入值 */
  value?: string;
  /** 非受控初始输入值 */
  defaultValue?: string;
  /** 最多输入的字符数（含小数点） */
  maxLength?: number;
  /** 是否显示小数点，关闭后仅能输入整数 */
  decimal?: boolean;
  /** 确认键文案，传 null 隐藏确认键 */
  confirmText?: ReactNode | null;
  /** 是否显示遮罩 */
  mask?: boolean;
  /** 点击遮罩是否关闭 */
  closeOnMaskClick?: boolean;
  /** 内联渲染：铺满最近的定位父级，用于手机预览等受限容器 */
  inline?: boolean;
  /** 关闭回调 */
  onClose?: () => void;
  /** 输入值变化回调 */
  onChange?: (value: string) => void;
  /** 点击确认键回调，参数为当前输入值 */
  onConfirm?: (value: string) => void;
}
