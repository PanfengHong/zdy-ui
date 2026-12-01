/**
 * 移动端导航栏组件类型。
 * 顶部形态提供标题与左右插槽，底部形态提供图标导航项，不承载内容区切换。
 */
import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type MNavBarPlacement = 'top' | 'bottom';

export interface MNavBarItem {
  /** 导航项唯一标识 */
  key: string;
  /** 导航项文案 */
  label: ReactNode;
  /** 导航项图标，常用于底部导航 */
  icon?: ReactNode;
  /** 数字角标 */
  badge?: string | number;
  /** 是否显示小红点 */
  dot?: boolean;
  /** 是否禁用该项 */
  disabled?: boolean;
}

export interface MNavBarProps extends BaseComponentProps {
  /** 导航栏位置 */
  placement?: MNavBarPlacement;
  /** 导航项配置 */
  items?: MNavBarItem[];
  /** 当前选中项（受控） */
  value?: string;
  /** 默认选中项（非受控） */
  defaultValue?: string;
  /** 选中项变化回调 */
  onChange?: (key: string) => void;
  /** 顶部导航栏标题 */
  title?: ReactNode;
  /** 顶部导航栏左侧插槽 */
  left?: ReactNode;
  /** 顶部导航栏右侧插槽 */
  right?: ReactNode;
  /** 是否固定在视口顶部或底部 */
  fixed?: boolean;
  /** 底部导航栏是否适配安全区 */
  safeArea?: boolean;
}
