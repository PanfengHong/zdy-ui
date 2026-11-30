import React from 'react';
import classNames from 'classnames';
import { StarIcon, useRate } from '../../shared/Rate';
import type { RateProps } from './types';

import './Rate.less';

const Rate: React.FC<RateProps> = ({
  count = 5,
  value,
  defaultValue = 0,
  allowHalf = false,
  allowClear = true,
  disabled = false,
  character,
  size = 'default',
  tooltips = [],
  onChange,
  onHoverChange,
  className = '',
  style
}) => {
  const { getStarFill, getValueFromPosition, select, updateHover, clearHover } = useRate({
      count,
      value,
      defaultValue,
      allowHalf,
      allowClear,
      disabled,
      onChange,
      onHoverChange
    });

  const sizeMap = {
    small: 16,
    default: 20,
    large: 28
  };
  const starSize = sizeMap[size];

  const getRatio = (e: React.MouseEvent<HTMLLIElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return rect.width ? (e.clientX - rect.left) / rect.width : 1;
  };

  const renderCharacter = (fill: number) => {
    if (character) {
      return (
        <span
          className={classNames('zdy-rate-character', {
            'zdy-rate-character--filled': fill > 0
          })}
        >
          {character}
        </span>
      );
    }
    return <StarIcon fill={fill} />;
  };

  const rootClass = classNames(
    'zdy-rate',
    `zdy-rate--${size}`,
    { 'zdy-rate--disabled': disabled },
    className
  );

  return (
    <ul className={rootClass} style={style} onMouseLeave={clearHover}>
      {Array.from({ length: count }, (_, i) => {
        const starIndex = i + 1;
        const fill = getStarFill(starIndex);
        const tip = tooltips[i];

        return (
          <li
            key={i}
            className={classNames('zdy-rate-star', {
              'zdy-rate-star--active': fill > 0,
              'zdy-rate-star--has-tip': !!tip
            })}
            style={{ width: starSize, height: starSize }}
            onMouseMove={(e) => updateHover(getValueFromPosition(starIndex, getRatio(e)))}
            onClick={(e) => select(starIndex, getRatio(e))}
          >
            {tip && <div className="zdy-rate-star-tip">{tip}</div>}
            {renderCharacter(fill)}
          </li>
        );
      })}
    </ul>
  );
};

export default Rate;
