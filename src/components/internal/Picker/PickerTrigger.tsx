import type { CSSProperties, ChangeEvent, MouseEvent, ReactNode, RefObject } from 'react';
import classNames from 'classnames';
import type { SizeType } from '../../../types';

export interface PickerTriggerProps {
  wrapperRef: RefObject<HTMLDivElement | null>;
  inputText: string;
  placeholder: string;
  disabled: boolean;
  open: boolean;
  size: SizeType;
  allowClear: boolean;
  clearable: boolean;
  icon: ReactNode;
  onToggle: () => void;
  onClear: (event: MouseEvent) => void;
  onInputChange: (event: ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  style?: CSSProperties;
}

/**
 * 日期 / 时间选择器共用的触发器：输入框、清除按钮与图标。
 */
const PickerTrigger = ({
  wrapperRef,
  inputText,
  placeholder,
  disabled,
  open,
  size,
  allowClear,
  clearable,
  icon,
  onToggle,
  onClear,
  onInputChange,
  className,
  style,
}: PickerTriggerProps) => (
  <div
    ref={wrapperRef}
    className={classNames(
      'zdy-picker',
      `zdy-picker--${size}`,
      {
        'zdy-picker--disabled': disabled,
        'zdy-picker--open': open,
      },
      className
    )}
    style={style}
    onClick={onToggle}
  >
    <input
      className="zdy-picker-input"
      placeholder={placeholder}
      disabled={disabled}
      value={inputText}
      onChange={onInputChange}
    />
    <span className="zdy-picker-suffix">
      {allowClear && clearable ? (
        <span className="zdy-picker-clear" onClick={onClear}>
          ×
        </span>
      ) : (
        icon
      )}
    </span>
  </div>
);

export default PickerTrigger;
