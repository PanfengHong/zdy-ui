// InputNumber / MInputNumber 共用的数值输入逻辑类型
export type InputNumberValue = number | null;

export interface InputNumberLogicOptions {
  /** 受控值，传入即为受控 */
  value?: InputNumberValue;
  /** 非受控默认值 */
  defaultValue?: InputNumberValue;
  /** 最小值，默认 -Infinity */
  min?: number;
  /** 最大值，默认 Infinity */
  max?: number;
  /** 每次步进的增量，默认 1 */
  step?: number;
  /** 小数精度，设置后输入与步进结果都会按该精度取整 */
  precision?: number;
  /** 是否禁用 */
  disabled?: boolean;
  /** 是否只读 */
  readOnly?: boolean;
  /** 展示格式化，例如给值加上单位 */
  formatter?: (value: number) => string;
  /** 文本解析，默认 Number(text) */
  parser?: (text: string) => number;
  /** 值变化回调 */
  onChange?: (value: InputNumberValue) => void;
}
