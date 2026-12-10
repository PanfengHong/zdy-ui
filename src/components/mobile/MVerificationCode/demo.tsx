/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MVerificationCode from './MVerificationCode';

const MobileControlledDemo = () => {
  const [value, setValue] = useState('');
  return (
    <div className="mdemo-stack">
      <MVerificationCode value={value} onChange={setValue} />
      <span style={{ color: '#94a3b8', fontSize: 13 }}>当前值：{value || '（空）'}</span>
    </div>
  );
};

const MobileCompleteDemo = () => {
  const [done, setDone] = useState('');
  return (
    <div className="mdemo-stack">
      <MVerificationCode onComplete={setDone} />
      <span style={{ color: '#94a3b8', fontSize: 13 }}>
        {done ? `已输入完成：${done}` : '输入满 6 位后触发 onComplete'}
      </span>
    </div>
  );
};

const mVerificationCodeDemo: DemoConfig = {
  intro:
    '移动端验证码输入框用于短信、邮箱验证码录入，格子自适应屏幕宽度，支持短信自动填充、粘贴、遮罩与输入完成回调。',
  demos: [
    {
      title: '基础用法',
      desc: '默认 6 位数字验证码，点击格子唤起数字键盘。',
      code: '<MVerificationCode />',
      render: <MVerificationCode />,
    },
    {
      title: '受控用法',
      desc: '通过 value 与 onChange 管理输入值。',
      code: `<MVerificationCode value={value} onChange={setValue} />`,
      render: <MobileControlledDemo />,
    },
    {
      title: '位数与尺寸',
      desc: 'length 控制位数，size 控制格子高度。',
      code: `<MVerificationCode length={4} size="large" />
<MVerificationCode length={6} size="small" />`,
      render: (
        <div className="mdemo-stack">
          <MVerificationCode length={4} size="large" />
          <MVerificationCode length={6} size="small" />
        </div>
      ),
    },
    {
      title: '遮罩与禁用',
      desc: 'mask 以圆点隐藏输入内容，disabled 禁止交互。',
      code: `<MVerificationCode mask />
<MVerificationCode disabled defaultValue="123456" />`,
      render: (
        <div className="mdemo-stack">
          <MVerificationCode mask />
          <MVerificationCode disabled defaultValue="123456" />
        </div>
      ),
    },
    {
      title: '输入完成回调',
      desc: '输入位数达到 length 时触发 onComplete。',
      code: '<MVerificationCode onComplete={(value) => verify(value)} />',
      render: <MobileCompleteDemo />,
    },
  ],
  api: [
    { prop: 'length', desc: '验证码位数', type: 'number', default: '6' },
    { prop: 'value', desc: '当前值（受控）', type: 'string', default: '-' },
    { prop: 'defaultValue', desc: '默认值（非受控）', type: 'string', default: "''" },
    { prop: 'onChange', desc: '值变化回调', type: '(value: string) => void', default: '-' },
    { prop: 'onComplete', desc: '输入满 length 位时触发', type: '(value: string) => void', default: '-' },
    { prop: 'size', desc: '格子尺寸', type: 'SizeType', default: 'medium' },
    { prop: 'mask', desc: '是否以圆点遮罩内容', type: 'boolean', default: 'false' },
    { prop: 'disabled', desc: '是否禁用', type: 'boolean', default: 'false' },
    { prop: 'autoFocus', desc: '挂载后自动聚焦', type: 'boolean', default: 'false' },
    { prop: 'inputMode', desc: '输入内容类型', type: "'numeric' | 'text'", default: "'numeric'" },
    { prop: 'name', desc: '原生输入框 name', type: 'string', default: '-' },
    { prop: 'ariaLabel', desc: '无障碍描述', type: 'string', default: "'验证码'" },
  ],
};

export default mVerificationCodeDemo;
