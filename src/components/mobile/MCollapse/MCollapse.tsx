import React from 'react';
import classNames from 'classnames';
import { useCollapseHeight } from '../../shared/Collapse/useCollapseHeight';
import { useCollapseState } from '../../shared/Collapse/useCollapseState';
import Icon from '../../shared/Icon/Icon';
import type { MCollapseProps, MCollapsePanelProps } from './types';

import './MCollapse.less';

const MCollapsePanel: React.FC<MCollapsePanelProps> = () => null;

type PanelContentType = MCollapsePanelProps;

const PanelContent: React.FC<{
  panel: PanelContentType;
  isActive: boolean;
  expandIcon?: React.ReactNode;
  expandIconPosition: 'start' | 'end';
  renderContent: boolean;
  onToggle: (key: string) => void;
}> = ({ panel, isActive, expandIcon, expandIconPosition, renderContent, onToggle }) => {
  const {
    panelKey,
    header,
    disabled,
    extra,
    showArrow = true,
    collapsible = 'header',
    children
  } = panel;

  const { contentRef, contentHeight, hidden } = useCollapseHeight(isActive, 220);

  const showArrowIcon = showArrow && collapsible !== false;
  const isDisabled = disabled || collapsible === 'disabled';
  const headerClickable = !isDisabled && collapsible === 'header';

  const handleHeaderClick = () => {
    if (headerClickable) onToggle(panelKey);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!headerClickable) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onToggle(panelKey);
    }
  };

  const defaultExpandIcon =
    expandIcon !== undefined ? expandIcon : <Icon type="chevron-right" size={16} color="currentColor" />;
  // destroyInactivePanel 的内容等收起动画结束后再卸载，避免动画过程中高度塌陷
  const childrenNode = renderContent || !hidden ? children : null;

  return (
    <div
      className={classNames('zdy-mobile-collapse-item', {
        'zdy-mobile-collapse-item--active': isActive,
        'zdy-mobile-collapse-item--disabled': isDisabled
      })}
    >
      <div
        className={classNames('zdy-mobile-collapse-header', {
          'zdy-mobile-collapse-header--clickable': headerClickable,
          'zdy-mobile-collapse-header--end': expandIconPosition === 'end'
        })}
        role="button"
        tabIndex={headerClickable ? 0 : -1}
        onClick={handleHeaderClick}
        onKeyDown={handleKeyDown}
        aria-expanded={isActive}
        aria-disabled={isDisabled}
      >
        {showArrowIcon && expandIconPosition === 'start' && (
          <span
            className={classNames('zdy-mobile-collapse-arrow', {
              'zdy-mobile-collapse-arrow--active': isActive
            })}
          >
            {defaultExpandIcon}
          </span>
        )}
        <span className="zdy-mobile-collapse-header-text">{header}</span>
        {extra && (
          <span className="zdy-mobile-collapse-extra" onClick={event => event.stopPropagation()}>
            {extra}
          </span>
        )}
        {showArrowIcon && expandIconPosition === 'end' && (
          <span
            className={classNames('zdy-mobile-collapse-arrow', {
              'zdy-mobile-collapse-arrow--active': isActive
            })}
          >
            {defaultExpandIcon}
          </span>
        )}
      </div>
      <div
        ref={contentRef}
        className={classNames('zdy-mobile-collapse-content', {
          'zdy-mobile-collapse-content--hidden': hidden
        })}
        style={{ height: contentHeight === undefined ? 'auto' : contentHeight }}
        aria-hidden={hidden}
      >
        <div className="zdy-mobile-collapse-content-box">{childrenNode}</div>
      </div>
    </div>
  );
};

const MCollapse: React.FC<MCollapseProps> & {
  Panel: React.FC<MCollapsePanelProps>;
} = ({
  activeKey,
  defaultActiveKey,
  accordion = false,
  bordered = true,
  ghost = false,
  expandIcon,
  expandIconPosition = 'end',
  destroyInactivePanel = false,
  onChange,
  className = '',
  style,
  children
}) => {
  const { isActive, toggle, shouldRender } = useCollapseState({
    activeKey,
    defaultActiveKey,
    accordion,
    destroyInactivePanel,
    onChange
  });

  const panels: PanelContentType[] = [];
  React.Children.forEach(children, child => {
    if (React.isValidElement(child) && child.type === MCollapsePanel) {
      panels.push(child.props as MCollapsePanelProps);
    }
  });

  return (
    <div
      className={classNames('zdy-mobile-collapse', className, {
        'zdy-mobile-collapse--bordered': bordered && !ghost,
        'zdy-mobile-collapse--ghost': ghost
      })}
      style={style}
    >
      {panels.map(panel => {
        const active = isActive(panel.panelKey);
        return (
          <PanelContent
            key={panel.panelKey}
            panel={panel}
            isActive={active}
            renderContent={shouldRender(panel, active)}
            expandIcon={expandIcon}
            expandIconPosition={expandIconPosition}
            onToggle={toggle}
          />
        );
      })}
    </div>
  );
};

MCollapse.Panel = MCollapsePanel;

export default MCollapse;
