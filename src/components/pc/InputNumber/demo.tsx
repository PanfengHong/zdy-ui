import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import InputNumber from './InputNumber';

const BasicDemo = () => {
  const [value, setValue] = useState<number | null>(1);

  return (
    <>
      <InputNumber value={value} onChange={setValue} style={{ width: 200 }} />
      <div style={{ marginTop: 8 }}>当前值：{value ?? '空'}</div>
    </>
  );
};

const StepDemo = () => {
  const [value, setValue] = useState<number | null>(5);

  return (
    <>
      <InputNumber min={0} max={10} step={1} value={value} onChange={setValue} style={{ width: 200 }} />
      <div style={{ marginTop: 8 }}>范围 0 ~ 10，步长 1</div>
    </>
  );
};

const PrecisionDemo = () => {
  const [value, setValue] = useState<number | null>(0.3);

  return (
    <>
      <InputNumber
        min={0}
        max={1}
        step={0.1}
        precision={2}
        value={value}
        onChange={setValue}
        style={{ width: 200 }}
      />
      <div style={{ marginTop: 8 }}>当前值：{value ?? '空'}</div>
    </>
  );
};

const FormatterDemo = () => {
  const [value, setValue] = useState<number | null>(88);

  return (
    <InputNumber
      value={value}
      onChange={setValue}
      prefix="¥"
      suffix="元"
      min={0}
      formatter={(v) => v.toFixed(2)}
      parser={(text) => Number(text.replace(/[^\d.-]/g, ''))}
      style={{ width: 200 }}
    />
  );
};

const inputNumberDemo: DemoConfig = {
  intro:
    '数值输入框支持受控与非受控、区间限制、步进、精度控制与自定义格式化，适用于需要精确输入数字的场景。',
  demos: [
    {
      title: '基础用法',
      code: `
const [value, setValue] = useState<number | null>(1);

<InputNumber value={value} onChange={setValue} />
      `.trim(),
      render: <BasicDemo />,
    },
    {
      title: '尺寸',
      code: `
<InputNumber size="small" defaultValue={1} />
<InputNumber size="medium" defaultValue={1} />
<InputNumber size="large" defaultValue={1} />
      `.trim(),
      render: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 200 }}>
          <InputNumber size="small" defaultValue={1} />
          <InputNumber size="medium" defaultValue={1} />
          <InputNumber size="large" defaultValue={1} />
        </div>
      ),
    },
    {
      title: '范围与步长',
      code: `
<InputNumber min={0} max={10} step={1} defaultValue={5} />
      `.trim(),
      render: <StepDemo />,
    },
    {
      title: '精度控制',
      code: `
<InputNumber min={0} max={1} step={0.1} precision={2} defaultValue={0.3} />
      `.trim(),
      render: <PrecisionDemo />,
    },
    {
      title: '前后缀与格式化',
      code: `
<InputNumber
  prefix="¥"
  suffix="元"
  min={0}
  formatter={(v) => v.toFixed(2)}
  parser={(text) => Number(text.replace(/[^\\d.-]/g, ''))}
  defaultValue={88}
/>
      `.trim(),
      render: <FormatterDemo />,
    },
    {
      title: '禁用与只读',
      code: `
<InputNumber disabled defaultValue={1} />
<InputNumber readOnly defaultValue={1} />
      `.trim(),
      render: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 200 }}>
          <InputNumber disabled defaultValue={1} />
          <InputNumber readOnly defaultValue={1} />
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
    { prop: 'controls', desc: '是否显示步进按钮', type: 'boolean', default: 'true' },
    { prop: 'size', desc: '尺寸', type: "'small' | 'medium' | 'large'", default: "'medium'" },
    { prop: 'placeholder', desc: '占位提示', type: 'string', default: '-' },
    { prop: 'prefix', desc: '前缀内容', type: 'ReactNode', default: '-' },
    { prop: 'suffix', desc: '后缀内容', type: 'ReactNode', default: '-' },
    { prop: 'formatter', desc: '展示格式化', type: '(value: number) => string', default: '-' },
    { prop: 'parser', desc: '文本解析', type: '(text: string) => number', default: '-' },
    { prop: 'onChange', desc: '值变化回调', type: '(value: number | null) => void', default: '-' },
  ],
};

export default inputNumberDemo;
