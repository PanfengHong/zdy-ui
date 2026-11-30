import React from 'react';
import type { BaseComponentProps } from '../../../types';

export type MColorPickerFormat = 'hex' | 'rgb' | 'hsb';

export interface MColorInfo {
  hex: string;
  rgb: { r: number; g: number; b: number; a: number };
  hsb: { h: number; s: number; b: number; a: number };
}

export interface MColorPickerProps extends BaseComponentProps {
  value?: string;
  defaultValue?: string;
  format?: MColorPickerFormat;
  disabled?: boolean;
  disabledAlpha?: boolean;
  showText?: boolean;
  presets?: { label: React.ReactNode; colors: string[] }[];
  allowClear?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: React.ReactNode;
  inline?: boolean;
  closeOnMaskClick?: boolean;
  onChange?: (value: string, color: MColorInfo) => void;
  onClear?: () => void;
}
