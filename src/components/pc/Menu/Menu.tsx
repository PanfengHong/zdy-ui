import React, { useLayoutEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import type { MenuProps, MenuItemProps, SubMenuProps, MenuMode, MenuTheme } from './types';
import { useMenuState } from '../../shared/Menu/useMenuState';
import type { MenuStateContextValue } from '../../shared/Menu/types';
import Icon from '../Icon/Icon';

import './Menu.less';

interface MenuContextType extends MenuStateContextValue {
  mode: MenuMode;
  theme: MenuTheme;
}

const MenuContext = React.createContext<MenuContextType | null>(null);

const useMenuContext = () => {
  const ctx = React.useContext(MenuContext);
  if (!ctx) throw new Error('Menu compound components must be used within Menu');
  return ctx;
};

const MenuItem: React.FC<MenuItemProps> = ({
  itemKey,
  icon,
  disabled = false,
  danger = false,
  onClick,
  className = '',
  style,
  children
}) => {
  const { mode, theme, isSelected, onSelect, inlineCollapsed } = useMenuContext();

  const handleClick = () => {
    if (disabled) return;
    onSelect(itemKey);
    onClick?.();
  };

  const renderInner = () => {
    if (inlineCollapsed && mode === 'inline') {
      return (
        <span className="zdy-menu-item-collapsed-icon">{icon}</span>
      );
    }
    return (
      <>
        {icon && <span className="zdy-menu-item-icon">{icon}</span>}
        <span className="zdy-menu-item-label">{children}</span>
      </>
    );
  };

  return (
    <li
      className={classNames(
        'zdy-menu-item',
        `zdy-menu-item--${mode}`,
        `zdy-menu-item--theme-${theme}`,
        {
          'zdy-menu-item--selected': isSelected(itemKey),
          'zdy-menu-item--disabled': disabled,
          'zdy-menu-item--danger': danger,
          'zdy-menu-item--collapsed': inlineCollapsed && mode === 'inline'
        },
        className
      )}
      style={style}
      onClick={handleClick}
    >
      {renderInner()}
    </li>
  );
};

const SubMenu: React.FC<SubMenuProps> = ({
  itemKey,
  icon,
  title,
  disabled = false,
  className = '',
  style,
  children
}) => {
  const menuContext = useMenuContext();
  const {
    mode,
    theme,
    isOpen,
    hasSelectedChild,
    toggleOpenKey,
    inlineCollapsed
  } = menuContext;

  // inline 展开时选中样式只落在实际选中项上，避免上级标题同时高亮；
  // 子菜单收起或折叠形态下，用上级标题提示当前有选中项。
  const isTitleSelected =
    hasSelectedChild(children) &&
    (mode !== 'inline' || inlineCollapsed || !isOpen(itemKey));

  const handleTitleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (disabled) return;
    // 折叠态下子菜单以悬浮层展示，点击标题不再切换展开状态
    if (mode === 'inline' && !inlineCollapsed) {
      toggleOpenKey(itemKey);
    }
  };

  const renderChildren = () => {
    if (mode === 'inline') {
      return (
        <ul
          className={classNames(
            'zdy-menu-sub',
            'zdy-menu-sub--inline',
            { 'zdy-menu-sub--open': isOpen(itemKey) }
          )}
        >
          {React.Children.map(children, child => {
            if (!React.isValidElement(child)) return null;
            return React.cloneElement(child as React.ReactElement<MenuItemProps | SubMenuProps>);
          })}
        </ul>
      );
    }

    if (mode === 'vertical') {
      return (
        <ul
          className={classNames(
            'zdy-menu-sub',
            'zdy-menu-sub--vertical',
            { 'zdy-menu-sub--open': isOpen(itemKey) }
          )}
        >
          {React.Children.map(children, child => {
            if (!React.isValidElement(child)) return null;
            return React.cloneElement(child as React.ReactElement<MenuItemProps | SubMenuProps>);
          })}
        </ul>
      );
    }

    if (mode === 'horizontal') {
      return (
        <ul
          className={classNames(
            'zdy-menu-sub',
            'zdy-menu-sub--horizontal',
            { 'zdy-menu-sub--open': isOpen(itemKey) }
          )}
        >
          {React.Children.map(children, child => {
            if (!React.isValidElement(child)) return null;
            return React.cloneElement(child as React.ReactElement<MenuItemProps | SubMenuProps>);
          })}
        </ul>
      );
    }

    return null;
  };

  if (inlineCollapsed && mode === 'inline') {
    return (
      <li
        className={classNames(
          'zdy-menu-submenu',
          'zdy-menu-submenu--inline-collapsed',
          `zdy-menu-submenu--theme-${theme}`,
          {
            'zdy-menu-submenu--open': isOpen(itemKey),
            'zdy-menu-submenu--disabled': disabled
          },
          className
        )}
        style={style}
      >
        <div
          className={classNames(
            'zdy-menu-submenu-title',
            'zdy-menu-submenu-title--inline-collapsed',
            { 'zdy-menu-submenu-title--selected': isTitleSelected }
          )}
          onClick={handleTitleClick}
        >
          {icon && <span className="zdy-menu-item-icon">{icon}</span>}
        </div>
        {/* 折叠态悬浮层：覆盖 inlineCollapsed，使子项正常显示图标与文字 */}
        <ul className="zdy-menu-sub zdy-menu-sub--collapsed">
          <MenuContext.Provider value={{ ...menuContext, inlineCollapsed: false }}>
            {React.Children.map(children, child => {
              if (!React.isValidElement(child)) return null;
              return React.cloneElement(child as React.ReactElement<MenuItemProps | SubMenuProps>);
            })}
          </MenuContext.Provider>
        </ul>
      </li>
    );
  }

  return (
    <li
      className={classNames(
        'zdy-menu-submenu',
        `zdy-menu-submenu--${mode}`,
        `zdy-menu-submenu--theme-${theme}`,
        {
          'zdy-menu-submenu--open': isOpen(itemKey),
          'zdy-menu-submenu--disabled': disabled
        },
        className
      )}
      style={style}
    >
      <div
        className={classNames(
          'zdy-menu-submenu-title',
          `zdy-menu-submenu-title--${mode}`,
          { 'zdy-menu-submenu-title--selected': isTitleSelected }
        )}
        onClick={handleTitleClick}
      >
        {icon && <span className="zdy-menu-item-icon">{icon}</span>}
        {!inlineCollapsed && <span className="zdy-menu-item-label">{title}</span>}
        <span className="zdy-menu-submenu-arrow">
          {mode === 'horizontal' ? <Icon type="chevron-down" size={16} /> : <Icon type="chevron-right" size={16} />}
        </span>
      </div>
      {renderChildren()}
    </li>
  );
};

const Menu: React.FC<MenuProps> & {
  Item: React.FC<MenuItemProps>;
  SubMenu: React.FC<SubMenuProps>;
} = ({
  mode = 'vertical',
  theme = 'light',
  selectedKeys: controlledSelectedKeys,
  defaultSelectedKeys = [],
  openKeys: controlledOpenKeys,
  defaultOpenKeys = [],
  inlineCollapsed: controlledInlineCollapsed,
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
    inlineCollapsed: controlledInlineCollapsed,
    onSelect,
    onOpenChange
  });

  const {
    selectedKeys,
    openKeys,
    inlineCollapsed,
    isSelected,
    isOpen,
    hasSelectedChild,
    onSelect: handleSelect,
    onOpenChange: handleOpenChange,
    toggleOpenKey
  } = menuState;

  const rootRef = useRef<HTMLUListElement>(null);
  const [inkStyle, setInkStyle] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(null);

  // 折叠/展开过程中禁用指示块过渡，让它逐帧跟随 Menu 宽度变化，避免与整体动效不同步
  const [inkTransitionEnabled, setInkTransitionEnabled] = useState(true);
  const prevCollapsedRef = useRef(inlineCollapsed);

  useLayoutEffect(() => {
    if (prevCollapsedRef.current === inlineCollapsed) return;
    prevCollapsedRef.current = inlineCollapsed;
    setInkTransitionEnabled(false);
    const timer = window.setTimeout(() => setInkTransitionEnabled(true), 300);
    return () => window.clearTimeout(timer);
  }, [inlineCollapsed]);

  // 参考 Tabs 的滑动指示块：测量顶层选中项，切换选中项时平滑过渡
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const update = () => {
      let target: HTMLElement | null = null;

      // inline 展开时指示块跟随实际选中项（可能位于二级菜单中），而不是上级标题
      if (mode === 'inline' && !inlineCollapsed) {
        const isVisible = (el: HTMLElement) => {
          let node: HTMLElement | null = el;
          while (node && node !== root) {
            if (
              node.classList.contains('zdy-menu-sub') &&
              !node.classList.contains('zdy-menu-sub--open')
            ) {
              return false;
            }
            node = node.parentElement;
          }
          return true;
        };
        target =
          Array.from(root.querySelectorAll<HTMLElement>('.zdy-menu-item--selected')).find(
            isVisible
          ) ?? null;
      }

      if (!target) {
        for (const child of Array.from(root.children)) {
          if (!(child instanceof HTMLElement)) continue;
          if (child.classList.contains('zdy-menu-item--selected')) {
            target = child;
            break;
          }
          if (child.classList.contains('zdy-menu-submenu')) {
            const title = child.querySelector<HTMLElement>('.zdy-menu-submenu-title--selected');
            if (title) {
              target = title;
              break;
            }
          }
        }
      }

      if (!target) {
        setInkStyle(null);
        return;
      }

      const rootRect = root.getBoundingClientRect();
      const rect = target.getBoundingClientRect();
      const next = {
        left: rect.left - rootRect.left,
        top: rect.top - rootRect.top,
        width: rect.width,
        height: rect.height
      };
      setInkStyle(prev =>
        prev &&
        prev.left === next.left &&
        prev.top === next.top &&
        prev.width === next.width &&
        prev.height === next.height
          ? prev
          : next
      );
    };

    update();

    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
    observer?.observe(root);
    window.addEventListener('resize', update);
    // 子菜单展开/收起过程中位置会变化，过渡结束后重新对齐指示块
    root.addEventListener('transitionend', update);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', update);
      root.removeEventListener('transitionend', update);
    };
  }, [selectedKeys, openKeys, mode, inlineCollapsed, children]);

  const contextValue: MenuContextType = {
    mode,
    theme,
    selectedKeys,
    openKeys,
    inlineCollapsed,
    isSelected,
    isOpen,
    hasSelectedChild,
    onSelect: handleSelect,
    onOpenChange: handleOpenChange,
    toggleOpenKey
  };

  const rootClass = classNames(
    'zdy-menu',
    `zdy-menu--${mode}`,
    `zdy-menu--theme-${theme}`,
    { 'zdy-menu--collapsed': inlineCollapsed && mode === 'inline' },
    className
  );

  const processedChildren = React.Children.map(children, child => {
    if (!React.isValidElement(child)) return child;
    return React.cloneElement(child as React.ReactElement<MenuItemProps | SubMenuProps>);
  });

  return (
    <MenuContext.Provider value={contextValue}>
      <ul className={rootClass} style={style} role="menu" ref={rootRef}>
        <li
          aria-hidden="true"
          className={classNames('zdy-menu-ink', `zdy-menu-ink--${mode}`, {
            'zdy-menu-ink--ready': inkStyle !== null,
            'zdy-menu-ink--no-transition': !inkTransitionEnabled
          })}
          style={
            inkStyle
              ? mode === 'horizontal'
                ? { width: inkStyle.width, transform: `translateX(${inkStyle.left}px)` }
                : {
                    width: inkStyle.width,
                    height: inkStyle.height,
                    transform: `translate3d(${inkStyle.left}px, ${inkStyle.top}px, 0)`
                  }
              : undefined
          }
        />
        {processedChildren}
      </ul>
    </MenuContext.Provider>
  );
};

Menu.Item = MenuItem;
Menu.SubMenu = SubMenu;

export default Menu;
