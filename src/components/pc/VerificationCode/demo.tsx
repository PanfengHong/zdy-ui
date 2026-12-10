/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import VerificationCode from './VerificationCode';

const ControlledDemo = () => {
  const [value, setValue] = useState('');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <VerificationCode value={value} onChange={setValue} />
      <span style={{ color: '#666', fontSize: 13 }}>当前值：{value || '（空）'}</span>
    </div>
  );
};

const CompleteDemo = () => {
  const [done, setDone] = useState('');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <VerificationCode onComplete={setDone} />
      <span style={{ color: '#666', fontSize: 13 }}>
        {done ? `已输入完成：${done}` : '输入满 6 位后触发 onComplete'}
      </span>
    </div>
  );
};

const verificationCodeDemo: DemoConfig = {
  intro:
    '验证码输入框用于短信、邮箱等一次性验证码录入，支持位数配置、尺寸、遮罩与输入完成回调，并适配粘贴与移动端短信自动填充。',
  demos: [
    {
      title: '基础用法',
      desc: '默认 6 位数字验证码，按顺序填入格子。',
      code: '<VerificationCode />',
      render: <VerificationCode />,
    },
    {
      title: '受控用法',
      desc: '通过 value 与 onChange 管理输入值。',
      code: `<VerificationCode value={value} onChange={setValue} />`,
      render: <ControlledDemo />,
    },
    {
      title: '不同位数与尺寸',
      desc: '通过 length 设置位数，size 控制格子大小。',
      code: `<VerificationCode length={4} size="large" />
<VerificationCode length={6} size="small" />`,
      render: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <VerificationCode length={4} size="large" />
          <VerificationCode length={6} size="small" />
        </div>
      ),
    },
    {
      title: '遮罩与禁用',
      desc: 'mask 以圆点隐藏输入内容，disabled 禁止交互。',
      code: `<VerificationCode mask />
<VerificationCode disabled defaultValue="123456" />`,
      render: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <VerificationCode mask />
          <VerificationCode disabled defaultValue="123456" />
        </div>
      ),
    },
    {
      title: '输入完成回调',
      desc: '输入位数达到 length 时触发 onComplete，可直接发起校验请求。',
      code: '<VerificationCode onComplete={(value) => verify(value)} />',
      render: <CompleteDemo />,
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

export default verificationCodeDemo;
