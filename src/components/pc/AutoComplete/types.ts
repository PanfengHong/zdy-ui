import type { ReactNode } from 'react';
import type { BaseComponentProps, SizeType } from '../../../types';

export interface AutoCompleteOption {
  /** 选中后回填到输入框的值 */
  value: string;
  /** 候选项展示文案，默认与 value 相同 */
  label?: ReactNode;
  /** 是否禁用该选项 */
  disabled?: boolean;
}

export type AutoCompleteOptionItem = string | AutoCompleteOption;

/**
 * 候选过滤规则：
 * - true（默认）：按输入值对候选文案做不区分大小写的包含匹配
 * - false：不做本地过滤，直接展示传入的 options（适合异步返回结果）
 * - 函数：自定义匹配规则
 */
export type AutoCompleteFilterOption =
  | boolean
  | ((input: string, option: AutoCompleteOption) => boolean);

export interface AutoCompleteProps extends Omit<BaseComponentProps, 'children'> {
  /** 受控输入值 */
  value?: string;
  /** 非受控初始输入值 */
  defaultValue?: string;
  /** 候选列表 */
  options?: AutoCompleteOptionItem[];
  placeholder?: string;
  disabled?: boolean;
  size?: SizeType;
  prefix?: ReactNode;
  suffix?: ReactNode;
  filterOption?: AutoCompleteFilterOption;
  /** 无匹配项时的提示内容 */
  notFoundContent?: ReactNode;
  /** 输入变化回调，适合触发异步请求 */
  onSearch?: (value: string) => void;
  /** 输入值变化回调，选中候选项时也会触发 */
  onChange?: (value: string) => void;
  /** 选中候选项回调 */
  onSelect?: (value: string, option: AutoCompleteOption) => void;
  onFocus?: () => void;
  onBlur?: () => void;
}
