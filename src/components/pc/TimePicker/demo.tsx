/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import type { DateRange } from '../../../types';
import TimePicker from './TimePicker';

const fmt = (d: Date | null) => {
  if (!d) return '未选择';
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
};

const BasicDemo = () => {
  const [value, setValue] = useState<Date | null>(null);
  return (
    <>
      <div style={{ marginBottom: 12 }}>
        <span>选中时间：</span>
        <strong style={{ color: '#1890ff' }}>{fmt(value)}</strong>
      </div>
      <TimePicker onChange={(v) => setValue(Array.isArray(v) ? null : v)} />
    </>
  );
};

const ControlledDemo = () => {
  const [controlled, setControlled] = useState<Date | null>(new Date(2025, 0, 1, 9, 30, 0));
  return (
    <>
      <div style={{ marginBottom: 12 }}>
        <span>当前时间：</span>
        <strong style={{ color: '#1890ff' }}>{fmt(controlled)}</strong>
      </div>
      <TimePicker value={controlled} onChange={(v) => setControlled(Array.isArray(v) ? null : v)} />
    </>
  );
};

const RangeDemo = () => {
  const [value, setValue] = useState<DateRange | null>(null);
  return (
    <>
      <div style={{ marginBottom: 12 }}>
        <span>选中时间范围：</span>
        <strong style={{ color: '#1890ff' }}>
          {value ? `${fmt(value[0])} ~ ${fmt(value[1])}` : '未选择'}
        </strong>
      </div>
      <TimePicker range value={value} onChange={(v) => setValue(Array.isArray(v) ? v : null)} />
    </>
  );
};

const timePickerDemo: DemoConfig = {
  demos: [
    {
      title: '基础用法',
      code: `<TimePicker onChange={(v) => setValue(v)} />`,
      render: <BasicDemo />,
    },
    {
      title: '范围选择',
      desc: '设置 range 后左右两栏分别选择开始与结束时间，value / onChange 使用 [开始, 结束] 数组。',
      code: `const [range, setRange] = useState<[Date, Date] | null>(null);\n\n<TimePicker range value={range} onChange={(v) => setRange(Array.isArray(v) ? v : null)} />`,
      render: <RangeDemo />,
    },
    {
      title: '受控用法',
      code: `const [time, setTime] = useState(new Date(2025, 0, 1, 9, 30, 0));\n\n<TimePicker value={time} onChange={(t) => setTime(t)} />`,
      render: <ControlledDemo />,
    },
    {
      title: '快捷选项',
      desc: '通过 presets 配置快捷时间，value 支持日期或返回日期的函数，函数会在每次展开面板时重新计算。',
      code: `const at = (hour: number, minute: number) => () => {\n  const d = new Date();\n  d.setHours(hour, minute, 0, 0);\n  return d;\n};\n\nconst presets = [\n  { label: '现在', value: () => new Date() },\n  { label: '09:00', value: at(9, 0) },\n  { label: '12:00', value: at(12, 0) },\n  { label: '18:00', value: at(18, 0) },\n  { label: '23:59', value: at(23, 59) }\n];\n\n<TimePicker presets={presets} />`,
      render: (
        <TimePicker
          presets={[
            { label: '现在', value: () => new Date() },
            {
              label: '09:00',
              value: () => {
                const d = new Date();
                d.setHours(9, 0, 0, 0);
                return d;
              },
            },
            {
              label: '12:00',
              value: () => {
                const d = new Date();
                d.setHours(12, 0, 0, 0);
                return d;
              },
            },
            {
              label: '18:00',
              value: () => {
                const d = new Date();
                d.setHours(18, 0, 0, 0);
                return d;
              },
            },
            {
              label: '23:59',
              value: () => {
                const d = new Date();
                d.setHours(23, 59, 0, 0);
                return d;
              },
            },
          ]}
        />
      ),
    },
    {
      title: '步长',
      code: `<TimePicker hourStep={2} minuteStep={15} secondStep={10} />`,
      render: <TimePicker hourStep={2} minuteStep={15} secondStep={10} />,
    },
    {
      title: '禁用选项',
      code: `<TimePicker\n  disabledHours={() => [0, 1, 2, 3, 4, 5]}\n  disabledMinutes={(h) => (h === 9 ? [30, 31, 32] : [])}\n/>`,
      render: (
        <TimePicker
          disabledHours={() => [0, 1, 2, 3, 4, 5]}
          disabledMinutes={(h) => (h === 9 ? [30, 31, 32] : [])}
          hideDisabledOptions
        />
      ),
    },
    {
      title: '禁用与尺寸',
      code: `<TimePicker disabled /><TimePicker size="small" /><TimePicker size="large" />`,
      render: (
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <TimePicker disabled />
          <TimePicker size="small" />
          <TimePicker size="large" />
        </div>
      ),
    },
  ],
  api: [
    { prop: 'range', desc: '是否为范围选择', type: 'boolean', default: 'false' },
    { prop: 'value', desc: '当前时间或时间范围（受控）', type: 'Date | [Date, Date] | null', default: '-' },
    { prop: 'defaultValue', desc: '默认时间或时间范围', type: 'Date | [Date, Date] | null', default: 'null' },
    { prop: 'format', desc: '展示格式（支持 HH mm ss）', type: 'string', default: "'HH:mm:ss'" },
    { prop: 'placeholder', desc: '占位文本，范围模式支持 [开始占位, 结束占位]', type: 'string | [string, string]', default: "'请选择时间'" },
    { prop: 'disabled', desc: '是否禁用', type: 'boolean', default: 'false' },
    { prop: 'allowClear', desc: '是否允许清除', type: 'boolean', default: 'true' },
    { prop: 'size', desc: '尺寸', type: "'small' | 'medium' | 'large'", default: "'medium'" },
    { prop: 'hourStep', desc: '小时步长', type: 'number', default: '1' },
    { prop: 'minuteStep', desc: '分钟步长', type: 'number', default: '1' },
    { prop: 'secondStep', desc: '秒步长', type: 'number', default: '1' },
    { prop: 'use12Hours', desc: '是否使用 12 小时制', type: 'boolean', default: 'false' },
    { prop: 'disabledHours', desc: '禁用的小时', type: '() => number[]', default: '-' },
    { prop: 'disabledMinutes', desc: '禁用的分钟', type: '(hour) => number[]', default: '-' },
    { prop: 'disabledSeconds', desc: '禁用的秒', type: '(hour, minute) => number[]', default: '-' },
    { prop: 'hideDisabledOptions', desc: '是否隐藏禁用项', type: 'boolean', default: 'false' },
    { prop: 'presets', desc: '快捷时间选项，value 支持日期或返回日期的函数', type: '{ label: string; value: Date | (() => Date) }[]', default: '[]' },
    { prop: 'onChange', desc: '时间或时间范围变化回调', type: '(value: Date | [Date, Date] | null) => void', default: '-' },
    { prop: 'onOpenChange', desc: '面板展开状态变化回调', type: '(open: boolean) => void', default: '-' },
  ],
};

export default timePickerDemo;
