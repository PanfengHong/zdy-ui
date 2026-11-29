import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';
import { useBodyScrollLock } from '../../../hooks/useBodyScrollLock';
import { useControllableState } from '../../../hooks/useControllableState';
import { useEscapeKey } from '../../../hooks/useEscapeKey';
import { useMenuState } from '../../shared/Menu/useMenuState';
import type { MenuStateContextValue, MenuKey } from '../../shared/Menu/types';
import type { MMenuProps, MMenuItemProps, MSubMenuProps } from './types';

import './MMenu.less';

// 与样式表中的退出动画时长保持一致
const ANIMATION_DURATION = 220;

type MMenuContextType = MenuStateContextValue;

const MMenuContext = React.createContext<MMenuContextType | null>(null);

const useMMenuContext = () => {
  const ctx = React.useContext(MMenuContext);
  if (!ctx) throw new Error('MMenu compound components must be used within MMenu');
  return ctx;
};

const MMenuItem: React.FC<MMenuItemProps> = ({
  itemKey,
  icon,
  disabled = false,
  danger = false,
  onClick,
  className = '',
  style,
  children
}) => {
  const { isSelected, onSelect } = useMMenuContext();
  const selected = isSelected(itemKey);

  const handleClick = (event: React.MouseEvent<HTMLLIElement>) => {
    event.stopPropagation();
    if (disabled) return;
    onSelect(itemKey);
    onClick?.();
  };

  return (
    <li
      className={classNames(
        'zdy-mobile-menu-item',
        {
          'zdy-mobile-menu-item--selected': selected,
          'zdy-mobile-menu-item--disabled': disabled,
          'zdy-mobile-menu-item--danger': danger
        },
        className
      )}
      style={style}
      role="menuitem"
      aria-current={selected ? 'page' : undefined}
      aria-disabled={disabled}
      onClick={handleClick}
    >
      {icon && <span className="zdy-mobile-menu-item-icon">{icon}</span>}
      <span className="zdy-mobile-menu-item-label">{children}</span>
    </li>
  );
};

const MMenuSubMenu: React.FC<MSubMenuProps> = ({
  itemKey,
  icon,
  title,
  disabled = false,
  className = '',
  style,
  children
}) => {
  const { isOpen, hasSelectedChild, toggleOpenKey } = useMMenuContext();
  const opened = isOpen(itemKey);
  const selected = hasSelectedChild(children);

  const handleTitleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
    if (disabled) return;
    toggleOpenKey(itemKey);
  };

  return (
    <li
      className={classNames(
        'zdy-mobile-menu-submenu',
        {
          'zdy-mobile-menu-submenu--open': opened,
          'zdy-mobile-menu-submenu--disabled': disabled,
          'zdy-mobile-menu-submenu--selected': selected
        },
        className
      )}
      style={style}
      role="none"
    >
      <div
        className="zdy-mobile-menu-submenu-title"
        role="menuitem"
        aria-expanded={opened}
        aria-disabled={disabled}
        onClick={handleTitleClick}
      >
        {icon && <span className="zdy-mobile-menu-item-icon">{icon}</span>}
        <span className="zdy-mobile-menu-item-label">{title}</span>
        <span className="zdy-mobile-menu-submenu-arrow" />
      </div>
      {opened && (
        <ul className="zdy-mobile-menu-submenu-list" role="menu">
          {children}
        </ul>
      )}
    </li>
  );
};

const MMenu: React.FC<MMenuProps> & {
  Item: React.FC<MMenuItemProps>;
  SubMenu: React.FC<MSubMenuProps>;
} = ({
  visible,
  defaultVisible = false,
  inline = false,
  placement = 'left',
  title,
  width,
  maskClosable = true,
  closable = true,
  keyboard = true,
  closeOnSelect = true,
  selectedKeys: controlledSelectedKeys,
  defaultSelectedKeys = [],
  openKeys: controlledOpenKeys,
  defaultOpenKeys = [],
  onSelect,
  onOpenChange,
  onClose,
  className = '',
  style,
  children
}) => {
  const [visibleState, setVisible] = useControllableState<boolean>({
    value: visible,
    defaultValue: defaultVisible,
    onChange: next => {
      if (!next) onClose?.();
    }
  });
  const open = Boolean(visibleState);

  const menuState = useMenuState({
    selectedKeys: controlledSelectedKeys,
    defaultSelectedKeys,
    openKeys: controlledOpenKeys,
    defaultOpenKeys,
    onSelect,
    onOpenChange
  });

  const close = useCallback(() => setVisible(false), [setVisible]);

  const handleSelect = useCallback(
    (key: MenuKey) => {
      menuState.onSelect(key);
      if (closeOnSelect) close();
    },
    [close, closeOnSelect, menuState]
  );

  useEscapeKey(open && keyboard, close);
  useBodyScrollLock(open, inline);

  // 打开时立即挂载，关闭后延迟卸载以播放退出动画
  const [rendered, setRendered] = useState(open);
  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open && !rendered) setRendered(true);
  }

  useEffect(() => {
    if (open || !rendered) return;
    const timer = window.setTimeout(() => setRendered(false), ANIMATION_DURATION);
    return () => window.clearTimeout(timer);
  }, [open, rendered]);

  if (!rendered) return null;

  const contextValue: MMenuContextType = {
    selectedKeys: menuState.selectedKeys,
    openKeys: menuState.openKeys,
    inlineCollapsed: menuState.inlineCollapsed,
    isSelected: menuState.isSelected,
    isOpen: menuState.isOpen,
    hasSelectedChild: menuState.hasSelectedChild,
    onSelect: handleSelect,
    onOpenChange: menuState.onOpenChange,
    toggleOpenKey: menuState.toggleOpenKey
  };

  const panelStyle: React.CSSProperties | undefined =
    width === undefined ? style : { ...style, width };

  const overlay = (
    <div
      className={classNames('zdy-mobile-menu-root', `zdy-mobile-menu-root--placement-${placement}`, {
        'zdy-mobile-menu-root--inline': inline,
        'zdy-mobile-menu-root--closing': !open
      })}
    >
      <div className="zdy-mobile-menu-mask" onClick={maskClosable ? close : undefined} />
      <div
        className={classNames('zdy-mobile-menu-panel', className)}
        style={panelStyle}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === 'string' ? title : '菜单'}
      >
        {(title || closable) && (
          <div className="zdy-mobile-menu-header">
            {title && <div className="zdy-mobile-menu-title">{title}</div>}
            {closable && (
              <button
                type="button"
                className="zdy-mobile-menu-close"
                aria-label="关闭菜单"
                onClick={close}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
          </div>
        )}

        <MMenuContext.Provider value={contextValue}>
          <ul className="zdy-mobile-menu-list" role="menu">
            {children}
          </ul>
        </MMenuContext.Provider>
      </div>
    </div>
  );

  return inline ? overlay : createPortal(overlay, document.body);
};

MMenu.Item = MMenuItem;
MMenu.SubMenu = MMenuSubMenu;

export default MMenu;
