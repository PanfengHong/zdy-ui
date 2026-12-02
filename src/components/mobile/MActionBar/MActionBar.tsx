import React, { useState } from 'react';
import classNames from 'classnames';
import Icon from '../../shared/Icon/Icon';
import MButton from '../MButton/MButton';
import MActionSheetGrid from '../MActionSheetGrid/MActionSheetGrid';
import type { MActionSheetGridAction } from '../MActionSheetGrid/types';
import type {
  MActionBarAction,
  MActionBarIconAction,
  MActionBarProps,
} from './types';

import './MActionBar.less';

const MActionBar: React.FC<MActionBarProps> = ({
  iconActions = [],
  maxIconActions = 3,
  actions = [],
  onAction,
  fixed = false,
  safeArea = true,
  divider = false,
  sheetInline = false,
  className = '',
  style,
  children,
}) => {
  const [moreOpen, setMoreOpen] = useState(false);

  const maxVisible = Math.max(1, maxIconActions);
  const hasOverflow = iconActions.length > maxVisible;
  const visibleIconActions = hasOverflow
    ? iconActions.slice(0, maxVisible - 1)
    : iconActions;
  const overflowIconActions = hasOverflow
    ? iconActions.slice(maxVisible - 1)
    : [];
  const hasIcons = visibleIconActions.length > 0 || hasOverflow;
  const hasActions = actions.length > 0 || children !== undefined;

  const handleIconAction = (action: MActionBarIconAction) => {
    if (action.disabled) return;
    action.onClick?.();
    onAction?.(action.key);
  };

  const handleAction = (action: MActionBarAction) => {
    if (action.disabled || action.loading) return;
    action.onClick?.();
    onAction?.(action.key);
  };

  const moreActions: MActionSheetGridAction[] = overflowIconActions.map(action => ({
    ...action,
    onClick: () => handleIconAction(action),
  }));

  const renderIconButton = (action: MActionBarIconAction) => (
    <button
      key={action.key}
      type="button"
      className={classNames('zdy-mobile-action-bar-icon-button', {
        'zdy-mobile-action-bar-icon-button--disabled': action.disabled,
      })}
      aria-label={action.label}
      title={action.label}
      aria-disabled={action.disabled || undefined}
      disabled={action.disabled}
      onClick={() => handleIconAction(action)}
    >
      <span
        className="zdy-mobile-action-bar-icon"
        style={action.color && !action.disabled ? { color: action.color } : undefined}
      >
        {action.icon}
        {action.dot && <span className="zdy-mobile-action-bar-icon-dot" />}
        {action.badge !== undefined && action.badge !== null && (
          <span className="zdy-mobile-action-bar-icon-badge">{action.badge}</span>
        )}
      </span>
      <span className="zdy-mobile-action-bar-icon-label">{action.label}</span>
    </button>
  );

  return (
    <>
      <div
        role="toolbar"
        aria-label="底部操作栏"
        className={classNames(
          'zdy-mobile-action-bar',
          {
            'zdy-mobile-action-bar--fixed': fixed,
            'zdy-mobile-action-bar--safe-area': safeArea,
          },
          className
        )}
        style={style}
      >
        {hasIcons && (
          <div className="zdy-mobile-action-bar-icons">
            {hasOverflow && (
              <button
                type="button"
                className={classNames('zdy-mobile-action-bar-icon-button', {
                  'zdy-mobile-action-bar-icon-button--active': moreOpen,
                })}
                aria-label="更多"
                aria-haspopup="dialog"
                aria-expanded={moreOpen}
                title="更多"
                onClick={() => setMoreOpen(true)}
              >
                <span className="zdy-mobile-action-bar-icon">
                  <Icon type="more-horizontal" size={22} />
                </span>
                <span className="zdy-mobile-action-bar-icon-label">更多</span>
              </button>
            )}
            {visibleIconActions.map(renderIconButton)}
          </div>
        )}

        {divider && hasIcons && hasActions && (
          <span className="zdy-mobile-action-bar-divider" />
        )}

        {actions.length > 0 && (
          <div className="zdy-mobile-action-bar-actions">
            {actions.map(action => (
              <MButton
                key={action.key}
                type={action.type ?? 'default'}
                shape="round"
                disabled={action.disabled}
                loading={action.loading}
                onClick={() => handleAction(action)}
              >
                {action.label}
              </MButton>
            ))}
          </div>
        )}

        {children !== undefined && (
          <div className="zdy-mobile-action-bar-extra">{children}</div>
        )}
      </div>

      <MActionSheetGrid
        inline={sheetInline}
        visible={moreOpen}
        title="更多操作"
        actions={moreActions}
        cancelText={null}
        onClose={() => setMoreOpen(false)}
      />
    </>
  );
};

export default MActionBar;
