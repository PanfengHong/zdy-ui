import React from 'react';
import type { BaseComponentProps } from '../../../types';

export interface SelectOption {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
}

export interface SelectGroup {
  label: React.ReactNode;
  options: SelectOption[];
}

export type SelectItem = SelectOption | SelectGroup;

export type SelectValue = string | string[];

export interface BaseSelectProps<T extends SelectValue = string> extends BaseComponentProps {
  value?: T;
  defaultValue?: T;
  options: SelectItem[];
  placeholder?: string;
  disabled?: boolean;
  multiple?: boolean;
  showSearch?: boolean;
  searchPlaceholder?: string;
  filterOption?: (input: string, option: SelectOption) => boolean;
  maxTagCount?: number;
  onChange?: (value: T) => void;
}
