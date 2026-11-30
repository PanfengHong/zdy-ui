import React from 'react';
import classNames from 'classnames';
import { useMenuState } from '../../shared/Menu/useMenuState';
import type { MenuStateContextValue } from '../../shared/Menu/types';
import type { MMenuProps, MMenuItemProps, MSubMenuProps } from './types';

import './MMenu.less';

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
  selectedKeys: controlledSelectedKeys,
  defaultSelectedKeys = [],
  openKeys: controlledOpenKeys,
  defaultOpenKeys = [],
  onSelect,
  onOpenChange,
  className = '',
  style,
  children
}) => {
  const menuState = useMenuState({
    selectedKeys: controlledSelectedKeys,
    defaultSelectedKeys,
    openKeys: controlledOpenKeys,
    defaultOpenKeys,
    onSelect,
    onOpenChange
  });

  const contextValue: MMenuContextType = {
    selectedKeys: menuState.selectedKeys,
    openKeys: menuState.openKeys,
    inlineCollapsed: menuState.inlineCollapsed,
    isSelected: menuState.isSelected,
    isOpen: menuState.isOpen,
    hasSelectedChild: menuState.hasSelectedChild,
    onSelect: menuState.onSelect,
    onOpenChange: menuState.onOpenChange,
    toggleOpenKey: menuState.toggleOpenKey
  };

  return (
    <MMenuContext.Provider value={contextValue}>
      <ul className={classNames('zdy-mobile-menu-list', className)} style={style} role="menu">
        {children}
      </ul>
    </MMenuContext.Provider>
  );
};

MMenu.Item = MMenuItem;
MMenu.SubMenu = MMenuSubMenu;

export default MMenu;
