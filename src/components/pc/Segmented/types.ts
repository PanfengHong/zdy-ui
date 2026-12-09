import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type SegmentedValue = string | number;
export type SegmentedSize = 'small' | 'medium' | 'large';

export interface SegmentedOption {
  /** 选项文案 */
  label: ReactNode;
  /** 选项值 */
  value: SegmentedValue;
  /** 选项前置图标 */
  icon?: ReactNode;
  /** 是否禁用该选项 */
  disabled?: boolean;
}

export interface SegmentedProps extends BaseComponentProps {
  /** 选项列表 */
  options?: SegmentedOption[];
  /** 当前选中值（受控） */
  value?: SegmentedValue;
  /** 默认选中值（非受控，默认第一个可用项） */
  defaultValue?: SegmentedValue;
  /** 尺寸 */
  size?: SegmentedSize;
  /** 是否撑满父容器宽度 */
  block?: boolean;
  /** 是否整体禁用 */
  disabled?: boolean;
  /** 选中值变化回调 */
  onChange?: (value: SegmentedValue) => void;
}
