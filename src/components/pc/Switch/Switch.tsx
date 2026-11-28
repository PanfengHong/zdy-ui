import classNames from 'classnames';
import { useSwitchState } from '../../shared/Switch/useSwitch';
import type { BaseSwitchProps } from './types';

import './Switch.less';

const Switch = ({
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  size = 'medium',
  className,
  style
}: BaseSwitchProps) => {
  const { isChecked, handleClick } = useSwitchState({
    checked,
    defaultChecked,
    disabled,
    onChange
  });

  return (
    <div
      className={classNames(
        'zdy-switch',
        `zdy-switch--${size}`,
        { 'zdy-switch--checked': isChecked },
        { 'zdy-switch--disabled': disabled },
        className
      )}
      style={style}
      onClick={handleClick}
    >
      <div className="zdy-switch-inner">
        <div className="zdy-switch-thumb" />
      </div>
      {isChecked && <span className="zdy-switch-label">ON</span>}
      {!isChecked && <span className="zdy-switch-label">OFF</span>}
    </div>
  );
};

export default Switch;
