import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Dropdown from './Dropdown';
import Menu from '../Menu';

const btnStyle: React.CSSProperties = {
  padding: '4px 14px',
  background: '#fff',
  border: '1px solid #d9d9d9',
  borderRadius: 4,
  cursor: 'pointer',
  fontSize: 14,
  color: 'rgba(0,0,0,0.85)',
};

const itemStyle: React.CSSProperties = {
  display: 'block',
  width: '100%',
  padding: '6px 12px',
  border: 'none',
  borderRadius: 4,
  background: 'transparent',
  textAlign: 'left',
  cursor: 'pointer',
  fontSize: 14,
  color: 'rgba(0,0,0,0.85)',
};

const BasicOverlay = () => (
  <div style={{ minWidth: 160 }}>
    <button type="button" style={itemStyle}>编辑</button>
    <button type="button" style={itemStyle}>复制</button>
    <button type="button" style={itemStyle}>归档</button>
  </div>
);

const PlacementShowcase = () => {
  const placements = [
    'top',
    'topLeft',
    'topRight',
    'bottom',
    'bottomLeft',
    'bottomRight',
    'left',
    'leftTop',
    'leftBottom',
    'right',
    'rightTop',
    'rightBottom',
  ] as const;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 16,
        padding: 16,
        background: '#fafafa',
        borderRadius: 4,
      }}
    >
      {placements.map((placement) => (
        <Dropdown
          key={placement}
          trigger="click"
          placement={placement}
          overlay={<div style={{ padding: '6px 12px', fontSize: 12 }}>{placement}</div>}
        >
          <button style={{ ...btnStyle, padding: '4px 10px', fontSize: 12 }}>{placement}</button>
        </Dropdown>
      ))}
    </div>
  );
};

const MenuDropdownDemo = () => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string>('');

  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Dropdown
        trigger="click"
        open={open}
        onOpenChange={setOpen}
        style={{ padding: 0, overflow: 'hidden' }}
        overlay={
          <Menu
            mode="vertical"
            selectedKeys={selected ? [selected] : []}
            onSelect={(key) => {
              setSelected(key);
              setOpen(false);
            }}
            style={{ width: 160, padding: 0 }}
          >
            <Menu.Item itemKey="edit">编辑</Menu.Item>
            <Menu.Item itemKey="copy">复制</Menu.Item>
            <Menu.Item itemKey="archive">归档</Menu.Item>
            <Menu.Item itemKey="delete" danger>删除</Menu.Item>
          </Menu>
        }
      >
        <button style={btnStyle}>点击打开菜单</button>
      </Dropdown>
      <span style={{ fontSize: 12, color: '#666' }}>最近选择：{selected || '无'}</span>
    </div>
  );
};

const ControlledDropdownDemo = () => {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Dropdown
        trigger="click"
        open={open}
        onOpenChange={setOpen}
        overlay={<BasicOverlay />}
      >
        <button style={btnStyle}>受控下拉</button>
      </Dropdown>
      <button
        style={{ ...btnStyle, color: '#1890ff', borderColor: '#1890ff' }}
        onClick={() => setOpen(!open)}
      >
        {open ? '关闭' : '打开'}
      </button>
    </div>
  );
};

const dropdownDemo: DemoConfig = {
  demos: [
    {
      title: '基础用法',
      code: `<Dropdown overlay={<BasicOverlay />}>\n  <button>Hover 我</button>\n</Dropdown>`,
      render: (
        <Dropdown overlay={<BasicOverlay />}>
          <button style={btnStyle}>Hover 我</button>
        </Dropdown>
      ),
    },
    {
      title: '菜单用法',
      desc: 'Dropdown 只负责浮层与定位，overlay 中可以放置 Menu 或任意内容。',
      code: `<Dropdown\n  trigger="click"\n  open={open}\n  onOpenChange={setOpen}\n  overlay={\n    <Menu mode="vertical" onSelect={(key) => { setSelected(key); setOpen(false); }}>\n      <Menu.Item itemKey="edit">编辑</Menu.Item>\n      <Menu.Item itemKey="copy">复制</Menu.Item>\n      <Menu.Item itemKey="delete" danger>删除</Menu.Item>\n    </Menu>\n  }\n>\n  <button>点击打开菜单</button>\n</Dropdown>`,
      render: <MenuDropdownDemo />,
    },
    {
      title: '触发方式',
      code: `<Dropdown trigger="hover" overlay="Hover 触发">\n  <button>Hover</button>\n</Dropdown>\n<Dropdown trigger="click" overlay="Click 触发">\n  <button>Click</button>\n</Dropdown>`,
      render: (
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          <Dropdown
            trigger="hover"
            overlay={<div style={{ padding: '6px 12px' }}>Hover 触发</div>}
          >
            <button style={btnStyle}>Hover</button>
          </Dropdown>
          <Dropdown
            trigger="click"
            overlay={<div style={{ padding: '6px 12px' }}>Click 触发</div>}
          >
            <button style={btnStyle}>Click</button>
          </Dropdown>
        </div>
      ),
    },
    {
      title: '12 种位置',
      code: `<Dropdown placement="bottomLeft" overlay={panel}>\n  <button>BottomLeft</button>\n</Dropdown>\n// ...共 12 种`,
      render: <PlacementShowcase />,
    },
    {
      title: '受控用法',
      code: `const [open, setOpen] = useState(false);\n<Dropdown trigger="click" open={open} onOpenChange={setOpen} overlay={panel}>\n  <button>受控下拉</button>\n</Dropdown>`,
      render: <ControlledDropdownDemo />,
    },
    {
      title: '禁用',
      code: `<Dropdown disabled overlay={panel}>\n  <button>禁用</button>\n</Dropdown>`,
      render: (
        <Dropdown disabled overlay={<BasicOverlay />}>
          <button style={{ ...btnStyle, opacity: 0.5, cursor: 'not-allowed' }}>禁用</button>
        </Dropdown>
      ),
    },
  ],
  api: [
    { prop: 'overlay', desc: '下拉面板内容，可放 Menu 或任意节点', type: 'ReactNode', default: '-' },
    { prop: 'trigger', desc: '触发方式', type: "'hover' | 'click'", default: "'hover'" },
    { prop: 'placement', desc: '下拉位置（12 种）', type: 'DropdownPlacement', default: "'bottomLeft'" },
    { prop: 'defaultOpen', desc: '默认是否打开', type: 'boolean', default: 'false' },
    { prop: 'open', desc: '是否打开（受控）', type: 'boolean', default: '-' },
    { prop: 'onOpenChange', desc: '打开状态变化回调', type: '(open: boolean) => void', default: '-' },
    { prop: 'disabled', desc: '是否禁用', type: 'boolean', default: 'false' },
    { prop: 'mouseEnterDelay', desc: '鼠标进入延迟（秒）', type: 'number', default: '0.1' },
    { prop: 'mouseLeaveDelay', desc: '鼠标离开延迟（秒）', type: 'number', default: '0.1' },
    { prop: 'zIndex', desc: '层级', type: 'number', default: '1050' },
  ],
};

export default dropdownDemo;
