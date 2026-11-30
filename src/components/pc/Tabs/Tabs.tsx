import React, { useLayoutEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import { useTabs } from '../../shared/Tabs/useTabs';
import type { BaseTabsProps, TabPaneProps } from './types';
import TabPane from './TabPane';

import './Tabs.less';

const Tabs: React.FC<BaseTabsProps> & {
  TabPane: React.FC<TabPaneProps>;
} = ({
  type = 'default',
  size = 'default',
  activeKey,
  defaultActiveKey,
  onChange,
  className = '',
  style,
  children
}) => {
  // 滑动指示块的位置与宽度（视觉层逻辑保留在 PC 端）
  const [inkStyle, setInkStyle] = useState<{ left: number; width: number } | null>(null);
  const navWrapRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const getTabPanes = () => {
    const panes: React.ReactNode[] = [];
    React.Children.forEach(children, (child) => {
      if (React.isValidElement(child)) {
        panes.push(child);
      }
    });
    return panes;
  };

  const tabs = getTabPanes();
  const options = tabs.map((tab) => {
    const tabPane = tab as React.ReactElement<TabPaneProps>;
    return {
      key: tabPane.props.tabKey,
      disabled: tabPane.props.disabled
    };
  });

  // 激活项状态、禁用守卫和键盘相邻项查找统一走共享 hook。
  const {
    activeKey: activeKeyFinal,
    handleTabClick,
    isActive,
    getAdjacentKey
  } = useTabs({ activeKey, defaultActiveKey, onChange, options });

  // 激活项变化或容器尺寸变化时重新测量指示块
  useLayoutEffect(() => {
    const update = () => {
      const el = activeKeyFinal ? tabRefs.current[activeKeyFinal] : null;
      if (!el) return;
      setInkStyle({ left: el.offsetLeft, width: el.offsetWidth });
    };

    update();

    const wrap = navWrapRef.current;
    if (!wrap || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update);
      return () => window.removeEventListener('resize', update);
    }

    const observer = new ResizeObserver(update);
    observer.observe(wrap);
    return () => observer.disconnect();
  }, [activeKeyFinal, type, size, tabs.length]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>, key: string) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const nextKey = getAdjacentKey(key, event.key === 'ArrowRight' ? 1 : -1);
    if (!nextKey) return;
    handleTabClick(nextKey);
    tabRefs.current[nextKey]?.focus();
  };

  return (
    <div
      className={classNames('zdy-tabs', `zdy-tabs--${type}`, className, {
        [`zdy-tabs--${size}`]: size !== 'default'
      })}
      style={style}
    >
      <div className="zdy-tabs-nav">
        <div className="zdy-tabs-nav-wrap" ref={navWrapRef} role="tablist">
          <span
            className={classNames('zdy-tabs-ink', {
              'zdy-tabs-ink--ready': inkStyle !== null
            })}
            style={
              inkStyle
                ? { width: inkStyle.width, transform: `translateX(${inkStyle.left}px)` }
                : undefined
            }
          />
          {tabs.map((tab) => {
            if (!React.isValidElement(tab)) return null;
            const tabPane = tab as React.ReactElement<TabPaneProps>;
            const { tabKey, title, disabled } = tabPane.props;
            const active = isActive(tabKey);
            return (
              <div
                key={tabKey}
                ref={el => {
                  tabRefs.current[tabKey] = el;
                }}
                className={classNames('zdy-tabs-tab', {
                  'zdy-tabs-tab--active': active,
                  'zdy-tabs-tab--disabled': disabled
                })}
                role="tab"
                aria-selected={active}
                aria-disabled={disabled || undefined}
                tabIndex={active ? 0 : -1}
                onClick={() => handleTabClick(tabKey)}
                onKeyDown={event => handleKeyDown(event, tabKey)}
              >
                {title}
              </div>
            );
          })}
        </div>
      </div>
      <div className="zdy-tabs-content">
        {tabs.map((tab) => {
          if (!React.isValidElement(tab)) return null;
          const tabPane = tab as React.ReactElement<TabPaneProps>;
          const { tabKey, children: tabChildren } = tabPane.props;
          const active = isActive(tabKey);
          return (
            <div
              key={tabKey}
              className={classNames('zdy-tabs-content-item', {
                'zdy-tabs-content-item--active': active
              })}
              role="tabpanel"
              aria-hidden={!active}
            >
              {active && tabChildren}
            </div>
          );
        })}
      </div>
    </div>
  );
};

Tabs.TabPane = TabPane;

export default Tabs;
