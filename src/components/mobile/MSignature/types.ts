import type { BaseComponentProps } from '../../../types';

export type { SignatureHandle, SignaturePoint } from '../../internal/Signature/types';

export interface MSignatureProps extends BaseComponentProps {
  /** 受控签名图（data URL） */
  value?: string | null;
  /** 初始签名图（data URL） */
  defaultValue?: string | null;
  /** 画布宽度，默认 320 */
  width?: number;
  /** 画布高度，默认 180 */
  height?: number;
  /** 画笔颜色，默认 #000000 */
  penColor?: string;
  /** 画笔粗细，默认 3 */
  penWidth?: number;
  /** 画布背景色，默认 #ffffff */
  backgroundColor?: string;
  /** 是否禁用 */
  disabled?: boolean;
  /** 是否只读 */
  readOnly?: boolean;
  /** 是否显示清空按钮，默认 true */
  showClear?: boolean;
  /** 清空按钮文案，默认「清空重签」 */
  clearText?: string;
  /** 空画布提示文案，默认「请在此处签名」 */
  placeholder?: string;
  /** 签名变化回调，清空时返回 null */
  onChange?: (value: string | null) => void;
  /** 清空回调 */
  onClear?: () => void;
  /** 画布的无障碍名称 */
  'aria-label'?: string;
}
