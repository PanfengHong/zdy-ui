/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';

import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MSelect from './MSelect';
import type { MSelectOption, MSelectValue } from './MSelect';

const cityOptions: MSelectOption[] = [
  { label: '北京', value: 'beijing' },
  { label: '上海', value: 'shanghai' },
  { label: '广州', value: 'guangzhou' },
  { label: '深圳', value: 'shenzhen' },
  { label: '杭州', value: 'hangzhou' },
  { label: '成都', value: 'chengdu' },
  { label: '武汉', value: 'wuhan' },
  { label: '西安', value: 'xian' }
];

const hotCities: MSelectOption[] = [
  { label: '北京', value: 'beijing' },
  { label: '上海', value: 'shanghai' },
  { label: '广州', value: 'guangzhou' },
  { label: '深圳', value: 'shenzhen' },
  { label: '杭州', value: 'hangzhou' },
  { label: '成都', value: 'chengdu' },
  { label: '武汉', value: 'wuhan' },
  { label: '西安', value: 'xian' },
  { label: '重庆', value: 'chongqing' }
];

const BasicDemo = () => {
  const [value, setValue] = useState<MSelectValue>('');
  const current = cityOptions.find(option => option.value === value);

  return (
    <div className="mdemo-stack">
      <MSelect
        inline
        placeholder="请选择城市"
        options={cityOptions}
        value={value}
        onChange={next => setValue(next)}
      />
      <p className="mdemo-tip">当前选择：{current ? current.label : '未选择'}</p>
    </div>
  );
};

const DisabledDemo = () => {
  const [value, setValue] = useState<MSelectValue>('express');

  return (
    <div className="mdemo-stack">
      <MSelect
        inline
        title="选择配送方式"
        options={[
          { label: '标准配送（包邮）', value: 'standard' },
          { label: '次日达', value: 'express' },
          { label: '当日达（暂不可用）', value: 'same-day', disabled: true }
        ]}
        value={value}
        onChange={next => setValue(next)}
      />
      <MSelect inline disabled placeholder="禁用状态" options={cityOptions} />
    </div>
  );
};

const MultipleDemo = () => {
  const [values, setValues] = useState<MSelectValue[]>(['beijing', 'hangzhou']);
  const labels = values
    .map(value => cityOptions.find(option => option.value === value)?.label)
    .filter(Boolean);

  return (
    <div className="mdemo-stack">
      <MSelect
        inline
        multiple
        title="选择城市（可多选）"
        options={cityOptions}
        value={values}
        onChange={next => setValues(next)}
      />
      <p className="mdemo-tip">
        已选 {values.length} 项：{labels.length > 0 ? labels.join('、') : '无'}
      </p>
    </div>
  );
};

const SearchDemo = () => {
  const [value, setValue] = useState<MSelectValue>('');
  const current = cityOptions.find(option => option.value === value);

  return (
    <div className="mdemo-stack">
      <MSelect
        inline
        showSearch
        searchPlaceholder="搜索城市名称"
        title="搜索城市"
        options={cityOptions}
        value={value}
        onChange={next => setValue(next)}
      />
      <p className="mdemo-tip">当前选择：{current ? current.label : '未选择'}</p>
    </div>
  );
};

const ColumnsDemo = () => {
  const [value, setValue] = useState<MSelectValue>('beijing');
  const current = hotCities.find(option => option.value === value);

  return (
    <div className="mdemo-stack">
      <MSelect
        inline
        columns={3}
        title="选择城市"
        options={hotCities}
        value={value}
        onChange={next => setValue(next)}
      />
      <p className="mdemo-tip">当前选择：{current ? current.label : '未选择'}</p>
    </div>
  );
};

const ComboDemo = () => {
  const [values, setValues] = useState<MSelectValue[]>(['beijing']);

  return (
    <div className="mdemo-stack">
      <MSelect
        inline
        multiple
        showSearch
        columns={2}
        title="选择城市"
        options={cityOptions}
        value={values}
        onChange={next => setValues(next)}
      />
      <p className="mdemo-tip">已选 {values.length} 项</p>
    </div>
  );
};

const mSelectDemo: DemoConfig = {
  intro:
    '移动端选择器用于从一组选项中选择值。点击触发区从底部弹出选项面板，支持单选/多选、搜索过滤与多列宫格展示，选中项高亮并带勾选标记；多选模式下点击选项不会关闭面板，点击底部「完成」收起。',
  demos: [
    {
      title: '基础用法',
      desc: '通过 options 配置选项，value 受控、onChange 获取选择结果。',
      code: `<MSelect
  placeholder="请选择城市"
  options={[
    { label: '北京', value: 'beijing' },
    { label: '上海', value: 'shanghai' },
    { label: '广州', value: 'guangzhou' }
  ]}
  value={value}
  onChange={next => setValue(next)}
/>`,
      render: <BasicDemo />
    },
    {
      title: '禁用项与自定义标题',
      desc: '单个选项可通过 disabled 置灰，选择器整体也可禁用；title 自定义弹层标题。',
      code: `<MSelect
  title="选择配送方式"
  options={[
    { label: '标准配送（包邮）', value: 'standard' },
    { label: '次日达', value: 'express' },
    { label: '当日达（暂不可用）', value: 'same-day', disabled: true }
  ]}
  value={value}
  onChange={next => setValue(next)}
/>

<MSelect disabled placeholder="禁用状态" options={options} />`,
      render: <DisabledDemo />
    },
    {
      title: '多选',
      desc: '设置 multiple 开启多选，value 为数组；点击选项切换选中状态且不会关闭面板，底部按钮变为「完成」。',
      code: `const [values, setValues] = useState<MSelectValue[]>(['beijing', 'hangzhou']);

<MSelect
  multiple
  title="选择城市（可多选）"
  options={options}
  value={values}
  onChange={next => setValues(next)}
/>`,
      render: <MultipleDemo />
    },
    {
      title: '搜索',
      desc: '设置 showSearch 在面板顶部展示搜索框，默认按选项文案包含匹配，可通过 filterOption 自定义过滤规则。',
      code: `<MSelect
  showSearch
  searchPlaceholder="搜索城市名称"
  title="搜索城市"
  options={options}
  value={value}
  onChange={next => setValue(next)}
/>`,
      render: <SearchDemo />
    },
    {
      title: '多列',
      desc: 'columns 控制选项列数，大于 1 时以宫格形式展示，适合城市、分类等短文案选项。',
      code: `<MSelect
  columns={3}
  title="选择城市"
  options={options}
  value={value}
  onChange={next => setValue(next)}
/>`,
      render: <ColumnsDemo />
    },
    {
      title: '组合使用',
      desc: '多选、搜索与多列可同时开启，满足城市筛选等复杂选择场景。',
      code: `<MSelect
  multiple
  showSearch
  columns={2}
  title="选择城市"
  options={options}
  value={values}
  onChange={next => setValues(next)}
/>`,
      render: <ComboDemo />
    }
  ],
  api: [
    { prop: 'options', desc: '选项列表', type: 'MSelectOption[]', default: '[]' },
    { prop: 'value', desc: '当前选中值（受控），多选时为数组', type: 'string | number | (string | number)[]', default: '-' },
    { prop: 'defaultValue', desc: '初始选中值（非受控），多选时为数组', type: 'string | number | (string | number)[]', default: '-' },
    { prop: 'multiple', desc: '是否开启多选', type: 'boolean', default: 'false' },
    { prop: 'showSearch', desc: '是否展示搜索框', type: 'boolean', default: 'false' },
    { prop: 'searchPlaceholder', desc: '搜索框占位文案', type: 'string', default: "'搜索选项'" },
    { prop: 'filterOption', desc: '自定义搜索过滤规则，默认按文案包含匹配', type: '(input, option) => boolean', default: '-' },
    { prop: 'columns', desc: '选项列数，大于 1 时以宫格展示', type: 'number', default: '1' },
    { prop: 'placeholder', desc: '未选择时的占位文案', type: 'string', default: "'请选择'" },
    { prop: 'title', desc: '弹层标题', type: 'ReactNode', default: "'请选择'" },
    { prop: 'disabled', desc: '是否禁用选择器', type: 'boolean', default: 'false' },
    { prop: 'closeOnMaskClick', desc: '点击遮罩是否关闭', type: 'boolean', default: 'true' },
    { prop: 'inline', desc: '内联渲染，铺满最近定位父级（预览场景）', type: 'boolean', default: 'false' },
    { prop: 'onChange', desc: '选中回调，多选时返回值数组与选项数组', type: '(value, option | options) => void', default: '-' },
    { prop: 'onOpen', desc: '弹层打开回调', type: 'function', default: '-' },
    { prop: 'onClose', desc: '弹层关闭回调', type: 'function', default: '-' },
    { prop: 'options[].label', desc: '选项文案', type: 'ReactNode', default: '-' },
    { prop: 'options[].value', desc: '选项值', type: 'string | number', default: '-' },
    { prop: 'options[].disabled', desc: '是否禁用该选项', type: 'boolean', default: 'false' }
  ]
};

export default mSelectDemo;
