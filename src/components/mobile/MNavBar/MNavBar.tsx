import React, { useState } from 'react';
import classNames from 'classnames';
import type { MNavBarItem, MNavBarProps } from './types';

import './MNavBar.less';

const MNavBar: React.FC<MNavBarProps> = ({
  placement = 'bottom',
  items = [],
  value,
  defaultValue,
  onChange,
  title,
  left,
  right,
  fixed = false,
  safeArea = false,
  className = '',
  style,
  children,
}) => {
  const isControlled = value !== undefined;
  const firstEnabledKey = items.find(item => !item.disabled)?.key;
  const [innerValue, setInnerValue] = useState(defaultValue ?? firstEnabledKey ?? '');
  const currentKey = isControlled ? value : innerValue;

  const handleSelect = (item: MNavBarItem) => {
    if (item.disabled) return;
    if (!isControlled) setInnerValue(item.key);
    onChange?.(item.key);
  };

  const renderItem = (item: MNavBarItem) => {
    const active = item.key === currentKey;
    const badges = (
      <>
        {item.dot && <span className="zdy-mobile-navbar-item-dot" />}
        {item.badge !== undefined && item.badge !== null && (
          <span className="zdy-mobile-navbar-item-badge">{item.badge}</span>
        )}
      </>
    );

    return (
      <button
        key={item.key}
        type="button"
        className={classNames('zdy-mobile-navbar-item', {
          'zdy-mobile-navbar-item--active': active,
          'zdy-mobile-navbar-item--disabled': item.disabled,
        })}
        aria-current={active ? 'page' : undefined}
        aria-disabled={item.disabled || undefined}
        disabled={item.disabled}
        onClick={() => handleSelect(item)}
      >
        {item.icon && (
          <span className="zdy-mobile-navbar-item-icon">
            {item.icon}
            {badges}
          </span>
        )}
        <span className="zdy-mobile-navbar-item-label">
          {item.label}
          {!item.icon && badges}
        </span>
      </button>
    );
  };

  const navItems = items.length ? (
    <div className="zdy-mobile-navbar-items">{items.map(renderItem)}</div>
  ) : null;

  const topBar = (
    <div className="zdy-mobile-navbar-top">
      <div className="zdy-mobile-navbar-slot zdy-mobile-navbar-slot--left">{left}</div>
      <div className="zdy-mobile-navbar-title">{title ?? children}</div>
      <div className="zdy-mobile-navbar-slot zdy-mobile-navbar-slot--right">{right}</div>
    </div>
  );

  return (
    <nav
      role="navigation"
      aria-label={placement === 'top' ? '顶部导航栏' : '底部导航栏'}
      className={classNames(
        'zdy-mobile-navbar',
        `zdy-mobile-navbar--${placement}`,
        {
          'zdy-mobile-navbar--fixed': fixed,
          'zdy-mobile-navbar--safe-area': safeArea,
        },
        className
      )}
      style={style}
    >
      {placement === 'top' ? (
        <>
          {topBar}
          {navItems}
        </>
      ) : (
        navItems ?? children
      )}
    </nav>
  );
};

export default MNavBar;
