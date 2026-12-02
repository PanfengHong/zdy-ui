import { Fragment, useMemo } from 'react';
import classNames from 'classnames';

import Icon from '../../shared/Icon/Icon';
import { useControllableState } from '../../../hooks/useControllableState';
import type {
  MTreeCheckedKeys,
  MTreeKey,
  MTreeNodeData,
  MTreeProps
} from './types';

import './MTree.less';

interface CheckedState {
  checked: MTreeKey[];
  halfChecked: MTreeKey[];
}

const normalizeChecked = (keys?: MTreeCheckedKeys): CheckedState => {
  if (!keys) return { checked: [], halfChecked: [] };
  if (Array.isArray(keys)) return { checked: [...keys], halfChecked: [] };
  return { checked: [...keys.checked], halfChecked: [...keys.halfChecked] };
};

const MTree = ({
  treeData = [],
  expandedKeys: expandedKeysProp,
  defaultExpandedKeys = [],
  selectedKeys: selectedKeysProp,
  defaultSelectedKeys = [],
  checkedKeys: checkedKeysProp,
  defaultCheckedKeys = [],
  checkable = false,
  checkStrictly = false,
  disabled = false,
  showIcon = false,
  showLine = false,
  multiple = false,
  autoExpandParent = false,
  defaultExpandAll = false,
  switcherIcon,
  titleRender,
  onExpand,
  onSelect,
  onCheck,
  className = '',
  style
}: MTreeProps) => {
  const { nodeMap, parentMap, childrenMap, allKeys } = useMemo(() => {
    const nodes = new Map<MTreeKey, MTreeNodeData>();
    const parents = new Map<MTreeKey, MTreeKey | null>();
    const children = new Map<MTreeKey, MTreeKey[]>();
    const keys: MTreeKey[] = [];

    const walk = (list: MTreeNodeData[], parent: MTreeKey | null) => {
      list.forEach(node => {
        nodes.set(node.key, node);
        parents.set(node.key, parent);
        keys.push(node.key);
        children.set(node.key, (node.children ?? []).map(child => child.key));
        if (node.children?.length) walk(node.children, node.key);
      });
    };
    walk(treeData, null);
    return { nodeMap: nodes, parentMap: parents, childrenMap: children, allKeys: keys };
  }, [treeData]);

  const [expandedKeys, setExpandedKeys] = useControllableState<MTreeKey[]>({
    value: expandedKeysProp,
    defaultValue: defaultExpandAll ? allKeys : defaultExpandedKeys
  });
  const [selectedKeys, setSelectedKeys] = useControllableState<MTreeKey[]>({
    value: selectedKeysProp,
    defaultValue: defaultSelectedKeys
  });
  const [checkedState, setCheckedState] = useControllableState<CheckedState>({
    value: checkedKeysProp ? normalizeChecked(checkedKeysProp) : undefined,
    defaultValue: normalizeChecked(defaultCheckedKeys)
  });

  const checkedIsObject = checkedKeysProp !== undefined && !Array.isArray(checkedKeysProp);

  const expandParents = (key: MTreeKey) => {
    let parent = parentMap.get(key);
    const next = [...expandedKeys];
    while (parent !== undefined && parent !== null) {
      if (!next.includes(parent)) next.push(parent);
      parent = parentMap.get(parent);
    }
    setExpandedKeys(next);
  };

  const handleExpand = (node: MTreeNodeData) => {
    const expanded = expandedKeys.includes(node.key);
    const next = expanded
      ? expandedKeys.filter(key => key !== node.key)
      : [...expandedKeys, node.key];
    setExpandedKeys(next);
    onExpand?.(next, { expanded: !expanded, node });
  };

  const handleSelect = (node: MTreeNodeData) => {
    if (disabled || node.disabled || node.selectable === false) return;
    const selected = selectedKeys.includes(node.key);
    const next = multiple
      ? selected
        ? selectedKeys.filter(key => key !== node.key)
        : [...selectedKeys, node.key]
      : selected
        ? []
        : [node.key];
    setSelectedKeys(next);
    if (!selected && autoExpandParent) expandParents(node.key);
    onSelect?.(next, { selected: !selected, node });
  };

  const collectDescendants = (node: MTreeNodeData): MTreeKey[] => {
    const result: MTreeKey[] = [];
    const walk = (children: MTreeNodeData[]) => {
      children.forEach(child => {
        if (child.disabled) return;
        result.push(child.key);
        if (child.children?.length) walk(child.children);
      });
    };
    if (node.children?.length) walk(node.children);
    return result;
  };

  const recomputeParents = (checked: Set<MTreeKey>, halfChecked: Set<MTreeKey>): CheckedState => {
    const nextChecked = new Set(checked);
    const nextHalf = new Set(halfChecked);

    [...allKeys].reverse().forEach(key => {
      const parent = parentMap.get(key);
      if (parent === undefined || parent === null) return;
      const childKeys = (childrenMap.get(parent) ?? []).filter(childKey => {
        const child = nodeMap.get(childKey);
        return child ? !child.disabled : false;
      });
      if (childKeys.length === 0) return;

      const allChecked = childKeys.every(childKey => nextChecked.has(childKey));
      const partial = childKeys.some(childKey =>
        nextChecked.has(childKey) || nextHalf.has(childKey)
      );
      nextHalf.delete(parent);
      if (allChecked) {
        nextChecked.add(parent);
      } else {
        nextChecked.delete(parent);
        if (partial) nextHalf.add(parent);
      }
    });

    return { checked: [...nextChecked], halfChecked: [...nextHalf] };
  };

  const handleCheck = (node: MTreeNodeData) => {
    if (disabled || node.disabled || node.disableCheckbox) return;
    const checked = checkedState.checked.includes(node.key);
    const nextChecked = new Set(checkedState.checked);
    const nextHalf = new Set(checkedState.halfChecked);

    if (checkStrictly) {
      if (checked) nextChecked.delete(node.key);
      else nextChecked.add(node.key);
      nextHalf.delete(node.key);
      const next = { checked: [...nextChecked], halfChecked: [...nextHalf] };
      setCheckedState(next);
      onCheck?.(checkedIsObject ? next : next.checked, { checked: !checked, node });
      return;
    }

    const affected = [node.key, ...collectDescendants(node)];
    affected.forEach(key => {
      if (checked) {
        nextChecked.delete(key);
        nextHalf.delete(key);
      } else {
        nextChecked.add(key);
        nextHalf.delete(key);
      }
    });
    const next = recomputeParents(nextChecked, nextHalf);
    setCheckedState(next);
    const payload = next.halfChecked.length > 0 || checkedIsObject ? next : next.checked;
    onCheck?.(payload, { checked: !checked, node });
  };

  const renderNodes = (nodes: MTreeNodeData[], level: number) => nodes.map(node => {
    const hasChildren = Boolean(node.children?.length);
    const isLeaf = node.isLeaf === true || (!hasChildren && node.isLeaf !== false);
    const expanded = expandedKeys.includes(node.key);
    const selected = selectedKeys.includes(node.key);
    const checked = checkedState.checked.includes(node.key);
    const halfChecked = checkedState.halfChecked.includes(node.key);
    const nodeDisabled = disabled || node.disabled;

    return (
      <Fragment key={node.key}>
        <div
          className={classNames('zdy-mobile-tree-row', {
            'zdy-mobile-tree-row--selected': selected,
            'zdy-mobile-tree-row--checked': checked,
            'zdy-mobile-tree-row--disabled': nodeDisabled,
            'zdy-mobile-tree-row--expanded': expanded
          })}
          style={{ paddingLeft: level * 20 }}
          role="treeitem"
          aria-selected={selected}
          aria-expanded={hasChildren ? expanded : undefined}
        >
          <span className="zdy-mobile-tree-row-main">
            {isLeaf ? (
              <span className="zdy-mobile-tree-switcher-placeholder" />
            ) : (
              <button
                type="button"
                className="zdy-mobile-tree-switcher"
                onClick={() => handleExpand(node)}
                disabled={nodeDisabled}
                aria-label={expanded ? '收起' : '展开'}
              >
                {switcherIcon ?? <Icon type={expanded ? 'chevron-down' : 'chevron-right'} size={16} />}
              </button>
            )}

            {checkable && (
              <button
                type="button"
                className={classNames('zdy-mobile-tree-checkbox', {
                  'zdy-mobile-tree-checkbox--checked': checked,
                  'zdy-mobile-tree-checkbox--indeterminate': halfChecked
                })}
                onClick={() => handleCheck(node)}
                disabled={nodeDisabled || node.disableCheckbox}
                role="checkbox"
                aria-checked={halfChecked ? 'mixed' : checked}
              >
                {checked && <Icon type="check" size={14} />}
                {halfChecked && <span className="zdy-mobile-tree-checkbox-minus" />}
              </button>
            )}

            <button
              type="button"
              className="zdy-mobile-tree-title"
              onClick={() => handleSelect(node)}
              disabled={nodeDisabled || node.selectable === false}
            >
              {showIcon && node.icon && (
                <span className="zdy-mobile-tree-icon">{node.icon}</span>
              )}
              {titleRender ? titleRender(node) : node.title}
            </button>
          </span>
        </div>

        {hasChildren && expanded && (
          <div className={classNames('zdy-mobile-tree-children', {
            'zdy-mobile-tree-children--line': showLine
          })}
          >
            {renderNodes(node.children ?? [], level + 1)}
          </div>
        )}
      </Fragment>
    );
  });

  return (
    <div
      className={classNames('zdy-mobile-tree', className)}
      style={style}
      role="tree"
    >
      {renderNodes(treeData, 0)}
    </div>
  );
};

export default MTree;
