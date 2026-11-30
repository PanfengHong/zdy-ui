import type { KeyboardEvent, MouseEvent, ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type MStepStatus = 'wait' | 'process' | 'finish' | 'error';

export interface MStepItem {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  status?: MStepStatus;
  disabled?: boolean;
}

export interface MStepProps extends BaseComponentProps {
  title?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  status?: MStepStatus;
  disabled?: boolean;
  onClick?: (e: MouseEvent<HTMLDivElement> | KeyboardEvent<HTMLDivElement>) => void;
}

export interface MStepsProps extends BaseComponentProps {
  current?: number;
  initial?: number;
  direction?: 'horizontal' | 'vertical';
  status?: MStepStatus;
  size?: 'default' | 'small';
  labelPlacement?: 'horizontal' | 'vertical';
  percent?: number;
  type?: 'default' | 'navigation';
  onChange?: (current: number) => void;
}
