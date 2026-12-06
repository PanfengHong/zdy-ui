// PC 与移动端签名组件共用的类型
export interface SignaturePoint {
  x: number;
  y: number;
}

export interface SignatureHandle {
  /** 清空画布并触发 onChange(null) */
  clear: () => void;
  /** 当前画布是否为空 */
  isEmpty: () => boolean;
  /** 导出为 data URL */
  toDataURL: (type?: string, quality?: number) => string;
}

export interface SignatureLogicOptions {
  /** 受控签名图（data URL） */
  value?: string | null;
  /** 初始签名图（data URL） */
  defaultValue?: string | null;
  /** 画布宽度（px） */
  width: number;
  /** 画布高度（px） */
  height: number;
  /** 画笔颜色 */
  penColor?: string;
  /** 画笔粗细 */
  penWidth?: number;
  /** 画布背景色 */
  backgroundColor?: string;
  /** 是否禁用 */
  disabled?: boolean;
  /** 是否只读 */
  readOnly?: boolean;
  /** 签名变化回调，清空时返回 null */
  onChange?: (value: string | null) => void;
  /** 清空回调 */
  onClear?: () => void;
}
