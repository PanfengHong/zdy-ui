import { forwardRef } from 'react';
import classNames from 'classnames';
import { useInputNumber } from '../../internal/InputNumber/useInputNumber';
import type { MInputNumberProps } from './types';

import './MInputNumber.less';

const MInputNumber = forwardRef<HTMLInputElement, MInputNumberProps>(({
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
  formatter,
  parser,
  onChange,
  className = '',
  style,
  'aria-label': ariaLabel,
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
        'zdy-mobile-input-number',
        `zdy-mobile-input-number--${size}`,
        {'zdy-mobile-input-number--disabled': disabled},
        className
      )}
      style={style}
    >
      {controls && (
        <button
          type="button"
          className="zdy-mobile-input-number__button zdy-mobile-input-number__button--minus"
          disabled={!canStepDown}
          onClick={stepDown}
          aria-label="减少"
        >
          −
        </button>
      )}
      <input
        ref={ref}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        role="spinbutton"
        className="zdy-mobile-input-number__input"
        value={text}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
        onChange={handleChange}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        aria-label={ariaLabel}
        aria-valuenow={currentValue ?? undefined}
        aria-valuemin={Number.isFinite(min) ? min : undefined}
        aria-valuemax={Number.isFinite(max) ? max : undefined}
      />
      {controls && (
        <button
          type="button"
          className="zdy-mobile-input-number__button zdy-mobile-input-number__button--plus"
          disabled={!canStepUp}
          onClick={stepUp}
          aria-label="增加"
        >
          +
        </button>
      )}
    </div>
  );
});

MInputNumber.displayName = 'MInputNumber';
export default MInputNumber;
