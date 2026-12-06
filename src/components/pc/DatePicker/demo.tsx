import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import DatePicker from './DatePicker';

const fmt = (d: Date | null) => {
  if (!d) return '未选择';
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const BasicDemo = () => {
  const [value, setValue] = useState<Date | null>(null);
  return (
    <>
      <div style={{ marginBottom: 12 }}>
        <span>选中日期：</span>
        <strong style={{ color: '#1890ff' }}>{fmt(value)}</strong>
      </div>
      <DatePicker onChange={(d) => setValue(d)} />
    </>
  );
};

const ControlledDemo = () => {
  const [controlled, setControlled] = useState<Date | null>(new Date(2025, 5, 15));
  return (
    <>
      <div style={{ marginBottom: 12 }}>
        <span>当前日期：</span>
        <strong style={{ color: '#1890ff' }}>{fmt(controlled)}</strong>
      </div>
      <DatePicker value={controlled} onChange={(d) => setControlled(d)} />
    </>
  );
};

const datePickerDemo: DemoConfig = {
  demos: [
    {
      title: '基础用法',
      code: `<DatePicker onChange={(d) => setValue(d)} />`,
      render: <BasicDemo />,
    },
    {
      title: '受控用法',
      code: `const [date, setDate] = useState(new Date(2025, 5, 15));\n\n<DatePicker value={date} onChange={(d) => setDate(d)} />`,
      render: <ControlledDemo />,
    },
    {
      title: '禁用日期',
      code: `<DatePicker\n  disabledDate={(date) => {\n    const day = date.getDay();\n    return day === 0 || day === 6;\n  }}\n/>`,
      render: (
        <DatePicker
          disabledDate={(date) => {
            const day = date.getDay();
            return day === 0 || day === 6;
          }}
        />
      ),
    },
    {
      title: '禁用与尺寸',
      code: `<DatePicker disabled /><DatePicker size="small" /><DatePicker size="large" />`,
      render: (
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <DatePicker disabled />
          <DatePicker size="small" />
          <DatePicker size="large" />
        </div>
      ),
    },
    {
      title: '快捷选项',
      desc: '通过 presets 配置快捷日期，value 支持日期或返回日期的函数，函数会在每次展开面板时重新计算。',
      code: `const presets = [\n  { label: '今天', value: () => new Date() },\n  { label: '昨天', value: () => {\n    const d = new Date();\n    d.setDate(d.getDate() - 1);\n    return d;\n  } },\n  { label: '一周前', value: () => {\n    const d = new Date();\n    d.setDate(d.getDate() - 7);\n    return d;\n  } },\n  { label: '本月第一天', value: () => {\n    const d = new Date();\n    return new Date(d.getFullYear(), d.getMonth(), 1);\n  } }\n];\n\n<DatePicker presets={presets} />`,
      render: (
        <DatePicker
          presets={[
            { label: '今天', value: () => new Date() },
            {
              label: '昨天',
              value: () => {
                const d = new Date();
                d.setDate(d.getDate() - 1);
                return d;
              },
            },
            {
              label: '一周前',
              value: () => {
                const d = new Date();
                d.setDate(d.getDate() - 7);
                return d;
              },
            },
            {
              label: '一个月前',
              value: () => {
                const d = new Date();
                d.setMonth(d.getMonth() - 1);
                return d;
              },
            },
            {
              label: '本月第一天',
              value: () => {
                const d = new Date();
                return new Date(d.getFullYear(), d.getMonth(), 1);
              },
            },
          ]}
        />
      ),
    },
    {
      title: '自定义格式',
      code: `<DatePicker format="YYYY/MM/DD" />`,
      render: <DatePicker format="YYYY/MM/DD" />,
    },
  ],
  api: [
    { prop: 'value', desc: '当前日期（受控）', type: 'Date | null', default: '-' },
    { prop: 'defaultValue', desc: '默认日期', type: 'Date | null', default: 'null' },
    { prop: 'format', desc: '展示格式（支持 YYYY MM DD）', type: 'string', default: "'YYYY-MM-DD'" },
    { prop: 'placeholder', desc: '占位文本', type: 'string', default: "'请选择日期'" },
    { prop: 'disabled', desc: '是否禁用', type: 'boolean', default: 'false' },
    { prop: 'disabledDate', desc: '不可选择的日期', type: '(date: Date) => boolean', default: '-' },
    { prop: 'allowClear', desc: '是否允许清除', type: 'boolean', default: 'true' },
    { prop: 'size', desc: '尺寸', type: "'small' | 'medium' | 'large'", default: "'medium'" },
    { prop: 'presets', desc: '快捷日期选项，value 支持日期或返回日期的函数', type: '{ label: string; value: Date | (() => Date) }[]', default: '[]' },
    { prop: 'onChange', desc: '日期变化回调', type: '(date: Date | null) => void', default: '-' },
    { prop: 'onOpenChange', desc: '面板展开状态变化回调', type: '(open: boolean) => void', default: '-' },
  ],
};

export default datePickerDemo;
