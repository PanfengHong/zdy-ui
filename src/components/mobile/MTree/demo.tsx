/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';

import type { DemoConfig } from '../../../pages/Components/Demo/types';
import type { MTreeCheckedKeys, MTreeKey, MTreeNodeData } from './types';
import MTree from './MTree';

const treeData: MTreeNodeData[] = [
  {
    key: 'parent-1',
    title: '.parentNode 1',
    children: [
      { key: '1-0', title: '叶子 1-0' },
      { key: '1-1', title: '叶子 1-1' },
      { key: '1-2', title: '禁用勾选', disableCheckbox: true }
    ]
  },
  {
    key: 'parent-2',
    title: '.parentNode 2',
    children: [
      {
        key: '2-0',
        title: '子节点 2-0',
        children: [
          { key: '2-0-0', title: '叶子 2-0-0' },
          { key: '2-0-1', title: '叶子 2-0-1' }
        ]
      },
      { key: '2-1', title: '叶子 2-1' }
    ]
  }
];

const BasicDemo = () => {
  const [selectedKeys, setSelectedKeys] = useState<MTreeKey[]>([]);

  return (
    <div className="mdemo-stack">
      <MTree treeData={treeData} selectedKeys={selectedKeys} onSelect={setSelectedKeys} />
      <p className="mdemo-tip">当前选中：{selectedKeys.length ? selectedKeys.join('、') : '无'}</p>
    </div>
  );
};

const CheckableDemo = () => {
  const [checkedKeys, setCheckedKeys] = useState<MTreeCheckedKeys>([]);

  return (
    <div className="mdemo-stack">
      <MTree
        checkable
        treeData={treeData}
        checkedKeys={checkedKeys}
        onCheck={setCheckedKeys}
      />
      <p className="mdemo-tip">
        勾选结果：{Array.isArray(checkedKeys) ? checkedKeys.join('、') || '无' : '对象格式'}
      </p>
    </div>
  );
};

const RichDemo = () => (
  <div className="mdemo-stack">
    <MTree
      multiple
      checkable
      checkStrictly
      showIcon
      showLine
      defaultExpandAll
      treeData={treeData}
      switcherIcon="›"
      titleRender={node => <span>📄 {node.title}</span>}
    />
    <p className="mdemo-tip">checkStrictly 时父子节点勾选互不影响，showLine 展示层级线。</p>
  </div>
);

const mTreeDemo: DemoConfig = {
  intro:
    '移动端树形控件提供展开、选择和多级勾选能力，节点行与操作按钮均适配触屏；不含 PC 端 HTML5 拖拽交互。',
  demos: [
    {
      title: '基础用法',
      desc: '点击标题选中节点，点击箭头展开或收起子节点。',
      code: `const [selectedKeys, setSelectedKeys] = useState<MTreeKey[]>([]);

<MTree treeData={treeData} selectedKeys={selectedKeys} onSelect={setSelectedKeys} />`,
      render: <BasicDemo />
    },
    {
      title: '复选与级联',
      desc: 'checkable 开启复选框，默认按父子关系级联勾选。',
      code: `const [checkedKeys, setCheckedKeys] = useState<MTreeCheckedKeys>([]);

<MTree checkable treeData={treeData} checkedKeys={checkedKeys} onCheck={setCheckedKeys} />`,
      render: <CheckableDemo />
    },
    {
      title: '严格模式与自定义',
      desc: 'checkStrictly、showIcon、showLine、titleRender 可组合定制节点展示。',
      code: `<MTree
  multiple
  checkable
  checkStrictly
  showIcon
  showLine
  defaultExpandAll
  treeData={treeData}
  switcherIcon="›"
  titleRender={node => <span>📄 {node.title}</span>}
/>`,
      render: <RichDemo />
    }
  ],
  api: [
    { prop: 'treeData', desc: '树节点数据', type: 'MTreeNodeData[]', default: '[]' },
    { prop: 'expandedKeys', desc: '展开节点（受控）', type: 'MTreeKey[]', default: '-' },
    { prop: 'defaultExpandedKeys', desc: '默认展开节点', type: 'MTreeKey[]', default: '[]' },
    { prop: 'selectedKeys', desc: '选中节点（受控）', type: 'MTreeKey[]', default: '-' },
    { prop: 'defaultSelectedKeys', desc: '默认选中节点', type: 'MTreeKey[]', default: '[]' },
    { prop: 'checkedKeys', desc: '勾选节点（受控）', type: 'MTreeKey[] | { checked; halfChecked }', default: '-' },
    { prop: 'defaultCheckedKeys', desc: '默认勾选节点', type: 'MTreeKey[]', default: '[]' },
    { prop: 'checkable', desc: '是否显示复选框', type: 'boolean', default: 'false' },
    { prop: 'checkStrictly', desc: '父子节点是否独立勾选', type: 'boolean', default: 'false' },
    { prop: 'disabled', desc: '是否禁用整棵树', type: 'boolean', default: 'false' },
    { prop: 'showIcon', desc: '是否显示节点图标', type: 'boolean', default: 'false' },
    { prop: 'showLine', desc: '是否显示层级线', type: 'boolean', default: 'false' },
    { prop: 'multiple', desc: '是否允许多选', type: 'boolean', default: 'false' },
    { prop: 'autoExpandParent', desc: '选中时自动展开父节点', type: 'boolean', default: 'false' },
    { prop: 'defaultExpandAll', desc: '默认展开全部节点', type: 'boolean', default: 'false' },
    { prop: 'switcherIcon', desc: '自定义展开图标', type: 'ReactNode', default: '内置箭头' },
    { prop: 'titleRender', desc: '自定义节点标题', type: 'function(node)', default: '-' },
    { prop: 'onExpand', desc: '展开状态变化回调', type: 'function(keys, info)', default: '-' },
    { prop: 'onSelect', desc: '选中状态变化回调', type: 'function(keys, info)', default: '-' },
    { prop: 'onCheck', desc: '勾选状态变化回调', type: 'function(keys, info)', default: '-' },
    { prop: 'className', desc: '自定义类名', type: 'string', default: '-' },
    { prop: 'style', desc: '自定义样式', type: 'CSSProperties', default: '-' }
  ]
};

export default mTreeDemo;
