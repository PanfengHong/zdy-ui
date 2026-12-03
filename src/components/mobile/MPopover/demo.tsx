/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';

import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MButton from '../MButton/MButton';
import MPopover from './MPopover';

const BasicDemo = () => (
  <div className="mdemo-stack">
    <MPopover inline content="轻触外部区域或按 Esc 可关闭气泡卡片。">
      <MButton type="primary">点击打开</MButton>
    </MPopover>
    <p className="mdemo-tip">inline 让浮层限制在手机预览容器内，placement 默认 bottom。</p>
  </div>
);

const ManualDemo = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="mdemo-stack">
      <MButton onClick={() => setOpen(!open)}>{open ? '关闭' : '打开'}气泡</MButton>
      <MPopover inline trigger="manual" open={open} onOpenChange={setOpen} content="由外部按钮控制显隐。">
        <MButton>手动控制触发器</MButton>
      </MPopover>
    </div>
  );
};

const RichDemo = () => (
  <div className="mdemo-stack">
    <MPopover
      inline
      placement="top"
      title="操作提示"
      showClose
      width={220}
      content={
        <div>
          <div>这里可以放置说明文字或快捷操作。</div>
          <div className="mdemo-tip">标题右侧的关闭按钮点击区域为 44×44。</div>
        </div>
      }
    >
      <MButton>顶部气泡</MButton>
    </MPopover>
  </div>
);

const mPopoverDemo: DemoConfig = {
  intro:
    '移动端气泡卡片以触发器为锚点展示轻量内容，支持点击/手动触发、四个方向、外部点击与 Esc 关闭，并提供 inline 模式供手机预览。',
  demos: [
    {
      title: '点击触发',
      desc: '默认 click 触发，点击触发器切换显隐。',
      code: `<MPopover inline content="轻触外部区域或按 Esc 可关闭气泡卡片。">
  <MButton type="primary">点击打开</MButton>
</MPopover>`,
      render: <BasicDemo />
    },
    {
      title: '手动控制',
      desc: 'trigger="manual" 时用 open/onOpenChange 控制显隐。',
      code: `const [open, setOpen] = useState(false);

<MButton onClick={() => setOpen(!open)}>{open ? '关闭' : '打开'}气泡</MButton>
<MPopover inline trigger="manual" open={open} onOpenChange={setOpen} content="由外部按钮控制显隐。">
  <MButton>手动控制触发器</MButton>
</MPopover>`,
      render: <ManualDemo />
    },
    {
      title: '标题与关闭按钮',
      desc: '通过 title、showClose、width 定制气泡内容。',
      code: `<MPopover inline placement="top" title="操作提示" showClose width={220} content="这里可以放置说明文字或快捷操作。">
  <MButton>顶部气泡</MButton>
</MPopover>`,
      render: <RichDemo />
    }
  ],
  api: [
    { prop: 'content', desc: '气泡内容', type: 'ReactNode', default: '-' },
    { prop: 'title', desc: '气泡标题', type: 'ReactNode', default: '-' },
    { prop: 'trigger', desc: '触发方式', type: "'click' | 'manual'", default: "'click'" },
    { prop: 'placement', desc: '气泡方向', type: "'top' | 'bottom' | 'left' | 'right'", default: "'bottom'" },
    { prop: 'open', desc: '是否展开（受控）', type: 'boolean', default: '-' },
    { prop: 'defaultOpen', desc: '默认是否展开', type: 'boolean', default: 'false' },
    { prop: 'onOpenChange', desc: '展开状态变化回调', type: 'function(open)', default: '-' },
    { prop: 'disabled', desc: '是否禁用触发器', type: 'boolean', default: 'false' },
    { prop: 'arrow', desc: '是否显示箭头', type: 'boolean', default: 'true' },
    { prop: 'showClose', desc: '是否显示关闭按钮', type: 'boolean', default: 'false' },
    { prop: 'width', desc: '气泡宽度', type: 'number | string', default: '-' },
    { prop: 'inline', desc: '是否在容器内内联渲染', type: 'boolean', default: 'false' },
    { prop: 'closeOnClickOutside', desc: '点击外部是否关闭', type: 'boolean', default: 'true' },
    { prop: 'closeOnEsc', desc: '按 Esc 是否关闭', type: 'boolean', default: 'true' },
    { prop: 'children', desc: '触发器内容', type: 'ReactNode', default: '-' },
    { group: "触发器", prop: 'className', desc: '触发器自定义类名', type: 'string', default: '-' },
    { group: "触发器", prop: 'style', desc: '触发器自定义样式', type: 'CSSProperties', default: '-' }
  ]
};

export default mPopoverDemo;
