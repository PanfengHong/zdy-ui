import React from 'react';
import Icon from '../Icon/Icon';
import { useButton } from '../../shared/Button/useButton';
import type { BaseButtonProps } from './types';

import './Button.less';

const Button: React.FC<BaseButtonProps> = (props) => {
  const { buttonProps, loading, prefix, suffix, children } = useButton(props, {
    classPrefix: 'zdy-button'
  });

  return (
    <button {...buttonProps}>
      {loading && <Icon type="loading" size={20} spin className="zdy-button--loading-icon" />}
      {prefix && <span className="zdy-button-prefix">{prefix}</span>}
      <span className="zdy-button-content">{children}</span>
      {suffix && <span className="zdy-button-suffix">{suffix}</span>}
    </button>
  );
};

export default Button;
