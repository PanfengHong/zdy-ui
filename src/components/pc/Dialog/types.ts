import React from 'react';
import type { BaseComponentProps } from '../../../types';
import type { BaseButtonProps } from '../Button/types';

export interface BaseDialogProps extends BaseComponentProps {
  visible?: boolean;
  title?: React.ReactNode;
  icon?: React.ReactNode;
  /** 关闭按钮左侧的自定义操作区 */
  extra?: React.ReactNode;
  /** 是否可拖拽移动（最大化时自动禁用） */
  draggable?: boolean;
  /** 是否显示最大化按钮 */
  maximizable?: boolean;
  /** 最大化状态变化回调 */
  onMaximizeChange?: (maximized: boolean) => void;
  width?: string | number;
  closable?: boolean;
  mask?: boolean;
  maskClosable?: boolean;
  onClose?: () => void;
  /** 自定义底部；传 null 可隐藏底部，不传时使用默认的取消/确定按钮 */
  footer?: React.ReactNode | null;
  /** 点击确定回调；未提供时点击确定会调用 onClose */
  onOk?: () => void;
  /** 点击取消回调；未提供时点击取消会调用 onClose */
  onCancel?: () => void;
  /** 确定按钮文案 */
  okText?: React.ReactNode;
  /** 取消按钮文案 */
  cancelText?: React.ReactNode;
  /** 确定按钮加载态 */
  confirmLoading?: boolean;
  /** 确定按钮属性 */
  okButtonProps?: Partial<BaseButtonProps>;
  /** 取消按钮属性 */
  cancelButtonProps?: Partial<BaseButtonProps>;
  children?: React.ReactNode;
}
