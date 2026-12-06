import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Tooltip from './Tooltip';

const btnStyle: React.CSSProperties = {
  padding: '4px 14px',
  background: '#fff',
  border: '1px solid #d9d9d9',
  borderRadius: 4,
  cursor: 'pointer',
  fontSize: 14,
  color: 'rgba(0,0,0,0.85)',
};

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
        <Tooltip key={placement} placement={placement} content={placement}>
          <button style={{ ...btnStyle, padding: '4px 10px', fontSize: 12 }}>{placement}</button>
        </Tooltip>
      ))}
    </div>
  );
};

const ControlledTooltipDemo = () => {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Tooltip open={open} onOpenChange={setOpen} content="由外部 state 控制显示">
        <button style={btnStyle}>受控提示</button>
      </Tooltip>
      <button
        style={{ ...btnStyle, color: '#1890ff', borderColor: '#1890ff' }}
        onClick={() => setOpen(!open)}
      >
        {open ? '关闭' : '打开'}
      </button>
    </div>
  );
};

const tooltipDemo: DemoConfig = {
  demos: [
    {
      title: '基础用法',
      code: `<Tooltip content="这是文字提示">\n  <button>Hover 我</button>\n</Tooltip>`,
      render: (
        <Tooltip content="这是文字提示">
          <button style={btnStyle}>Hover 我</button>
        </Tooltip>
      ),
    },
    {
      title: '12 种位置',
      code: `<Tooltip placement="top" content="top">\n  <button>Top</button>\n</Tooltip>\n<Tooltip placement="bottom" content="bottom">\n  <button>Bottom</button>\n</Tooltip>\n// ...共 12 种`,
      render: <PlacementShowcase />,
    },
    {
      title: '聚焦触发',
      code: `<Tooltip trigger="focus" content="输入框聚焦时显示">\n  <input placeholder="聚焦我" />\n</Tooltip>`,
      render: (
        <Tooltip trigger="focus" content="输入框聚焦时显示">
          <input
            placeholder="聚焦我"
            style={{
              padding: '4px 10px',
              border: '1px solid #d9d9d9',
              borderRadius: 4,
              fontSize: 14,
              height: 28,
              outline: 'none',
            }}
          />
        </Tooltip>
      ),
    },
    {
      title: '受控用法',
      code: `const [open, setOpen] = useState(false);\n<Tooltip open={open} onOpenChange={setOpen} content="受控提示">\n  <button>受控提示</button>\n</Tooltip>`,
      render: <ControlledTooltipDemo />,
    },
    {
      title: '禁用 & 无箭头',
      code: `<Tooltip content="禁用状态" disabled>\n  <button>禁用</button>\n</Tooltip>\n<Tooltip content="无箭头提示" arrow={false}>\n  <button>无箭头</button>\n</Tooltip>`,
      render: (
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          <Tooltip content="禁用状态不会显示" disabled>
            <button style={{ ...btnStyle, opacity: 0.5, cursor: 'not-allowed' }}>禁用</button>
          </Tooltip>
          <Tooltip content="无箭头提示" arrow={false}>
            <button style={btnStyle}>无箭头</button>
          </Tooltip>
        </div>
      ),
    },
  ],
  api: [
    { prop: 'content', desc: '提示内容', type: 'ReactNode', default: '-' },
    { prop: 'trigger', desc: '触发方式', type: "'hover' | 'focus'", default: "'hover'" },
    { prop: 'placement', desc: '提示位置（12 种）', type: 'TooltipPlacement', default: "'top'" },
    { prop: 'defaultOpen', desc: '默认是否显示', type: 'boolean', default: 'false' },
    { prop: 'open', desc: '是否显示（受控）', type: 'boolean', default: '-' },
    { prop: 'onOpenChange', desc: '显示状态变化回调', type: '(open: boolean) => void', default: '-' },
    { prop: 'disabled', desc: '是否禁用', type: 'boolean', default: 'false' },
    { prop: 'arrow', desc: '是否显示箭头', type: 'boolean', default: 'true' },
    { prop: 'mouseEnterDelay', desc: '鼠标进入延迟（秒）', type: 'number', default: '0.1' },
    { prop: 'mouseLeaveDelay', desc: '鼠标离开延迟（秒）', type: 'number', default: '0.1' },
    { prop: 'zIndex', desc: '层级', type: 'number', default: '1000' },
  ],
};

export default tooltipDemo;
