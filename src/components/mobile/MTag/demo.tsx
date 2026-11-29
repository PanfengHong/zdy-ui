/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MButton from '../MButton/MButton';
import MTag from './MTag';
import type { MTagColor, MTagStatus } from './types';

const colors: MTagColor[] = ['default', 'primary', 'success', 'processing', 'error', 'warning'];
const statuses: Array<{ status: MTagStatus; text: string }> = [
  { status: 'default', text: '默认' },
  { status: 'success', text: '成功' },
  { status: 'processing', text: '处理中' },
  { status: 'error', text: '错误' },
  { status: 'warning', text: '警告' }
];

const ClosableDemo = () => {
  const [visible, setVisible] = useState(true);

  return (
    <div className="mdemo-stack">
      <MButton onClick={() => setVisible(true)}>重新显示标签</MButton>
      <div>
        <MTag visible={visible} closable onChange={setVisible}>
          可关闭标签
        </MTag>
      </div>
      {!visible && <div className="mdemo-tip">标签已关闭，点击上方按钮重新显示</div>}
    </div>
  );
};

const CheckableDemo = () => {
  const [checked, setChecked] = useState<string[]>(['智能筛选']);

  const toggle = (label: string) => {
    setChecked(prev =>
      prev.includes(label) ? prev.filter(item => item !== label) : [...prev, label]
    );
  };

  return (
    <div className="mdemo-stack">
      <div>
        {['智能筛选', '包邮', '新品', '二手'].map(label => (
          <MTag.CheckableTag
            key={label}
            checked={checked.includes(label)}
            onChange={() => toggle(label)}
          >
            {label}
          </MTag.CheckableTag>
        ))}
      </div>
      <div className="mdemo-tip">已选：{checked.join('、') || '无'}</div>
    </div>
  );
};

const mTagDemo: DemoConfig = {
  intro:
    '移动端标签用于状态标记、分类筛选和可关闭条目，复用 PC Tag 的 API 形态，并按小屏触控规范放大可交互区域。',
  demos: [
    {
      title: '基础与预设颜色',
      desc: '使用 color 设置预设颜色；颜色由主题变量驱动，自动跟随明暗主题。',
      code: `<MTag>默认</MTag>
<MTag color="primary">主要</MTag>
<MTag color="success">成功</MTag>
<MTag color="processing">进行中</MTag>
<MTag color="error">错误</MTag>
<MTag color="warning">警告</MTag>`,
      render: (
        <div className="mdemo-stack">
          <div>
            {colors.map(color => (
              <MTag key={color} color={color}>
                {color}
              </MTag>
            ))}
          </div>
        </div>
      )
    },
    {
      title: '状态、图标与可关闭',
      desc: 'status 渲染状态点并提供处理中呼吸动效；icon 添加前置图标；closable 提供 44px 关闭触控区。',
      code: `<MTag status="success">成功</MTag>
<MTag status="processing">处理中</MTag>
<MTag icon="✓">已验证</MTag>
<MTag closable onChange={visible => setVisible(visible)}>可关闭标签</MTag>`,
      render: (
        <div className="mdemo-stack">
          <div>
            {statuses.map(({ status, text }) => (
              <MTag key={status} status={status}>
                {text}
              </MTag>
            ))}
            <MTag icon="✓">已验证</MTag>
          </div>
          <ClosableDemo />
        </div>
      )
    },
    {
      title: '可勾选标签',
      desc: 'MTag.CheckableTag 支持受控 checked 与 onChange，适合筛选条件等移动端场景。',
      code: `const [checked, setChecked] = useState(['智能筛选']);

<MTag.CheckableTag
  checked={checked.includes('包邮')}
  onChange={() => toggle('包邮')}
>
  包邮
</MTag.CheckableTag>`,
      render: <CheckableDemo />
    }
  ],
  api: [
    { prop: 'color', desc: '预设颜色或自定义 CSS 颜色', type: 'MTagColor | string', default: "'default'" },
    { prop: 'status', desc: '状态色，带状态点并覆盖 color', type: 'MTagStatus', default: '-' },
    { prop: 'closable', desc: '是否可关闭', type: 'boolean', default: 'false' },
    { prop: 'closeIcon', desc: '自定义关闭图标', type: 'ReactNode', default: '-' },
    { prop: 'visible', desc: '是否显示（受控）', type: 'boolean', default: '-' },
    { prop: 'defaultVisible', desc: '默认是否显示', type: 'boolean', default: 'true' },
    { prop: 'bordered', desc: '是否显示边框', type: 'boolean', default: 'true' },
    { prop: 'icon', desc: '前置图标', type: 'ReactNode', default: '-' },
    { prop: 'size', desc: '尺寸', type: "'small' | 'default' | 'large'", default: "'default'" },
    { prop: 'onClick', desc: '点击回调', type: '(e) => void', default: '-' },
    { prop: 'onClose', desc: '关闭回调', type: '(e) => void', default: '-' },
    { prop: 'onChange', desc: '显示状态变化回调', type: '(visible) => void', default: '-' },
    { prop: 'checked', desc: '是否选中（CheckableTag 受控）', type: 'boolean', default: '-' },
    { prop: 'defaultChecked', desc: 'CheckableTag 默认是否选中', type: 'boolean', default: 'false' },
    { prop: 'className', desc: '自定义类名', type: 'string', default: '-' },
    { prop: 'style', desc: '自定义样式', type: 'CSSProperties', default: '-' }
  ]
};

export default mTagDemo;
