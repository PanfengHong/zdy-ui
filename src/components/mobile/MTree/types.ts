import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type MTreeKey = string | number;

export interface MTreeNodeData {
  key: MTreeKey;
  title: ReactNode;
  children?: MTreeNodeData[];
  disabled?: boolean;
  disableCheckbox?: boolean;
  selectable?: boolean;
  isLeaf?: boolean;
  icon?: ReactNode;
  [key: string]: unknown;
}

export type MTreeCheckedKeys = MTreeKey[] | { checked: MTreeKey[]; halfChecked: MTreeKey[] };

export interface MTreeProps extends BaseComponentProps {
  treeData?: MTreeNodeData[];
  expandedKeys?: MTreeKey[];
  defaultExpandedKeys?: MTreeKey[];
  selectedKeys?: MTreeKey[];
  defaultSelectedKeys?: MTreeKey[];
  checkedKeys?: MTreeCheckedKeys;
  defaultCheckedKeys?: MTreeKey[];
  checkable?: boolean;
  checkStrictly?: boolean;
  disabled?: boolean;
  showIcon?: boolean;
  showLine?: boolean;
  multiple?: boolean;
  autoExpandParent?: boolean;
  defaultExpandAll?: boolean;
  switcherIcon?: ReactNode;
  titleRender?: (node: MTreeNodeData) => ReactNode;
  onExpand?: (keys: MTreeKey[], info: { expanded: boolean; node: MTreeNodeData }) => void;
  onSelect?: (keys: MTreeKey[], info: { selected: boolean; node: MTreeNodeData }) => void;
  onCheck?: (keys: MTreeCheckedKeys, info: { checked: boolean; node: MTreeNodeData }) => void;
}
