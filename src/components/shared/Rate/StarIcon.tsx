import React, { useId } from 'react';
import classNames from 'classnames';
import type { RateStarIconProps } from './types';

const StarIcon: React.FC<RateStarIconProps> = ({ fill, className = '' }) => {
  const gradientId = `zdy-rate-half-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const iconClass = classNames('zdy-rate-star-icon', className);

  if (fill === 0) {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} width="100%" height="100%" aria-hidden="true">
        <path
          d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (fill === 0.5) {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId}>
            <stop offset="50%" stopColor="currentColor" />
            <stop offset="50%" stopColor="transparent" />
          </linearGradient>
        </defs>
        <path
          d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
          fill={`url(#${gradientId})`}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={iconClass} width="100%" height="100%" aria-hidden="true">
      <path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default StarIcon;
