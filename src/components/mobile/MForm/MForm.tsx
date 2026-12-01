import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import classNames from 'classnames';
import type { CSSProperties, FormEvent, ReactElement } from 'react';

import type {
  MFormItemProps,
  MFormProps,
  MFormRule,
  MFormValues,
  MValidateResult
} from './types';

import './MForm.less';

interface FieldRegister {
  name: string;
  getRules: () => MFormRule[];
  getValidateTrigger: () => 'change' | 'blur' | 'both';
}

interface FormState {
  values: MFormValues;
  errors: Record<string, string>;
}

interface MFormContextValue {
  values: MFormValues;
  errors: Record<string, string>;
  registerField: (field: FieldRegister) => void;
  unregisterField: (name: string) => void;
  setFieldValue: (name: string, value: unknown) => void;
  validateField: (name: string, trigger?: 'change' | 'blur') => Promise<MValidateResult>;
  validateAll: () => Promise<Record<string, string>>;
  disabled?: boolean;
  labelWidth?: number | string;
  labelAlign?: 'left' | 'right';
  layout?: 'horizontal' | 'vertical' | 'inline';
  size?: 'small' | 'medium' | 'large';
}

const MFormContext = createContext<MFormContextValue | null>(null);

const validateRule = async (
  rule: MFormRule,
  value: unknown,
  formData: MFormValues
): Promise<MValidateResult> => {
  if (rule.required) {
    const empty =
      value === undefined ||
      value === null ||
      value === '' ||
      (Array.isArray(value) && value.length === 0);
    if (empty) return { valid: false, message: rule.message ?? '该项为必填' };
  }
  if (rule.min !== undefined && typeof value === 'string' && value.length < rule.min) {
    return { valid: false, message: rule.message ?? `最少 ${rule.min} 个字符` };
  }
  if (rule.max !== undefined && typeof value === 'string' && value.length > rule.max) {
    return { valid: false, message: rule.message ?? `最多 ${rule.max} 个字符` };
  }
  if (rule.pattern && !rule.pattern.test(String(value ?? ''))) {
    return { valid: false, message: rule.message ?? '格式不正确' };
  }
  if (rule.validator) return rule.validator(value, formData);
  return { valid: true };
};

const isDirectValue = (value: unknown): boolean =>
  value === null ||
  typeof value === 'string' ||
  typeof value === 'number' ||
  typeof value === 'boolean' ||
  Array.isArray(value) ||
  value instanceof Date;

const extractEventValue = (args: unknown[]): unknown => {
  if (args.length === 0) return undefined;
  const first = args[0];

  if (first && typeof first === 'object' && 'target' in first) {
    const target = (first as { target?: unknown }).target;
    if (target && typeof target === 'object') {
      const record = target as { checked?: unknown; value?: unknown; type?: unknown };
      const isCheckable = record.type === 'checkbox' || record.type === 'radio';
      if (isCheckable && 'checked' in record) return record.checked;
      if ('value' in record) return record.value;
    }
  }

  if (args.length === 1) return first;
  if (isDirectValue(first)) return first;
  return args[args.length - 1];
};

const MForm = ({
  initialValues = {},
  values,
  onValuesChange,
  onFinish,
  onFinishFailed,
  labelWidth,
  labelAlign = 'left',
  layout = 'vertical',
  size = 'medium',
  disabled = false,
  children,
  className = '',
  style
}: MFormProps) => {
  const [formState, setFormState] = useState<FormState>(() => ({
    values: { ...(values ?? initialValues) },
    errors: {}
  }));
  const [fields, setFields] = useState<FieldRegister[]>([]);
  const [prevValues, setPrevValues] = useState(values);

  if (values !== prevValues) {
    setPrevValues(values);
    if (values !== undefined) {
      setFormState(previous => ({ ...previous, values: { ...values } }));
    }
  }

  const registerField = useCallback((field: FieldRegister) => {
    setFields(previous => [...previous.filter(item => item.name !== field.name), field]);
  }, []);

  const unregisterField = useCallback((name: string) => {
    setFields(previous => previous.filter(item => item.name !== name));
  }, []);

  const validateField = useCallback(async (
    name: string,
    trigger?: 'change' | 'blur'
  ): Promise<MValidateResult> => {
    const field = fields.find(item => item.name === name);
    if (!field) return { valid: true };
    const rules = field.getRules();
    const matched = trigger
      ? rules.filter(rule => !rule.trigger || rule.trigger === trigger || rule.trigger === 'both')
      : rules;

    for (const rule of matched) {
      const result = await validateRule(rule, formState.values[name], formState.values);
      if (!result.valid) {
        const message = result.message ?? '校验失败';
        setFormState(previous => ({
          ...previous,
          errors: { ...previous.errors, [name]: message }
        }));
        return { valid: false, message };
      }
    }

    setFormState(previous => {
      const nextErrors = { ...previous.errors };
      delete nextErrors[name];
      return { ...previous, errors: nextErrors };
    });
    return { valid: true };
  }, [fields, formState.values]);

  const setFieldValue = useCallback((name: string, value: unknown) => {
    const allValues = { ...formState.values, [name]: value };
    setFormState(previous => ({
      values: { ...previous.values, [name]: value },
      errors: previous.errors
    }));
    onValuesChange?.({ [name]: value }, allValues);

    const field = fields.find(item => item.name === name);
    const trigger = field?.getValidateTrigger() ?? 'change';
    if (trigger === 'change' || trigger === 'both') {
      void validateField(name, 'change');
    }
  }, [fields, formState.values, onValuesChange, validateField]);

  const validateAll = useCallback(async () => {
    const results = await Promise.all(fields.map(field => validateField(field.name)));
    const errors: Record<string, string> = {};
    results.forEach((result, index) => {
      if (!result.valid && result.message) errors[fields[index].name] = result.message;
    });
    setFormState(previous => ({ ...previous, errors }));
    return errors;
  }, [fields, validateField]);

  const contextValue = useMemo<MFormContextValue>(() => ({
    values: formState.values,
    errors: formState.errors,
    registerField,
    unregisterField,
    setFieldValue,
    validateField,
    validateAll,
    disabled,
    labelWidth,
    labelAlign,
    layout,
    size
  }), [
    disabled,
    formState.errors,
    formState.values,
    labelAlign,
    labelWidth,
    layout,
    registerField,
    setFieldValue,
    size,
    unregisterField,
    validateAll,
    validateField
  ]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors = await validateAll();
    if (Object.keys(errors).length === 0) {
      onFinish?.({ ...formState.values });
    } else {
      onFinishFailed?.(errors);
    }
  };

  return (
    <form
      className={classNames('zdy-mobile-form', `zdy-mobile-form--${layout}`, {
        'zdy-mobile-form--disabled': disabled
      }, className)}
      style={style}
      onSubmit={handleSubmit}
      noValidate
    >
      <MFormContext.Provider value={contextValue}>{children}</MFormContext.Provider>
    </form>
  );
};

export const MFormItem = ({
  name,
  label,
  rules = [],
  validateTrigger = 'change',
  required,
  colon = false,
  help,
  extra,
  valuePropName = 'value',
  onChangePropName = 'onChange',
  onBlurPropName = 'onBlur',
  children,
  className = '',
  style
}: MFormItemProps) => {
  const context = useContext(MFormContext);
  const registerField = context?.registerField;
  const unregisterField = context?.unregisterField;
  const rulesRef = useRef(rules);
  const triggerRef = useRef(validateTrigger);

  useEffect(() => {
    rulesRef.current = rules;
  }, [rules]);

  useEffect(() => {
    triggerRef.current = validateTrigger;
  }, [validateTrigger]);

  useEffect(() => {
    if (!name || !registerField || !unregisterField) return;
    registerField({
      name,
      getRules: () => rulesRef.current,
      getValidateTrigger: () => triggerRef.current
    });
    return () => unregisterField(name);
  }, [name, registerField, unregisterField]);

  const value = name ? context?.values[name] : undefined;
  const error = name ? context?.errors[name] : undefined;
  const isRequired = required ?? rules.some(rule => rule.required);
  const labelWidth = context?.labelWidth;
  const labelStyle: CSSProperties | undefined = labelWidth
    ? { width: typeof labelWidth === 'number' ? `${labelWidth}px` : labelWidth }
    : undefined;

  const enhancedChildren = Children.toArray(children).map(child => {
    if (!isValidElement(child) || !name || !context) return child;
    const element = child as ReactElement<Record<string, unknown>>;
    const childProps = element.props;
    const injected: Record<string, unknown> = {};

    injected[valuePropName] = value;
    injected[onChangePropName] = (...args: unknown[]) => {
      context.setFieldValue(name, extractEventValue(args));
      const handler = childProps[onChangePropName];
      if (typeof handler === 'function') {
        (handler as (...values: unknown[]) => void)(...args);
      }
    };
    injected[onBlurPropName] = (...args: unknown[]) => {
      void context.validateField(name, 'blur');
      const handler = childProps[onBlurPropName];
      if (typeof handler === 'function') {
        (handler as (...values: unknown[]) => void)(...args);
      }
    };
    if (context.disabled && childProps.disabled === undefined) injected.disabled = true;

    return cloneElement(element, injected);
  });

  return (
    <div
      className={classNames('zdy-mobile-form-item',
        `zdy-mobile-form-item--${context?.layout ?? 'vertical'}`,
        `zdy-mobile-form-item--${context?.size ?? 'medium'}`,
        {
          'zdy-mobile-form-item--required': isRequired,
          'zdy-mobile-form-item--error': Boolean(error),
          'zdy-mobile-form-item--disabled': context?.disabled
        },
        className
      )}
      style={style}
    >
      {label !== undefined && label !== null && (
        <div
          className={classNames('zdy-mobile-form-item-label', {
            'zdy-mobile-form-item-label--right': context?.labelAlign === 'right'
          })}
          style={labelStyle}
        >
          {label}
          {isRequired && <span className="zdy-mobile-form-item-required">*</span>}
          {colon && typeof label === 'string' && <span>：</span>}
        </div>
      )}
      <div className="zdy-mobile-form-item-control">
        {enhancedChildren}
        {(error || help) && (
          <div className={classNames('zdy-mobile-form-item-message', {
            'zdy-mobile-form-item-message--error': Boolean(error)
          })}
          >
            {error ?? help}
          </div>
        )}
        {extra && <div className="zdy-mobile-form-item-extra">{extra}</div>}
      </div>
    </div>
  );
};

export default MForm;
