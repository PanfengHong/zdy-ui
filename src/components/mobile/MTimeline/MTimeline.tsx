import type { CSSProperties } from 'react';
import classNames from 'classnames';
import type { MTimelineProps } from './types';

import './MTimeline.less';

const colorMap: Record<string, string> = {
  blue: 'var(--zdy-color-primary)',
  green: 'var(--zdy-color-success)',
  red: 'var(--zdy-color-danger)',
  gray: 'var(--zdy-text-color-quaternary)',
};

const MTimeline = ({
  items = [],
  reverse = false,
  pending,
  className = '',
  style,
}: MTimelineProps) => {
  const data = reverse ? [...items].reverse() : items;

  return (
    <ul className={classNames('zdy-mobile-timeline', className)} style={style}>
      {data.map((item, index) => {
        const dotColor = item.color ? (colorMap[item.color] ?? item.color) : undefined;
        const dotStyle: CSSProperties | undefined = dotColor ? { color: dotColor } : undefined;

        return (
          <li
            key={item.key ?? index}
            className={classNames('zdy-mobile-timeline-item', {
              'zdy-mobile-timeline-item--custom-dot': Boolean(item.dot),
            })}
          >
            <div className="zdy-mobile-timeline-item-tail" />
            <div className="zdy-mobile-timeline-item-head" style={dotStyle}>
              {item.dot ?? <span className="zdy-mobile-timeline-item-dot" />}
            </div>
            <div className="zdy-mobile-timeline-item-content">
              {item.label != null && (
                <div className="zdy-mobile-timeline-item-label">{item.label}</div>
              )}
              <div className="zdy-mobile-timeline-item-children">{item.children}</div>
            </div>
          </li>
        );
      })}
      {pending != null && (
        <li className="zdy-mobile-timeline-item zdy-mobile-timeline-item--pending">
          <div className="zdy-mobile-timeline-item-head">
            <span className="zdy-mobile-timeline-item-dot" />
          </div>
          <div className="zdy-mobile-timeline-item-content">
            <div className="zdy-mobile-timeline-item-children">{pending}</div>
          </div>
        </li>
      )}
    </ul>
  );
};

export default MTimeline;
