/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';

import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Icon from '../../shared/Icon/Icon';
import Segmented from './Segmented';
import type { SegmentedValue } from './types';

const viewLabels: Record<string, string> = {
  day: '日视图',
  week: '周视图',
  month: '月视图'
};

const BasicDemo = () => {
  const [value, setValue] = useState<SegmentedValue>('week');

  return (
    <div>
      <Segmented
        value={value}
        onChange={setValue}
        options={[
          { label: '日', value: 'day' },
          { label: '周', value: 'week' },
          { label: '月', value: 'month' }
        ]}
      />
      <p style={{ margin: '8px 0 0', color: '#8c8c8c', fontSize: 13 }}>
        当前视图：{viewLabels[String(value)]}
      </p>
    </div>
  );
};

const SizeDemo = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12 }}>
    <Segmented
      size="small"
      defaultValue="list"
      options={[
        { label: '列表', value: 'list' },
        { label: '卡片', value: 'card' }
      ]}
    />
    <Segmented
      defaultValue="list"
      options={[
        { label: '列表', value: 'list' },
        { label: '卡片', value: 'card' }
      ]}
    />
    <Segmented
      size="large"
      defaultValue="list"
      options={[
        { label: '列表', value: 'list' },
        { label: '卡片', value: 'card' }
      ]}
    />
  </div>
);

const BlockAndIconDemo = () => (
  <div style={{ maxWidth: 360 }}>
    <Segmented
      block
      defaultValue="personal"
      options={[
        { label: '个人', value: 'personal', icon: <Icon type="user" size={14} /> },
        { label: '团队', value: 'team', icon: <Icon type="users" size={14} /> }
      ]}
    />
  </div>
);

const DisabledDemo = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12 }}>
    <Segmented
      disabled
      defaultValue="week"
      options={[
        { label: '日', value: 'day' },
        { label: '周', value: 'week' },
        { label: '月', value: 'month' }
      ]}
    />
    <Segmented
      defaultValue="week"
      options={[
        { label: '日', value: 'day' },
        { label: '周', value: 'week' },
        { label: '自定义（不可用）', value: 'custom', disabled: true }
      ]}
    />
  </div>
);

const segmentedDemo: DemoConfig = {
  intro:
    '分段控制器用于在一组互斥选项中切换单个值，适用于表单、筛选栏、视图切换等紧凑场景；与 Tabs 不同，它不承载内容面板，语义为单选组。',
  demos: [
    {
      title: '基础用法',
      desc: '通过 options 配置选项，value 受控、onChange 获取选中值；非受控时默认选中第一个可用项。',
      code: `const [value, setValue] = useState('week');

<Segmented
  value={value}
  onChange={setValue}
  options={[
    { label: '日', value: 'day' },
    { label: '周', value: 'week' },
    { label: '月', value: 'month' }
  ]}
/>`,
      render: <BasicDemo />
    },
    {
      title: '尺寸',
      desc: 'size 支持 small、medium、large 三种尺寸，适配不同的容器密度。',
      code: `<Segmented size="small" options={options} />
<Segmented options={options} />
<Segmented size="large" options={options} />`,
      render: <SizeDemo />
    },
    {
      title: '撑满宽度与图标',
      desc: 'block 使控件撑满父容器且选项等分宽度；选项可通过 icon 配置前置图标。',
      code: `<Segmented
  block
  defaultValue="personal"
  options={[
    { label: '个人', value: 'personal', icon: <Icon type="user" size={14} /> },
    { label: '团队', value: 'team', icon: <Icon type="users" size={14} /> }
  ]}
/>`,
      render: <BlockAndIconDemo />
    },
    {
      title: '禁用',
      desc: 'disabled 禁用整个控件，也可单独禁用某个选项；禁用项在键盘导航中会被跳过。',
      code: `<Segmented disabled defaultValue="week" options={options} />

<Segmented
  defaultValue="week"
  options={[
    { label: '日', value: 'day' },
    { label: '周', value: 'week' },
    { label: '自定义（不可用）', value: 'custom', disabled: true }
  ]}
/>`,
      render: <DisabledDemo />
    }
  ],
  api: [
    { prop: 'options', desc: '选项列表', type: 'SegmentedOption[]', default: '[]' },
    { prop: 'value', desc: '当前选中值（受控）', type: 'string | number', default: '-' },
    { prop: 'defaultValue', desc: '默认选中值（非受控），默认第一个可用项', type: 'string | number', default: '-' },
    { prop: 'size', desc: '尺寸', type: "'small' | 'medium' | 'large'", default: "'medium'" },
    { prop: 'block', desc: '是否撑满父容器宽度', type: 'boolean', default: 'false' },
    { prop: 'disabled', desc: '是否整体禁用', type: 'boolean', default: 'false' },
    { prop: 'onChange', desc: '选中值变化回调', type: '(value) => void', default: '-' },
    { prop: 'options[].label', desc: '选项文案', type: 'ReactNode', default: '-' },
    { prop: 'options[].value', desc: '选项值', type: 'string | number', default: '-' },
    { prop: 'options[].icon', desc: '选项前置图标', type: 'ReactNode', default: '-' },
    { prop: 'options[].disabled', desc: '是否禁用该选项', type: 'boolean', default: 'false' }
  ]
};

export default segmentedDemo;
