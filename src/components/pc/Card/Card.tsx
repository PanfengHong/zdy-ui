import classNames from 'classnames';
import type { BaseCardProps } from './types';

import './Card.less';

const Card = ({
  title,
  extra,
  cover,
  actions,
  bordered = true,
  hoverable = false,
  size = 'default',
  className = '',
  style,
  children,
}: BaseCardProps) => {
  const hasHead = Boolean(title) || Boolean(extra);
  const hasBody = children !== undefined && children !== null;
  const hasActions = Boolean(actions && actions.length > 0);

  return (
    <div
      className={classNames(
        'zdy-card',
        `zdy-card--${size}`,
        {'zdy-card--borderless': !bordered},
        {'zdy-card--hoverable': hoverable},
        className
      )}
      style={style}
    >
      {cover && <div className="zdy-card__cover">{cover}</div>}
      {hasHead && (
        <div className="zdy-card__head">
          <div className="zdy-card__title">{title}</div>
          {extra && <div className="zdy-card__extra">{extra}</div>}
        </div>
      )}
      {hasBody && <div className="zdy-card__body">{children}</div>}
      {hasActions && (
        <div className="zdy-card__actions">
          {actions?.map((action, index) => (
            <div className="zdy-card__action" key={index}>
              {action}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Card;
