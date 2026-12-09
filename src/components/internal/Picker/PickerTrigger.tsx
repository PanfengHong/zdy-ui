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
  /** 范围模式下的结束输入框内容，存在时渲染双输入。 */
  endInputText?: string;
  endPlaceholder?: string;
  onEndInputChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  style?: CSSProperties;
}

/**
 * 日期 / 时间选择器共用的触发器：输入框、清除按钮与图标。
 * 传入 endInputText 时切换为范围模式（起止双输入）。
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
  endInputText,
  endPlaceholder,
  onEndInputChange,
  className,
  style,
}: PickerTriggerProps) => {
  const isRange = endInputText !== undefined;

  return (
    <div
      ref={wrapperRef}
      className={classNames(
        'zdy-picker',
        `zdy-picker--${size}`,
        {
          'zdy-picker--disabled': disabled,
          'zdy-picker--open': open,
          'zdy-picker--range': isRange,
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
      {isRange && (
        <>
          <span className="zdy-picker-range-separator">~</span>
          <input
            className="zdy-picker-input"
            placeholder={endPlaceholder}
            disabled={disabled}
            value={endInputText}
            onChange={onEndInputChange}
          />
        </>
      )}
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
};

export default PickerTrigger;
