import React from 'react';
import type { BaseComponentProps } from '../../../types';

export type TabsType = 'default' | 'capsule' | 'pill';
export type TabsSize = 'default' | 'small';

export interface TabPaneProps extends BaseComponentProps {
  tabKey: string;
  title: React.ReactNode;
  /** 是否禁用该标签页 */
  disabled?: boolean;
  children?: React.ReactNode;
}

export interface BaseTabsProps extends BaseComponentProps {
  type?: TabsType;
  size?: TabsSize;
  activeKey?: string;
  defaultActiveKey?: string;
  onChange?: (key: string) => void;
  children?: React.ReactNode;
}
