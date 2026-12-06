import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';
import type { PopupPlacement } from '../../internal/Popup/position';

export type DropdownPlacement = PopupPlacement;
export type DropdownTrigger = 'hover' | 'click';

export interface DropdownProps extends BaseComponentProps {
  /** 下拉面板内容，可放 Menu 或任意节点 */
  overlay?: ReactNode;
  trigger?: DropdownTrigger;
  placement?: DropdownPlacement;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  mouseEnterDelay?: number;
  mouseLeaveDelay?: number;
  zIndex?: number;
}
