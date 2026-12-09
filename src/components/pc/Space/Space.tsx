import { Children, Fragment } from 'react';
import type { CSSProperties } from 'react';
import classNames from 'classnames';
import type { SpaceAlign, SpaceSize, SpaceProps } from './types';

import './Space.less';

const SIZE_MAP: Record<Exclude<SpaceSize, number>, number> = {
  small: 8,
  middle: 16,
  large: 24
};

const ALIGN_MAP: Record<SpaceAlign, CSSProperties['alignItems']> = {
  start: 'flex-start',
  end: 'flex-end',
  center: 'center',
  baseline: 'baseline'
};

const Space = ({
  direction = 'horizontal',
  size = 'small',
  align,
  wrap = false,
  split,
  children,
  className = '',
  style
}: SpaceProps) => {
  const gap = typeof size === 'number' ? size : SIZE_MAP[size];
  const items = Children.toArray(children);

  return (
    <div
      className={classNames(
        'zdy-space',
        `zdy-space--${direction}`,
        { 'zdy-space--wrap': wrap },
        className
      )}
      style={{ gap, ...(align ? { alignItems: ALIGN_MAP[align] } : {}), ...style }}
    >
      {items.map((child, index) => (
        <Fragment key={index}>
          {index > 0 && split != null && <span className="zdy-space-split">{split}</span>}
          <div className="zdy-space-item">{child}</div>
        </Fragment>
      ))}
    </div>
  );
};

export default Space;
