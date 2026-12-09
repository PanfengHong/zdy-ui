import type { ReactNode } from 'react';
import classNames from 'classnames';
import Icon from '../../shared/Icon/Icon';
import type { IconType } from '../../../types';
import type { MResultProps, MResultStatus } from './types';

import './MResult.less';

const statusIconMap: Record<MResultStatus, IconType> = {
  success: 'circle-check',
  error: 'circle-x',
  info: 'info',
  warning: 'circle-exclamation-point'
};

const renderIcon = (status: MResultStatus): ReactNode => (
  <Icon type={statusIconMap[status]} size={52} filled />
);

const MResult = ({
  status = 'info',
  icon,
  title,
  subTitle,
  extra,
  children,
  className = '',
  style
}: MResultProps) => (
  <div
    className={classNames('zdy-mobile-result', `zdy-mobile-result--${status}`, className)}
    style={style}
  >
    <div className="zdy-mobile-result-icon">{icon ?? renderIcon(status)}</div>
    {title != null && <div className="zdy-mobile-result-title">{title}</div>}
    {subTitle != null && <div className="zdy-mobile-result-subtitle">{subTitle}</div>}
    {extra != null && <div className="zdy-mobile-result-extra">{extra}</div>}
    {children != null && <div className="zdy-mobile-result-content">{children}</div>}
  </div>
);

export default MResult;
