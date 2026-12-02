/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';

import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Icon from '../../shared/Icon/Icon';
import MButton from '../MButton/MButton';
import MActionSheetGrid from './MActionSheetGrid';
import type { MActionSheetGridAction } from './types';

const basicActions: MActionSheetGridAction[] = [
  { key: 'message', icon: <Icon type="message" size={24} />, label: '发消息' },
  { key: 'cart', icon: <Icon type="cart" size={24} />, label: '购物车' },
  { key: 'favorite', icon: <Icon type="star" size={24} />, label: '收藏' },
  { key: 'share', icon: <Icon type="package" size={24} />, label: '分享' },
];

const stateActions: MActionSheetGridAction[] = [
  { key: 'service', icon: <Icon type="message" size={24} />, label: '客服', dot: true },
  { key: 'cart', icon: <Icon type="cart" size={24} />, label: '购物车', badge: 5 },
  { key: 'favorite', icon: <Icon type="star" size={24} />, label: '已收藏', color: 'var(--zdy-color-warning)' },
  { key: 'settings', icon: <Icon type="settings" size={24} />, label: '设置', disabled: true },
  { key: 'order', icon: <Icon type="package" size={24} />, label: '订单' },
  { key: 'shop', icon: <Icon type="shop" size={24} />, label: '店铺' },
  { key: 'home', icon: <Icon type="home" size={24} />, label: '首页' },
  { key: 'mine', icon: <Icon type="user" size={24} />, label: '我的' },
];

const BasicDemo = () => {
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState('未选择');

  return (
    <div className="mdemo-stack">
      <MButton type="primary" onClick={() => setVisible(true)}>
        打开宫格面板
      </MButton>
      <div className="mdemo-tip">当前选择：{selected}</div>
      <MActionSheetGrid
        inline
        visible={visible}
        title="快捷操作"
        actions={basicActions}
        onClose={() => setVisible(false)}
        onSelect={action => setSelected(String(action.label))}
      />
    </div>
  );
};

const StateDemo = () => {
  const [visible, setVisible] = useState(false);

  return (
    <div className="mdemo-stack">
      <MButton onClick={() => setVisible(true)}>打开更多操作</MButton>
      <div className="mdemo-tip">支持角标、红点、自定义颜色与禁用项</div>
      <MActionSheetGrid
        inline
        visible={visible}
        title="更多操作"
        actions={stateActions}
        cancelText={null}
        onClose={() => setVisible(false)}
      />
    </div>
  );
};

const mActionSheetGridDemo: DemoConfig = {
  intro:
    'MActionSheetGrid 是带遮罩的底部动作面板，内部以图标宫格展示操作项，适合“更多操作”、分享入口等场景；支持受控显示、角标、禁用项与内联预览。',
  demos: [
    {
      title: '基础用法',
      desc: '通过 visible 控制显示，actions 配置图标操作项，onSelect 获取选中的操作。',
      code: `<MButton onClick={() => setVisible(true)}>打开宫格面板</MButton>

<MActionSheetGrid
  visible={visible}
  title="快捷操作"
  actions={[
    { key: 'message', icon: <Icon type="message" />, label: '发消息' },
    { key: 'cart', icon: <Icon type="cart" />, label: '购物车' },
    { key: 'favorite', icon: <Icon type="star" />, label: '收藏' },
    { key: 'share', icon: <Icon type="package" />, label: '分享' }
  ]}
  onClose={() => setVisible(false)}
  onSelect={action => handleSelect(action)}
/>`,
      render: <BasicDemo />,
    },
    {
      title: '状态与列数',
      desc: 'columns 控制每行数量；单项支持 badge、dot、color 与 disabled，cancelText 传 null 可隐藏取消按钮。',
      code: `<MActionSheetGrid
  visible={visible}
  title="更多操作"
  columns={4}
  actions={[
    { key: 'service', icon: <Icon type="message" />, label: '客服', dot: true },
    { key: 'cart', icon: <Icon type="cart" />, label: '购物车', badge: 5 },
    { key: 'settings', icon: <Icon type="settings" />, label: '设置', disabled: true }
  ]}
  cancelText={null}
  onClose={() => setVisible(false)}
/>`,
      render: <StateDemo />,
    },
  ],
  api: [
    { prop: 'visible', desc: '是否显示（受控）', type: 'boolean', default: '-' },
    { prop: 'defaultVisible', desc: '初始是否显示（非受控）', type: 'boolean', default: 'false' },
    { prop: 'title', desc: '标题', type: 'ReactNode', default: '-' },
    { prop: 'description', desc: '描述信息', type: 'ReactNode', default: '-' },
    { prop: 'actions', desc: '图标操作项', type: 'MActionSheetGridAction[]', default: '[]' },
    { prop: 'columns', desc: '每行展示的操作数量', type: 'number', default: '4' },
    { prop: 'cancelText', desc: '取消按钮文案，传 null 隐藏', type: 'ReactNode | null', default: "'取消'" },
    { prop: 'closeOnMaskClick', desc: '点击遮罩是否关闭', type: 'boolean', default: 'true' },
    { prop: 'inline', desc: '内联渲染，铺满最近定位父级（预览场景）', type: 'boolean', default: 'false' },
    { prop: 'onClose', desc: '关闭回调', type: '() => void', default: '-' },
    { prop: 'onSelect', desc: '点击操作项回调', type: '(action, index) => void', default: '-' },
    { prop: 'className', desc: '自定义类名', type: 'string', default: '-' },
    { prop: 'style', desc: '自定义样式', type: 'CSSProperties', default: '-' },
  ],
};

export default mActionSheetGridDemo;
