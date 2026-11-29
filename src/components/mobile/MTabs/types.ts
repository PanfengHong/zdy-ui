/**
 * 移动端标签页组件类型。
 * 激活项状态复用 Tabs 组件族共享 hook，交互与视觉针对小屏触控场景设计。
 */
import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type MTabsType = 'default' | 'capsule' | 'pill';
export type MTabsPosition = 'top' | 'bottom';

export interface MTabPaneProps extends BaseComponentProps {
  /** 标签唯一标识 */
  tabKey: string;
  /** 标签标题 */
  title: ReactNode;
  /** 标题前的图标，常用于底部导航 */
  icon?: ReactNode;
  /** 数字角标 */
  badge?: string | number;
  /** 是否显示小红点 */
  dot?: boolean;
  /** 是否禁用该标签页 */
  disabled?: boolean;
  children?: ReactNode;
}

export interface MTabsProps extends BaseComponentProps {
  /** 标签页形态 */
  type?: MTabsType;
  /** 标签栏位置 */
  tabPosition?: MTabsPosition;
  /** 当前激活项（受控） */
  activeKey?: string;
  /** 默认激活项（非受控） */
  defaultActiveKey?: string;
  /** 激活项变化回调 */
  onChange?: (key: string) => void;
  /** 是否允许左右滑动内容区切换标签 */
  swipeable?: boolean;
  /** 标签栏是否可横向滚动 */
  scrollable?: boolean;
  /** 内容区是否启用位移动效 */
  animated?: boolean;
  children?: ReactNode;
}
