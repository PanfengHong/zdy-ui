/**
 * 移动端折叠面板组件类型。
 * 激活项与切换规则复用 shared/Collapse，视图层按移动端触控与卡片样式独立实现。
 */
import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';
import type {
  CollapseExpandIconPosition,
  CollapseKey,
  CollapsePanelBaseProps
} from '../../shared/Collapse/types';

export type {
  CollapseCollapsible as MCollapseCollapsible,
  CollapseExpandIconPosition as MCollapseExpandIconPosition,
  CollapseKey as MCollapseKey
} from '../../shared/Collapse/types';

export type MCollapsePanelProps = CollapsePanelBaseProps;

export interface MCollapseProps extends BaseComponentProps {
  /** 当前激活项（受控） */
  activeKey?: CollapseKey[] | CollapseKey;
  /** 默认激活项（非受控） */
  defaultActiveKey?: CollapseKey[] | CollapseKey;
  /** 手风琴模式，一次只展开一个 */
  accordion?: boolean;
  /** 是否显示卡片边框与分隔线 */
  bordered?: boolean;
  /** 是否为无边框幽灵模式 */
  ghost?: boolean;
  /** 自定义展开图标 */
  expandIcon?: ReactNode;
  /** 展开图标位置 */
  expandIconPosition?: CollapseExpandIconPosition;
  /** 收起时是否销毁内容 */
  destroyInactivePanel?: boolean;
  /** 激活项变化回调 */
  onChange?: (keys: CollapseKey[]) => void;
  children?: ReactNode;
}
