import React from 'react';
import type { BaseComponentProps, SizeType } from '../../../types';

export interface BaseInputProps extends BaseComponentProps {
  type?: 'text' | 'password' | 'number' | 'email' | 'tel';
  value?: string | number;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onFocus?: React.FocusEventHandler<HTMLInputElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
  placeholder?: string;
  disabled?: boolean;
  size?: SizeType;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  prepend?: React.ReactNode;
  append?: React.ReactNode;
  clearable?: boolean;
}