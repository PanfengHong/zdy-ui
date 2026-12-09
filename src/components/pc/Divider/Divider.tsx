import classNames from 'classnames';
import type { DividerProps } from './types';

import './Divider.less';

const Divider = ({
  type = 'horizontal',
  orientation = 'center',
  dashed = false,
  children,
  className = '',
  style
}: DividerProps) => {
  const withText = type === 'horizontal' && children != null;

  return (
    <div
      className={classNames(
        'zdy-divider',
        `zdy-divider--${type}`,
        {
          'zdy-divider--dashed': dashed,
          'zdy-divider--with-text': withText,
          [`zdy-divider--${orientation}`]: withText
        },
        className
      )}
      style={style}
    >
      {withText && <span className="zdy-divider-text">{children}</span>}
    </div>
  );
};

export default Divider;
