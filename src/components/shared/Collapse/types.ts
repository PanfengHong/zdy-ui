/**
 * Collapse 组件族共享类型。
 * PC Collapse 与移动端 MCollapse 共用激活项、手风琴、销毁规则与高度动画契约，
 * 头部 DOM、箭头视觉与触控样式由各端自行实现。
 */
import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type CollapseKey = string;
export type CollapseExpandIconPosition = 'start' | 'end';
export type CollapseCollapsible = 'header' | 'disabled' | false;

export interface CollapsePanelBaseProps extends BaseComponentProps {
  /** 面板唯一 key */
  panelKey: CollapseKey;
  /** 面板标题 */
  header?: ReactNode;
  /** 是否禁用 */
  disabled?: boolean;
  /** 标题右侧额外内容 */
  extra?: ReactNode;
  /** 未激活时也渲染内容 */
  forceRender?: boolean;
  /** 是否显示展开图标 */
  showArrow?: boolean;
  /** 折叠触发方式 */
  collapsible?: CollapseCollapsible;
  children?: ReactNode;
}

export interface UseCollapseStateOptions {
  /** 当前激活项（受控） */
  activeKey?: CollapseKey[] | CollapseKey;
  /** 默认激活项（非受控） */
  defaultActiveKey?: CollapseKey[] | CollapseKey;
  /** 手风琴模式，一次只展开一个 */
  accordion?: boolean;
  /** 收起时是否销毁内容 */
  destroyInactivePanel?: boolean;
  /** 激活项变化回调 */
  onChange?: (keys: CollapseKey[]) => void;
}

export interface UseCollapseStateResult {
  activeKeys: CollapseKey[];
  isActive: (key: CollapseKey) => boolean;
  toggle: (key: CollapseKey) => void;
  shouldRender: (
    panel: Pick<CollapsePanelBaseProps, 'forceRender'>,
    isActive: boolean
  ) => boolean;
}
