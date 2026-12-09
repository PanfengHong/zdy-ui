import type { ReactNode } from 'react';
import classNames from 'classnames';
import Icon from '../Icon/Icon';
import type { IconType } from '../../../types';
import type { ResultProps, ResultStatus } from './types';

import './Result.less';

const statusIconMap: Record<ResultStatus, IconType> = {
  success: 'circle-check',
  error: 'circle-x',
  info: 'info',
  warning: 'circle-exclamation-point'
};

const renderIcon = (status: ResultStatus): ReactNode => (
  <Icon type={statusIconMap[status]} size={64} filled />
);

const Result = ({
  status = 'info',
  icon,
  title,
  subTitle,
  extra,
  children,
  className = '',
  style
}: ResultProps) => (
  <div
    className={classNames('zdy-result', `zdy-result--${status}`, className)}
    style={style}
  >
    <div className="zdy-result-icon">{icon ?? renderIcon(status)}</div>
    {title != null && <div className="zdy-result-title">{title}</div>}
    {subTitle != null && <div className="zdy-result-subtitle">{subTitle}</div>}
    {extra != null && <div className="zdy-result-extra">{extra}</div>}
    {children != null && <div className="zdy-result-content">{children}</div>}
  </div>
);

export default Result;
