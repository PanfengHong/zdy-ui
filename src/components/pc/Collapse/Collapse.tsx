import React from 'react';
import classNames from 'classnames';
import type { CollapseProps, CollapsePanelProps } from './types';
import { useCollapseHeight } from '../../shared/Collapse/useCollapseHeight';
import { useCollapseState } from '../../shared/Collapse/useCollapseState';
import Icon from '../Icon/Icon';

import './Collapse.less';

const CollapsePanel: React.FC<CollapsePanelProps> = () => null;

type PanelContentType = CollapsePanelProps;

const PanelContent: React.FC<{
  panel: PanelContentType;
  isActive: boolean;
  expandIcon?: React.ReactNode;
  expandIconPosition: 'start' | 'end';
  shouldRender: boolean;
  onToggle: (key: string) => void;
}> = ({ panel, isActive, expandIcon, expandIconPosition, shouldRender, onToggle }) => {
  const {
    panelKey,
    header,
    disabled,
    extra,
    showArrow = true,
    collapsible = 'header',
    children,
  } = panel;

  const { contentRef, contentHeight, hidden } = useCollapseHeight(isActive, 300);

  const showArrowIcon = showArrow && collapsible !== false;
  const isDisabled = disabled || collapsible === 'disabled';
  const headerClickable = !isDisabled && collapsible === 'header';

  const handleHeaderClick = () => {
    if (!headerClickable) return;
    onToggle(panelKey);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!headerClickable) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle(panelKey);
    }
  };

  const defaultExpandIcon = expandIcon !== undefined ? expandIcon : (
    <Icon type="chevron-right" size={14} color="currentColor" />
  );

  const childrenNode = shouldRender || !hidden ? children : null;

  return (
    <div
      className={classNames('zdy-collapse-item', {
        'zdy-collapse-item--active': isActive,
        'zdy-collapse-item--disabled': isDisabled,
      })}
    >
      <div
        className={classNames('zdy-collapse-header', {
          'zdy-collapse-header--clickable': headerClickable,
          'zdy-collapse-header--end': expandIconPosition === 'end',
        })}
        role="button"
        tabIndex={headerClickable ? 0 : -1}
        onClick={handleHeaderClick}
        onKeyDown={handleKeyDown}
        aria-expanded={isActive}
        aria-disabled={isDisabled}
      >
        {showArrowIcon && expandIconPosition === 'start' && (
          <span className={classNames('zdy-collapse-arrow', { 'zdy-collapse-arrow--active': isActive })}>
            {defaultExpandIcon}
          </span>
        )}
        <span className="zdy-collapse-header-text">{header}</span>
        {extra && <span className="zdy-collapse-extra" onClick={(e) => e.stopPropagation()}>{extra}</span>}
        {showArrowIcon && expandIconPosition === 'end' && (
          <span className={classNames('zdy-collapse-arrow', { 'zdy-collapse-arrow--active': isActive })}>
            {defaultExpandIcon}
          </span>
        )}
      </div>
      <div
        ref={contentRef}
        className={classNames('zdy-collapse-content', { 'zdy-collapse-content--hidden': hidden })}
        style={{
          height: contentHeight === undefined ? 'auto' : contentHeight,
        }}
        aria-hidden={hidden}
      >
        <div className="zdy-collapse-content-box">{childrenNode}</div>
      </div>
    </div>
  );
};

const Collapse: React.FC<CollapseProps> & {
  Panel: React.FC<CollapsePanelProps>;
} = ({
  activeKey,
  defaultActiveKey,
  accordion = false,
  bordered = true,
  ghost = false,
  expandIcon,
  expandIconPosition = 'start',
  destroyInactivePanel = false,
  onChange,
  className = '',
  style,
  children,
}) => {
  const { isActive, toggle, shouldRender } = useCollapseState({
    activeKey,
    defaultActiveKey,
    accordion,
    destroyInactivePanel,
    onChange
  });

  // 提取所有 Panel 子节点
  const panels: PanelContentType[] = [];
  React.Children.forEach(children, (child) => {
    if (React.isValidElement(child) && child.type === CollapsePanel) {
      const props = child.props as CollapsePanelProps;
      panels.push({
        panelKey: props.panelKey,
        header: props.header,
        disabled: props.disabled,
        extra: props.extra,
        forceRender: props.forceRender,
        showArrow: props.showArrow,
        collapsible: props.collapsible,
        children: props.children,
      });
    }
  });

  return (
    <div
      className={classNames('zdy-collapse', className, {
        'zdy-collapse--bordered': bordered && !ghost,
        'zdy-collapse--ghost': ghost,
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
            shouldRender={shouldRender(panel, active)}
            expandIcon={expandIcon}
            expandIconPosition={expandIconPosition}
            onToggle={toggle}
          />
        );
      })}
    </div>
  );
};

Collapse.Panel = CollapsePanel;

export default Collapse;
