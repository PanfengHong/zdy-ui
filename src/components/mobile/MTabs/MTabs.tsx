import React, { useLayoutEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import { useTabs } from '../../shared/Tabs/useTabs';
import { usePointerDrag } from '../../../hooks/usePointerDrag';
import type { MTabsProps, MTabPaneProps } from './types';

import './MTabs.less';

// 触发内容区翻页的最小水平位移（px）
const SWIPE_THRESHOLD = 48;

const MTabPane: React.FC<MTabPaneProps> = ({ children }) => <>{children}</>;

const MTabs: React.FC<MTabsProps> & {
  TabPane: React.FC<MTabPaneProps>;
} = ({
  type = 'default',
  tabPosition = 'top',
  activeKey,
  defaultActiveKey,
  onChange,
  swipeable = true,
  scrollable = true,
  animated = true,
  className = '',
  style,
  children
}) => {
  const [inkStyle, setInkStyle] = useState<{ left: number; width: number } | null>(null);
  const navWrapRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const suppressClickUntilRef = useRef(0);

  const getTabPanes = () => {
    const panes: React.ReactNode[] = [];
    React.Children.forEach(children, (child) => {
      if (React.isValidElement(child)) panes.push(child);
    });
    return panes;
  };

  const tabs = getTabPanes();
  const options = tabs.map((tab) => {
    const pane = tab as React.ReactElement<MTabPaneProps>;
    return {
      key: pane.props.tabKey,
      disabled: pane.props.disabled
    };
  });

  const {
    activeKey: activeKeyFinal,
    handleTabClick,
    isActive,
    getAdjacentKey
  } = useTabs({ activeKey, defaultActiveKey, onChange, options });

  const activeIndex = Math.max(
    0,
    options.findIndex(option => option.key === activeKeyFinal)
  );

  // 指示条测量：与 PC Tabs 相同的滑动动效，但视觉尺寸由移动端样式决定。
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
  }, [activeKeyFinal, type, tabPosition, tabs.length]);

  // 激活项自动滚动到标签栏中间，适配横向滚动场景。
  useLayoutEffect(() => {
    if (!scrollable) return;
    const wrap = navWrapRef.current;
    const el = activeKeyFinal ? tabRefs.current[activeKeyFinal] : null;
    if (!wrap || !el) return;

    const left = el.offsetLeft - (wrap.clientWidth - el.offsetWidth) / 2;
    try {
      wrap.scrollTo({ left, behavior: 'smooth' });
    } catch {
      wrap.scrollLeft = left;
    }
  }, [activeKeyFinal, scrollable, tabs.length]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, key: string) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const nextKey = getAdjacentKey(key, event.key === 'ArrowRight' ? 1 : -1);
    if (!nextKey) return;
    handleTabClick(nextKey);
    tabRefs.current[nextKey]?.focus();
  };

  // 左右滑动内容区切换标签；纵向滑动仍交还页面滚动。
  const pointerDrag = usePointerDrag({
    enabled: swipeable,
    axis: 'x',
    minDistance: 8,
    axisRatio: 1.2,
    onEnd: (state) => {
      if (state.axis !== 'x' || Math.abs(state.dx) < SWIPE_THRESHOLD) return;
      suppressClickUntilRef.current = Date.now() + 400;
      const nextKey = getAdjacentKey(activeKeyFinal ?? '', state.dx < 0 ? 1 : -1);
      if (nextKey) handleTabClick(nextKey);
    }
  });

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    suppressClickUntilRef.current = 0;
    pointerDrag.onPointerDown(event);
  };

  const handleClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (Date.now() >= suppressClickUntilRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickUntilRef.current = 0;
  };

  const nav = (
    <div
      ref={navWrapRef}
      role="tablist"
      aria-label="选项卡"
      className={classNames('zdy-mobile-tabs-nav', {
        'zdy-mobile-tabs-nav--scrollable': scrollable
      })}
    >
      <span
        className={classNames('zdy-mobile-tabs-ink', {
          'zdy-mobile-tabs-ink--ready': inkStyle !== null
        })}
        style={
          inkStyle
            ? { width: inkStyle.width, transform: `translateX(${inkStyle.left}px)` }
            : undefined
        }
      />
      {tabs.map((tab) => {
        if (!React.isValidElement(tab)) return null;
        const pane = tab as React.ReactElement<MTabPaneProps>;
        const { tabKey, title, icon, badge, dot, disabled } = pane.props;
        const active = isActive(tabKey);

        return (
          <button
            type="button"
            key={tabKey}
            ref={el => {
              tabRefs.current[tabKey] = el;
            }}
            role="tab"
            aria-selected={active}
            aria-disabled={disabled || undefined}
            tabIndex={active ? 0 : -1}
            disabled={disabled}
            className={classNames('zdy-mobile-tabs-tab', {
              'zdy-mobile-tabs-tab--active': active,
              'zdy-mobile-tabs-tab--disabled': disabled
            })}
            onClick={() => handleTabClick(tabKey)}
            onKeyDown={event => handleKeyDown(event, tabKey)}
          >
            {icon && <span className="zdy-mobile-tabs-tab-icon">{icon}</span>}
            <span className="zdy-mobile-tabs-tab-label">
              {title}
              {dot && <span className="zdy-mobile-tabs-tab-dot" />}
              {badge !== undefined && badge !== null && (
                <span className="zdy-mobile-tabs-tab-badge">{badge}</span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );

  const content = (
    <div
      className="zdy-mobile-tabs-content"
      onPointerDown={handlePointerDown}
      onClickCapture={handleClickCapture}
    >
      <div
        className={classNames('zdy-mobile-tabs-content-track', {
          'zdy-mobile-tabs-content-track--animated': animated
        })}
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {tabs.map((tab) => {
          if (!React.isValidElement(tab)) return null;
          const pane = tab as React.ReactElement<MTabPaneProps>;
          const { tabKey, title, children: paneChildren } = pane.props;
          const active = isActive(tabKey);

          return (
            <div
              key={tabKey}
              className="zdy-mobile-tabs-content-item"
              role="tabpanel"
              aria-hidden={!active}
              aria-label={typeof title === 'string' ? title : undefined}
            >
              {paneChildren}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div
      className={classNames(
        'zdy-mobile-tabs',
        `zdy-mobile-tabs--${type}`,
        `zdy-mobile-tabs--${tabPosition}`,
        className
      )}
      style={style}
    >
      {tabPosition === 'top' ? (
        <>
          {nav}
          {content}
        </>
      ) : (
        <>
          {content}
          {nav}
        </>
      )}
    </div>
  );
};

MTabs.TabPane = MTabPane;

export default MTabs;
