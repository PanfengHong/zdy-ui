/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';

import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MButton from '../MButton/MButton';
import MNumberKeyboard from './MNumberKeyboard';

const valueBoxStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  minHeight: 64,
  padding: '0 16px',
  borderRadius: 12,
  background: '#fff',
  boxShadow: 'inset 0 0 0 1px rgba(15, 23, 42, 0.08)',
  color: '#0f172a',
  fontSize: 28,
  fontWeight: 600,
  letterSpacing: '0.02em',
  wordBreak: 'break-all' as const
};

const placeholderStyle = {
  color: '#c0c8d4',
  fontSize: 15,
  fontWeight: 400
};

const BasicDemo = () => {
  const [visible, setVisible] = useState(false);
  const [value, setValue] = useState('');
  const [confirmed, setConfirmed] = useState('-');

  return (
    <div className="mdemo-stack">
      <div style={valueBoxStyle}>
        {value || <span style={placeholderStyle}>请输入金额</span>}
      </div>
      <MButton type="primary" onClick={() => setVisible(true)}>
        打开数字键盘
      </MButton>
      <p className="mdemo-tip">已确认金额：{confirmed}</p>
      <MNumberKeyboard
        inline
        visible={visible}
        title="输入金额"
        value={value}
        confirmText="确认"
        onChange={setValue}
        onClose={() => setVisible(false)}
        onConfirm={next => {
          setConfirmed(next || '0');
          setVisible(false);
        }}
      />
    </div>
  );
};

const LimitedDemo = () => {
  const [visible, setVisible] = useState(false);
  const [value, setValue] = useState('');

  return (
    <div className="mdemo-stack">
      <div style={valueBoxStyle}>
        {value || <span style={placeholderStyle}>最多 6 位</span>}
      </div>
      <MButton onClick={() => setVisible(true)}>打开数字键盘</MButton>
      <p className="mdemo-tip">maxLength=6，达到上限后不再接受输入</p>
      <MNumberKeyboard
        inline
        visible={visible}
        title="限额输入"
        value={value}
        maxLength={6}
        onChange={setValue}
        onClose={() => setVisible(false)}
        onConfirm={() => setVisible(false)}
      />
    </div>
  );
};

const IntegerDemo = () => {
  const [visible, setVisible] = useState(false);
  const [value, setValue] = useState('');

  return (
    <div className="mdemo-stack">
      <div style={valueBoxStyle}>
        {value || <span style={placeholderStyle}>仅支持整数</span>}
      </div>
      <MButton onClick={() => setVisible(true)}>打开整数键盘</MButton>
      <p className="mdemo-tip">decimal=false 时隐藏小数点键</p>
      <MNumberKeyboard
        inline
        visible={visible}
        title="输入数量"
        value={value}
        decimal={false}
        confirmText="完成"
        onChange={setValue}
        onClose={() => setVisible(false)}
        onConfirm={() => setVisible(false)}
      />
    </div>
  );
};

const mNumberKeyboardDemo: DemoConfig = {
  intro:
    'MNumberKeyboard 是移动端数字键盘，从底部弹出并支持遮罩、退出动画、安全区适配与内联预览。键盘负责数字、小数点与删除输入，并通过 onChange / onConfirm 交由业务维护输入值。',
  demos: [
    {
      title: '基础用法',
      desc: '通过 visible 控制显隐，value / onChange 维护输入内容，confirmText 渲染右侧确认键。',
      code: `const [visible, setVisible] = useState(false);
const [value, setValue] = useState('');

<MNumberKeyboard
  visible={visible}
  title="输入金额"
  value={value}
  confirmText="确认"
  onChange={setValue}
  onClose={() => setVisible(false)}
  onConfirm={next => {
    setConfirmed(next || '0');
    setVisible(false);
  }}
/>`,
      render: <BasicDemo />
    },
    {
      title: '限定长度',
      desc: 'maxLength 限制最多输入字符数（含小数点），达到上限后点击数字不再生效。',
      code: `<MNumberKeyboard
  visible={visible}
  title="限额输入"
  value={value}
  maxLength={6}
  onChange={setValue}
  onClose={() => setVisible(false)}
  onConfirm={() => setVisible(false)}
/>`,
      render: <LimitedDemo />
    },
    {
      title: '整数键盘',
      desc: 'decimal={false} 时隐藏小数点键，适用于数量、验证码等只允许整数的场景。',
      code: `<MNumberKeyboard
  visible={visible}
  title="输入数量"
  value={value}
  decimal={false}
  confirmText="完成"
  onChange={setValue}
  onClose={() => setVisible(false)}
  onConfirm={() => setVisible(false)}
/>`,
      render: <IntegerDemo />
    }
  ],
  api: [
    { prop: 'visible', desc: '是否显示（受控）', type: 'boolean', default: '-' },
    { prop: 'defaultVisible', desc: '初始是否显示（非受控）', type: 'boolean', default: 'false' },
    { prop: 'title', desc: '键盘标题', type: 'ReactNode', default: '-' },
    { prop: 'value', desc: '受控输入值', type: 'string', default: '-' },
    { prop: 'defaultValue', desc: '非受控初始输入值', type: 'string', default: "''" },
    { prop: 'maxLength', desc: '最多输入的字符数（含小数点）', type: 'number', default: '-' },
    { prop: 'decimal', desc: '是否显示小数点，false 时仅能输入整数', type: 'boolean', default: 'true' },
    { prop: 'confirmText', desc: '确认键文案，传 null 隐藏确认键', type: 'ReactNode | null', default: "'确认'" },
    { prop: 'mask', desc: '是否显示遮罩', type: 'boolean', default: 'true' },
    { prop: 'closeOnMaskClick', desc: '点击遮罩是否关闭', type: 'boolean', default: 'true' },
    { prop: 'inline', desc: '内联渲染，铺满最近的定位父级（预览场景）', type: 'boolean', default: 'false' },
    { prop: 'onClose', desc: '关闭回调', type: '() => void', default: '-' },
    { prop: 'onChange', desc: '输入值变化回调', type: '(value: string) => void', default: '-' },
    { prop: 'onConfirm', desc: '点击确认键回调，参数为当前输入值', type: '(value: string) => void', default: '-' }
  ]
};

export default mNumberKeyboardDemo;
