import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export interface MActionSheetGridAction {
  /** 操作唯一标识 */
  key?: string;
  /** 图标内容 */
  icon: ReactNode;
  /** 图标下方文案 */
  label: ReactNode;
  /** 数字角标 */
  badge?: string | number;
  /** 是否显示小红点 */
  dot?: boolean;
  /** 自定义图标颜色 */
  color?: string;
  /** 是否禁用 */
  disabled?: boolean;
  /** 单项点击回调 */
  onClick?: () => void;
}

export interface MActionSheetGridProps extends BaseComponentProps {
  /** 是否显示（受控） */
  visible?: boolean;
  /** 初始是否显示（非受控） */
  defaultVisible?: boolean;
  /** 标题 */
  title?: ReactNode;
  /** 描述信息 */
  description?: ReactNode;
  /** 宫格操作项 */
  actions?: MActionSheetGridAction[];
  /** 每行展示的操作数量 */
  columns?: number;
  /** 取消按钮文案，传 null 隐藏 */
  cancelText?: ReactNode | null;
  /** 点击遮罩是否关闭 */
  closeOnMaskClick?: boolean;
  /** 内联渲染，铺满最近的定位父级（预览场景） */
  inline?: boolean;
  /** 关闭回调 */
  onClose?: () => void;
  /** 点击操作项回调 */
  onSelect?: (action: MActionSheetGridAction, index: number) => void;
}
