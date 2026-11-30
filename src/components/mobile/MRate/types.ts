import React from 'react';
import type { BaseComponentProps } from '../../../types';
import type { RateSize } from '../../shared/Rate/types';

export interface MRateProps extends BaseComponentProps {
  count?: number;
  value?: number;
  defaultValue?: number;
  allowHalf?: boolean;
  allowClear?: boolean;
  disabled?: boolean;
  character?: React.ReactNode;
  size?: RateSize;
  'aria-label'?: string;
  onChange?: (value: number) => void;
}
