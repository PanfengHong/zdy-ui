import React from 'react';
import classNames from 'classnames';
import { StarIcon, useRate } from '../../shared/Rate';
import type { MRateProps } from './types';

import './MRate.less';

const MRate: React.FC<MRateProps> = ({
  count = 5,
  value,
  defaultValue = 0,
  allowHalf = false,
  allowClear = true,
  disabled = false,
  character,
  size = 'default',
  'aria-label': ariaLabel = '评分',
  onChange,
  className = '',
  style
}) => {
  const { getStarFill, select } = useRate({
    count,
    value,
    defaultValue,
    allowHalf,
    allowClear,
    disabled,
    onChange
  });

  const getRatio = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return rect.width ? (e.clientX - rect.left) / rect.width : 1;
  };

  const renderCharacter = (fill: number) => {
    if (character) {
      return (
        <span
          className={classNames('zdy-mobile-rate-character', {
            'zdy-mobile-rate-character--filled': fill > 0
          })}
        >
          {character}
        </span>
      );
    }
    return <StarIcon fill={fill} className="zdy-mobile-rate-star-icon" />;
  };

  const rootClass = classNames(
    'zdy-mobile-rate',
    `zdy-mobile-rate--${size}`,
    { 'zdy-mobile-rate--disabled': disabled },
    className
  );

  return (
    <div className={rootClass} style={style} role="radiogroup" aria-label={ariaLabel}>
      {Array.from({ length: count }, (_, i) => {
        const starIndex = i + 1;
        const fill = getStarFill(starIndex);

        return (
          <button
            key={i}
            type="button"
            className={classNames('zdy-mobile-rate-star', {
              'zdy-mobile-rate-star--active': fill > 0
            })}
            role="radio"
            aria-checked={fill > 0}
            aria-label={`${starIndex} 星`}
            disabled={disabled}
            onClick={(e) => select(starIndex, getRatio(e))}
          >
            <span className="zdy-mobile-rate-star-content">{renderCharacter(fill)}</span>
          </button>
        );
      })}
    </div>
  );
};

export default MRate;
