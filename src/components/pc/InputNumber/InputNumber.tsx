import { forwardRef } from 'react';
import classNames from 'classnames';
import Icon from '../Icon/Icon';
import { useInputNumber } from '../../internal/InputNumber/useInputNumber';
import type { BaseInputNumberProps } from './types';

import './InputNumber.less';

const InputNumber = forwardRef<HTMLInputElement, BaseInputNumberProps>(({
  value,
  defaultValue,
  min = Number.NEGATIVE_INFINITY,
  max = Number.POSITIVE_INFINITY,
  step = 1,
  precision,
  disabled = false,
  readOnly = false,
  controls = true,
  size = 'medium',
  placeholder,
  prefix,
  suffix,
  formatter,
  parser,
  onChange,
  className = '',
  style,
}, ref) => {
  const {
    value: currentValue,
    text,
    canStepUp,
    canStepDown,
    handleChange,
    handleBlur,
    handleKeyDown,
    stepUp,
    stepDown,
  } = useInputNumber({
    value,
    defaultValue,
    min,
    max,
    step,
    precision,
    disabled,
    readOnly,
    formatter,
    parser,
    onChange,
  });

  return (
    <div
      className={classNames(
        'zdy-input-number',
        `zdy-input-number--${size}`,
        {'zdy-input-number--disabled': disabled},
        className
      )}
      style={style}
    >
      {prefix && <span className="zdy-input-number__prefix">{prefix}</span>}
      <input
        ref={ref}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        role="spinbutton"
        className="zdy-input-number__input"
        value={text}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
        onChange={handleChange}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        aria-valuenow={currentValue ?? undefined}
        aria-valuemin={Number.isFinite(min) ? min : undefined}
        aria-valuemax={Number.isFinite(max) ? max : undefined}
      />
      {suffix && <span className="zdy-input-number__suffix">{suffix}</span>}
      {controls && (
        <span className="zdy-input-number__controls">
          <button
            type="button"
            tabIndex={-1}
            className="zdy-input-number__control"
            disabled={!canStepUp}
            onClick={stepUp}
            aria-label="增加"
          >
            <Icon type="chevron-up" size={12} />
          </button>
          <button
            type="button"
            tabIndex={-1}
            className="zdy-input-number__control"
            disabled={!canStepDown}
            onClick={stepDown}
            aria-label="减少"
          >
            <Icon type="chevron-down" size={12} />
          </button>
        </span>
      )}
    </div>
  );
});

InputNumber.displayName = 'InputNumber';
export default InputNumber;
