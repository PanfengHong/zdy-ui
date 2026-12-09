import React from 'react';
import type { BaseComponentProps } from '../../../types';
import type { ButtonType } from '../Button/types';
import type { PopoverPlacement } from '../Popover/types';

export interface PopconfirmProps extends BaseComponentProps {
  // 确认框标题
  title: React.ReactNode;
  // 标题下方的补充说明
  description?: React.ReactNode;
  // 确认按钮文字
  okText?: string;
  // 取消按钮文字
  cancelText?: string;
  // 确认按钮类型
  okType?: ButtonType;
  // 是否显示取消按钮
  showCancel?: boolean;
  // 自定义图标，传 null 时不显示图标
  icon?: React.ReactNode;
  // 气泡位置
  placement?: PopoverPlacement;
  // 是否禁用
  disabled?: boolean;
  // 是否打开（受控）
  open?: boolean;
  // 默认是否打开
  defaultOpen?: boolean;
  // 打开状态变化回调
  onOpenChange?: (open: boolean) => void;
  // 点击确认；返回 Promise 时按钮进入加载态，完成后再关闭
  onConfirm?: () => void | Promise<void>;
  // 点击取消
  onCancel?: () => void;
}
