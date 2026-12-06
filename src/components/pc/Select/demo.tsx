import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Select from './Select';

const options = [
  { value: 'apple', label: '苹果' },
  { value: 'orange', label: '橙子' },
  { value: 'banana', label: '香蕉' },
  { value: 'grape', label: '葡萄' },
  { value: 'mango', label: '芒果', disabled: true }
];

const ControlledDemo = () => {
  const [value, setValue] = useState('orange');
  return (
    <>
      <Select options={options} value={value} onChange={setValue} placeholder="请选择水果" />
      <p style={{ marginTop: '12px', color: '#666', fontSize: '14px' }}>
        当前选中：{value || '无'}
      </p>
    </>
  );
};

const groupedOptions = [
  {
    label: '水果',
    options: [
      { value: 'apple', label: '苹果' },
      { value: 'orange', label: '橙子' },
      { value: 'banana', label: '香蕉' },
    ],
  },
  {
    label: '蔬菜',
    options: [
      { value: 'tomato', label: '番茄' },
      { value: 'potato', label: '土豆' },
      { value: 'carrot', label: '胡萝卜' },
    ],
  },
];

const MultipleDemo = () => {
  const [value, setValue] = useState<string[]>(['apple', 'banana']);
  return (
    <>
      <Select
        multiple
        showSearch
        value={value}
        onChange={setValue}
        options={options}
        placeholder="请选择水果"
        style={{ width: 320 }}
      />
      <p style={{ marginTop: '12px', color: '#666', fontSize: '14px' }}>
        已选：{value.length ? value.join('、') : '无'}
      </p>
    </>
  );
};

const selectDemo: DemoConfig = {
  demos: [
    {
      title: '基础示例',
      code: `const options = [\n  { value: 'apple', label: '苹果' },\n  { value: 'orange', label: '橙子' },\n  { value: 'banana', label: '香蕉' }\n];\n\n<Select options={options} placeholder="请选择水果" />`,
      render: (
        <Select options={[
          { value: 'apple', label: '苹果' },
          { value: 'orange', label: '橙子' },
          { value: 'banana', label: '香蕉' }
        ]} placeholder="请选择水果" />
      ),
    },
    {
      title: '默认选中',
      code: `<Select options={options} defaultValue="orange" placeholder="请选择水果" />`,
      render: <Select options={options} defaultValue="orange" placeholder="请选择水果" />,
    },
    {
      title: '受控模式',
      code: `const [value, setValue] = useState('orange');\n\n<Select options={options} value={value} onChange={setValue} placeholder="请选择水果" />\n<p>当前选中：{value || '无'}</p>`,
      render: <ControlledDemo />,
    },
    {
      title: '禁用状态',
      code: `<Select options={options} disabled placeholder="禁用状态" />`,
      render: <Select options={options} disabled placeholder="禁用状态" />,
    },
    {
      title: '禁用选项',
      code: `<Select options={[\n  { value: 'apple', label: '苹果' },\n  { value: 'orange', label: '橙子（禁用）', disabled: true },\n  { value: 'banana', label: '香蕉' }\n]} placeholder="禁用选项" />`,
      render: (
        <Select options={[
          { value: 'apple', label: '苹果' },
          { value: 'orange', label: '橙子（禁用）', disabled: true },
          { value: 'banana', label: '香蕉' }
        ]} placeholder="禁用选项" />
      ),
    },
    {
      title: '可搜索',
      code: `<Select\n  options={options}\n  showSearch\n  searchPlaceholder="搜索水果"\n  placeholder="请选择水果"\n/>`,
      render: <Select options={options} showSearch searchPlaceholder="搜索水果" placeholder="请选择水果" />,
    },
    {
      title: '分组选项',
      code: `const groupedOptions = [\n  { label: '水果', options: [{ value: 'apple', label: '苹果' }] },\n  { label: '蔬菜', options: [{ value: 'tomato', label: '番茄' }] }\n];\n\n<Select options={groupedOptions} placeholder="请选择" />`,
      render: <Select options={groupedOptions} placeholder="请选择" />,
    },
    {
      title: '多选',
      code: `const [value, setValue] = useState(['apple', 'banana']);\n\n<Select\n  multiple\n  showSearch\n  value={value}\n  onChange={setValue}\n  options={options}\n  placeholder="请选择水果"\n  style={{ width: 320 }}\n/>`,
      render: <MultipleDemo />,
    },
  ],
  api: [
    { prop: 'value', desc: '当前选中值，多选时为字符串数组', type: 'string | string[]', default: '-' },
    { prop: 'defaultValue', desc: '默认选中值', type: 'string | string[]', default: '-' },
    { prop: 'options', desc: '选项列表，支持分组', type: 'SelectItem[]', default: '-' },
    { prop: 'placeholder', desc: '占位提示', type: 'string', default: "'请选择'" },
    { prop: 'disabled', desc: '是否禁用', type: 'boolean', default: 'false' },
    { prop: 'multiple', desc: '是否开启多选，选中项以标签展示', type: 'boolean', default: 'false' },
    { prop: 'showSearch', desc: '是否开启搜索，默认按选项文本过滤', type: 'boolean', default: 'false' },
    { prop: 'searchPlaceholder', desc: '搜索框占位提示', type: 'string', default: "'搜索'" },
    { prop: 'filterOption', desc: '自定义搜索过滤逻辑', type: '(input, option) => boolean', default: '-' },
    { prop: 'maxTagCount', desc: '多选时最多展示的标签数量，超出显示 +N', type: 'number', default: '-' },
    { prop: 'onChange', desc: '值变化回调', type: '(value: string | string[]) => void', default: '-' },
  ],
};

export default selectDemo;
