import classNames from 'classnames';
import type { CSSProperties } from 'react';
import type { BadgeBaseProps, BadgeStatus } from './types';

const STATUS_COLORS: Record<BadgeStatus, string> = {
  success: 'var(--zdy-color-success)',
  processing: 'var(--zdy-color-primary)',
  error: 'var(--zdy-color-danger)',
  warning: 'var(--zdy-color-warning)',
  default: 'var(--zdy-text-color-disabled)'
};

/**
 * PC Badge 与移动端 MBadge 共用的渲染内核。
 * 两端仅在 class 前缀与样式尺寸上存在差异，徽标计算与结构完全一致。
 */
const BadgeBase = ({
  prefix,
  count,
  overflowCount = 99,
  dot = false,
  showZero = false,
  status,
  text,
  color,
  offset,
  size = 'default',
  children,
  className = '',
  style
}: BadgeBaseProps) => {
  const isStatus = status != null;
  const hasCount = count != null && (count > 0 || (count === 0 && showZero));
  const showCount = !isStatus && !dot && hasCount;
  const showDot = !isStatus && dot;

  const countText = showCount && count != null
    ? (count > overflowCount ? `${overflowCount}+` : count)
    : null;

  // 徽标中心对齐元素右上角，一半内一半外；offset 在此基础上叠加
  const [offsetX, offsetY] = offset ?? [0, 0];
  const indicatorStyle: CSSProperties = {};
  if (color && !isStatus) indicatorStyle.background = color;
  if (children != null) {
    indicatorStyle.transform = `translate(calc(50% + ${offsetX}px), calc(-50% + ${offsetY}px))`;
  } else if (offset) {
    indicatorStyle.transform = `translate(${offsetX}px, ${offsetY}px)`;
  }

  return (
    <span
      className={classNames(
        prefix,
        `${prefix}--${size}`,
        {
          [`${prefix}--standalone`]: children == null,
          [`${prefix}--has-status`]: isStatus
        },
        className
      )}
      style={style}
    >
      {children != null && <span className={`${prefix}-children`}>{children}</span>}

      {isStatus ? (
        <span className={`${prefix}-status`}>
          <span
            className={`${prefix}-status-dot`}
            style={{ background: color ?? STATUS_COLORS[status] }}
          />
          {text != null && <span className={`${prefix}-status-text`}>{text}</span>}
        </span>
      ) : (
        (showCount || showDot) && (
          <sup
            className={classNames(`${prefix}-indicator`, {
              [`${prefix}-count`]: showCount,
              [`${prefix}-dot`]: showDot
            })}
            style={indicatorStyle}
          >
            {showCount ? countText : null}
          </sup>
        )
      )}
    </span>
  );
};

export default BadgeBase;
