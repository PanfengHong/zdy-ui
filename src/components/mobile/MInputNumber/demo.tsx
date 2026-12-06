import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MInputNumber from './MInputNumber';

const BasicDemo = () => {
  const [value, setValue] = useState<number | null>(1);

  return (
    <div className="mdemo-stack">
      <MInputNumber value={value} onChange={setValue} aria-label="数量" />
      <div>当前值：{value ?? '空'}</div>
    </div>
  );
};

const StepDemo = () => {
  const [value, setValue] = useState<number | null>(5);

  return (
    <div className="mdemo-stack">
      <MInputNumber min={0} max={10} step={1} value={value} onChange={setValue} aria-label="数量" />
      <div>范围 0 ~ 10，步长 1</div>
    </div>
  );
};

const PrecisionDemo = () => {
  const [value, setValue] = useState<number | null>(0.3);

  return (
    <div className="mdemo-stack">
      <MInputNumber
        min={0}
        max={1}
        step={0.1}
        precision={2}
        value={value}
        onChange={setValue}
        aria-label="比例"
      />
      <div>当前值：{value ?? '空'}</div>
    </div>
  );
};

const mInputNumberDemo: DemoConfig = {
  intro:
    '移动端数值输入框提供加减按钮与居中数字输入，支持区间限制、步长与精度控制，触控热区更大。',
  demos: [
    {
      title: '基础用法',
      desc: '通过 value 与 onChange 受控使用，点击两侧按钮调整数值。',
      code: `
const [value, setValue] = useState<number | null>(1);

<MInputNumber value={value} onChange={setValue} />
      `.trim(),
      render: <BasicDemo />,
    },
    {
      title: '范围与步长',
      desc: '通过 min / max 限制区间，step 设置每次增减的幅度。',
      code: `<MInputNumber min={0} max={10} step={1} defaultValue={5} />`,
      render: <StepDemo />,
    },
    {
      title: '精度控制',
      desc: 'precision 控制小数位，适合金额、比例等场景。',
      code: `<MInputNumber min={0} max={1} step={0.1} precision={2} defaultValue={0.3} />`,
      render: <PrecisionDemo />,
    },
    {
      title: '尺寸',
      desc: '提供 small / medium / large 三种触控尺寸。',
      code: `<MInputNumber size="small" defaultValue={1} />
<MInputNumber size="medium" defaultValue={1} />
<MInputNumber size="large" defaultValue={1} />`,
      render: (
        <div className="mdemo-stack">
          <MInputNumber size="small" defaultValue={1} aria-label="数量" />
          <MInputNumber size="medium" defaultValue={1} aria-label="数量" />
          <MInputNumber size="large" defaultValue={1} aria-label="数量" />
        </div>
      ),
    },
    {
      title: '禁用与只读',
      desc: 'disabled 禁用全部交互，readOnly 仅允许查看。',
      code: `<MInputNumber disabled defaultValue={1} />
<MInputNumber readOnly defaultValue={1} />`,
      render: (
        <div className="mdemo-stack">
          <MInputNumber disabled defaultValue={1} aria-label="数量" />
          <MInputNumber readOnly defaultValue={1} aria-label="数量" />
        </div>
      ),
    },
  ],
  api: [
    { prop: 'value', desc: '当前值（受控）', type: 'number | null', default: '-' },
    { prop: 'defaultValue', desc: '默认值（非受控）', type: 'number | null', default: '-' },
    { prop: 'min', desc: '最小值', type: 'number', default: '-Infinity' },
    { prop: 'max', desc: '最大值', type: 'number', default: 'Infinity' },
    { prop: 'step', desc: '每次步进的增量', type: 'number', default: '1' },
    { prop: 'precision', desc: '小数精度', type: 'number', default: '-' },
    { prop: 'disabled', desc: '是否禁用', type: 'boolean', default: 'false' },
    { prop: 'readOnly', desc: '是否只读', type: 'boolean', default: 'false' },
    { prop: 'controls', desc: '是否显示加减按钮', type: 'boolean', default: 'true' },
    { prop: 'size', desc: '尺寸', type: "'small' | 'medium' | 'large'", default: "'medium'" },
    { prop: 'placeholder', desc: '占位提示', type: 'string', default: '-' },
    { prop: 'formatter', desc: '展示格式化', type: '(value: number) => string', default: '-' },
    { prop: 'parser', desc: '文本解析', type: '(text: string) => number', default: '-' },
    { prop: 'onChange', desc: '值变化回调', type: '(value: number | null) => void', default: '-' },
  ],
};

export default mInputNumberDemo;
