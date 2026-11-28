import React from 'react';
import Icon from '../../shared/Icon/Icon';
import { useButton } from '../../shared/Button/useButton';
import type { BaseButtonProps } from '../../../types';

import './MButton.less';

const MButton: React.FC<BaseButtonProps> = (props) => {
  const { buttonProps, loading, children } = useButton(props, {
    classPrefix: 'zdy-mobile-button',
    includeAffixes: false,
    omitDefaultShape: true
  });

  return (
    <button {...buttonProps}>
      {loading && <Icon type="loading" size={20} spin className="zdy-button--loading-icon" />}
      <span className="zdy-mobile-button-content">{children}</span>
    </button>
  );
};

export default MButton;
