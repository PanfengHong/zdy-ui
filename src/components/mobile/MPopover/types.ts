import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type MPopoverTrigger = 'click' | 'manual';
export type MPopoverPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface MPopoverProps extends BaseComponentProps {
  content?: ReactNode;
  title?: ReactNode;
  trigger?: MPopoverTrigger;
  placement?: MPopoverPlacement;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  arrow?: boolean;
  showClose?: boolean;
  width?: number | string;
  inline?: boolean;
  closeOnClickOutside?: boolean;
  closeOnEsc?: boolean;
}
