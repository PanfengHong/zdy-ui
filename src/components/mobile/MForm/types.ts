import type { ReactNode } from 'react';
import type { BaseComponentProps, SizeType } from '../../../types';

export type MFormValues = Record<string, unknown>;

export interface MValidateResult {
  valid: boolean;
  message?: string;
}

export interface MFormRule {
  required?: boolean;
  message?: string;
  min?: number;
  max?: number;
  pattern?: RegExp;
  validator?: (value: unknown, formData: MFormValues) => MValidateResult | Promise<MValidateResult>;
  trigger?: 'change' | 'blur' | 'both';
}

export interface MFormProps extends BaseComponentProps {
  initialValues?: MFormValues;
  values?: MFormValues;
  onValuesChange?: (changed: MFormValues, all: MFormValues) => void;
  onFinish?: (values: MFormValues) => void;
  onFinishFailed?: (errors: Record<string, string>) => void;
  labelWidth?: number | string;
  labelAlign?: 'left' | 'right';
  layout?: 'horizontal' | 'vertical' | 'inline';
  size?: SizeType;
  disabled?: boolean;
}

export interface MFormItemProps extends BaseComponentProps {
  name?: string;
  label?: ReactNode;
  rules?: MFormRule[];
  validateTrigger?: 'change' | 'blur' | 'both';
  required?: boolean;
  colon?: boolean;
  help?: ReactNode;
  extra?: ReactNode;
  valuePropName?: string;
  onChangePropName?: string;
  onBlurPropName?: string;
}
