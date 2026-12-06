import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';
import type { PopupPlacement } from '../../internal/Popup/position';

export type TooltipPlacement = PopupPlacement;
export type TooltipTrigger = 'hover' | 'focus';

export interface TooltipProps extends BaseComponentProps {
  content?: ReactNode;
  trigger?: TooltipTrigger;
  placement?: TooltipPlacement;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  arrow?: boolean;
  mouseEnterDelay?: number;
  mouseLeaveDelay?: number;
  zIndex?: number;
}
