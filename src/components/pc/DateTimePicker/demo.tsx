/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import type { DateRange } from '../../../types';
import DateTimePicker from './DateTimePicker';

const fmt = (d: Date | null) => {
  if (!d) return '未选择';
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
};

const BasicDemo = () => {
  const [value, setValue] = useState<Date | null>(null);
  return (
    <>
      <div style={{ marginBottom: 12 }}>
        <span>选中值：</span>
        <strong style={{ color: '#1890ff' }}>{fmt(value)}</strong>
      </div>
      <DateTimePicker onChange={(v) => setValue(Array.isArray(v) ? null : v)} />
    </>
  );
};

const ControlledDemo = () => {
  const [controlled, setControlled] = useState<Date | null>(new Date(2025, 5, 15, 9, 30, 0));
  return (
    <>
      <div style={{ marginBottom: 12 }}>
        <span>当前值：</span>
        <strong style={{ color: '#1890ff' }}>{fmt(controlled)}</strong>
      </div>
      <DateTimePicker value={controlled} onChange={(v) => setControlled(Array.isArray(v) ? null : v)} />
    </>
  );
};

const RangeDemo = () => {
  const [value, setValue] = useState<DateRange | null>(null);
  return (
    <>
      <div style={{ marginBottom: 12 }}>
        <span>选中范围：</span>
        <strong style={{ color: '#1890ff' }}>
          {value ? `${fmt(value[0])} ~ ${fmt(value[1])}` : '未选择'}
        </strong>
      </div>
      <DateTimePicker range value={value} onChange={(v) => setValue(Array.isArray(v) ? v : null)} />
    </>
  );
};

const dateTimePickerDemo: DemoConfig = {
  demos: [
    {
      title: '基础用法',
      code: `<DateTimePicker onChange={(v) => setValue(v)} />`,
      render: <BasicDemo />,
    },
    {
      title: '范围选择',
      desc: '设置 range 后使用双月面板选择起止日期时间，可在底部分别调整开始与结束时间，点击确定提交。',
      code: `const [range, setRange] = useState<[Date, Date] | null>(null);\n\n<DateTimePicker range value={range} onChange={(v) => setRange(Array.isArray(v) ? v : null)} />`,
      render: <RangeDemo />,
    },
    {
      title: '受控用法',
      code: `const [val, setVal] = useState(new Date(2025, 5, 15, 9, 30, 0));\n\n<DateTimePicker value={val} onChange={(v) => setVal(v)} />`,
      render: <ControlledDemo />,
    },
    {
      title: '仅日期（showTime=false）',
      code: `<DateTimePicker showTime={false} />`,
      render: <DateTimePicker showTime={false} />,
    },
    {
      title: '禁用日期',
      code: `<DateTimePicker\n  disabledDate={(date) => {\n    const day = date.getDay();\n    return day === 0 || day === 6;\n  }}\n/>`,
      render: (
        <DateTimePicker
          disabledDate={(date) => {
            const day = date.getDay();
            return day === 0 || day === 6;
          }}
        />
      ),
    },
    {
      title: '快捷选项',
      desc: '通过 presets 配置快捷日期时间，value 支持日期或返回日期的函数，函数会在每次展开面板时重新计算。',
      code: `const at = (dayOffset: number, hour: number) => () => {\n  const d = new Date();\n  d.setDate(d.getDate() + dayOffset);\n  d.setHours(hour, 0, 0, 0);\n  return d;\n};\n\nconst presets = [\n  { label: '现在', value: () => new Date() },\n  { label: '今天 09:00', value: at(0, 9) },\n  { label: '今天 18:00', value: at(0, 18) },\n  { label: '明天 09:00', value: at(1, 9) },\n  { label: '明天 18:00', value: at(1, 18) }\n];\n\n<DateTimePicker presets={presets} />`,
      render: (
        <DateTimePicker
          presets={[
            { label: '现在', value: () => new Date() },
            {
              label: '今天 09:00',
              value: () => {
                const d = new Date();
                d.setHours(9, 0, 0, 0);
                return d;
              },
            },
            {
              label: '今天 18:00',
              value: () => {
                const d = new Date();
                d.setHours(18, 0, 0, 0);
                return d;
              },
            },
            {
              label: '明天 09:00',
              value: () => {
                const d = new Date();
                d.setDate(d.getDate() + 1);
                d.setHours(9, 0, 0, 0);
                return d;
              },
            },
            {
              label: '明天 18:00',
              value: () => {
                const d = new Date();
                d.setDate(d.getDate() + 1);
                d.setHours(18, 0, 0, 0);
                return d;
              },
            },
          ]}
        />
      ),
    },
    {
      title: '禁用与尺寸',
      code: `<DateTimePicker disabled /><DateTimePicker size="small" /><DateTimePicker size="large" />`,
      render: (
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <DateTimePicker disabled />
          <DateTimePicker size="small" />
          <DateTimePicker size="large" />
        </div>
      ),
    },
  ],
  api: [
    { prop: 'range', desc: '是否为范围选择', type: 'boolean', default: 'false' },
    { prop: 'value', desc: '当前日期时间或范围（受控）', type: 'Date | [Date, Date] | null', default: '-' },
    { prop: 'defaultValue', desc: '默认日期时间或范围', type: 'Date | [Date, Date] | null', default: 'null' },
    { prop: 'format', desc: '展示格式（支持 YYYY MM DD HH mm ss）', type: 'string', default: "'YYYY-MM-DD HH:mm:ss'" },
    { prop: 'placeholder', desc: '占位文本，范围模式支持 [开始占位, 结束占位]', type: 'string | [string, string]', default: "'请选择日期时间'" },
    { prop: 'disabled', desc: '是否禁用', type: 'boolean', default: 'false' },
    { prop: 'disabledDate', desc: '不可选择的日期', type: '(date: Date) => boolean', default: '-' },
    { prop: 'allowClear', desc: '是否允许清除', type: 'boolean', default: 'true' },
    { prop: 'size', desc: '尺寸', type: "'small' | 'medium' | 'large'", default: "'medium'" },
    { prop: 'showTime', desc: '是否显示时间选择面板', type: 'boolean', default: 'true' },
    { prop: 'presets', desc: '快捷日期时间选项，value 支持日期或返回日期的函数', type: '{ label: string; value: Date | (() => Date) }[]', default: '[]' },
    { prop: 'onChange', desc: '日期时间或范围变化回调', type: '(value: Date | [Date, Date] | null) => void', default: '-' },
    { prop: 'onOpenChange', desc: '面板展开状态变化回调', type: '(open: boolean) => void', default: '-' },
  ],
};

export default dateTimePickerDemo;
