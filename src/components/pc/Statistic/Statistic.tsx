import type { ReactNode } from 'react';
import classNames from 'classnames';
import Icon from '../Icon/Icon';
import type { StatisticProps } from './types';

import './Statistic.less';

const Statistic = ({
  title,
  value = 0,
  precision,
  prefix,
  suffix,
  groupSeparator = ',',
  decimalSeparator = '.',
  formatter,
  valueStyle,
  loading = false,
  icon,
  iconVariant = 'primary',
  trend,
  trendValue,
  trendLabel,
  trendColor,
  className = '',
  style
}: StatisticProps) => {
  const formatValue = (val: number | string): string => {
    if (typeof val === 'string') return val;
    if (!Number.isFinite(val)) return '-';

    const fixed = precision === undefined ? String(val) : val.toFixed(Math.max(0, precision));
    const negative = fixed.startsWith('-');
    const unsigned = negative ? fixed.slice(1) : fixed;
    const [integer, decimal] = unsigned.split('.');
    const grouped = groupSeparator
      ? integer.replace(/\B(?=(\d{3})+(?!\d))/g, groupSeparator)
      : integer;
    const decimalPart = decimal ? `${decimalSeparator}${decimal}` : '';

    return `${negative ? '-' : ''}${grouped}${decimalPart}`;
  };

  const displayValue: ReactNode = formatter ? formatter(value) : formatValue(value);

  return (
    <div
      className={classNames('zdy-statistic', { 'zdy-statistic--loading': loading }, className)}
      style={style}
    >
      {icon != null && (
        <div className={classNames('zdy-statistic-icon', `zdy-statistic-icon--${iconVariant}`)}>
          {icon}
        </div>
      )}
      <div className="zdy-statistic-main">
        {title != null && <div className="zdy-statistic-title">{title}</div>}
        <div className="zdy-statistic-content" style={valueStyle}>
          {prefix != null && <span className="zdy-statistic-prefix">{prefix}</span>}
          {loading ? (
            <span className="zdy-statistic-value zdy-statistic-value--loading" />
          ) : (
            <span className="zdy-statistic-value">{displayValue}</span>
          )}
          {suffix != null && <span className="zdy-statistic-suffix">{suffix}</span>}
        </div>
        {trend != null && (
          <div
            className={classNames('zdy-statistic-trend', `zdy-statistic-trend--${trend}`)}
            style={trendColor ? { color: trendColor } : undefined}
          >
            <Icon type={trend === 'up' ? 'arrow-up' : 'arrow-down'} size={12} />
            {trendValue != null && (
              <span className="zdy-statistic-trend-value">{trendValue}</span>
            )}
            {trendLabel != null && (
              <span className="zdy-statistic-trend-label">{trendLabel}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Statistic;
