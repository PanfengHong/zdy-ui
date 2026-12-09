import type { CSSProperties } from 'react';
import classNames from 'classnames';
import type { TimelineItem, TimelinePosition, TimelineProps } from './types';

import './Timeline.less';

const colorMap: Record<string, string> = {
  blue: 'var(--zdy-color-primary)',
  green: 'var(--zdy-color-success)',
  red: 'var(--zdy-color-danger)',
  gray: 'var(--zdy-text-color-quaternary)',
};

const Timeline = ({
  items = [],
  mode = 'left',
  reverse = false,
  pending,
  className = '',
  style,
}: TimelineProps) => {
  const data = reverse ? [...items].reverse() : items;

  const getPosition = (item: TimelineItem, index: number): TimelinePosition => {
    if (mode === 'alternate') {
      return item.position ?? (index % 2 === 0 ? 'left' : 'right');
    }
    return mode;
  };

  return (
    <ul className={classNames('zdy-timeline', `zdy-timeline--${mode}`, className)} style={style}>
      {data.map((item, index) => {
        const dotColor = item.color ? (colorMap[item.color] ?? item.color) : undefined;
        const dotStyle: CSSProperties | undefined = dotColor ? { color: dotColor } : undefined;
        const position = getPosition(item, index);

        return (
          <li
            key={item.key ?? index}
            className={classNames(
              'zdy-timeline-item',
              `zdy-timeline-item--${position}`,
              { 'zdy-timeline-item--custom-dot': Boolean(item.dot) }
            )}
          >
            <div className="zdy-timeline-item-tail" />
            <div className="zdy-timeline-item-head" style={dotStyle}>
              {item.dot ?? <span className="zdy-timeline-item-dot" />}
            </div>
            <div className="zdy-timeline-item-content">
              {item.label != null && <div className="zdy-timeline-item-label">{item.label}</div>}
              <div className="zdy-timeline-item-children">{item.children}</div>
            </div>
          </li>
        );
      })}
      {pending != null && (
        <li className="zdy-timeline-item zdy-timeline-item--pending">
          <div className="zdy-timeline-item-head">
            <span className="zdy-timeline-item-dot" />
          </div>
          <div className="zdy-timeline-item-content">
            <div className="zdy-timeline-item-children">{pending}</div>
          </div>
        </li>
      )}
    </ul>
  );
};

export default Timeline;
