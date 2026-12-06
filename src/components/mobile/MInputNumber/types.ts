import type { BaseComponentProps } from '../../../types';
import type { InputNumberValue } from '../../internal/InputNumber/types';

export type { InputNumberValue } from '../../internal/InputNumber/types';

export interface MInputNumberProps extends BaseComponentProps {
  /** 当前值（受控） */
  value?: InputNumberValue;
  /** 默认值（非受控） */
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
  /** 是否显示加减按钮，默认 true */
  controls?: boolean;
  /** 尺寸 */
  size?: 'small' | 'medium' | 'large';
  /** 占位提示 */
  placeholder?: string;
  /** 展示格式化 */
  formatter?: (value: number) => string;
  /** 文本解析 */
  parser?: (text: string) => number;
  /** 值变化回调 */
  onChange?: (value: InputNumberValue) => void;
  /** 无标签时的无障碍名称 */
  'aria-label'?: string;
}
