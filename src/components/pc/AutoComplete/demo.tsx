/* eslint-disable react-refresh/only-export-components */
import { useEffect, useRef, useState } from 'react';

import type { DemoConfig } from '../../../pages/Components/Demo/types';
import AutoComplete from './AutoComplete';
import type { AutoCompleteOptionItem } from './types';

const emails = [
  'zhangxiaoming@example.com',
  'zhangwei@example.com',
  'lina@example.com',
  'wangfang@example.com',
  'liuyang@example.com',
  'chenjing@example.com'
];

const memberOptions: AutoCompleteOptionItem[] = [
  { value: 'zhangxiaoming', label: '张小明（产品设计中心）' },
  { value: 'lina', label: '李娜（研发中心）' },
  { value: 'wangfang', label: '王芳（市场中心）' },
  { value: 'chenjing', label: '陈静（已离职）', disabled: true }
];

const BasicDemo = () => {
  const [value, setValue] = useState('');

  return (
    <div style={{ maxWidth: 360 }}>
      <AutoComplete
        value={value}
        onChange={setValue}
        options={emails}
        placeholder="输入邮箱前缀，如 zhang"
      />
      <p style={{ margin: '8px 0 0', color: '#8c8c8c', fontSize: 13 }}>当前输入：{value || '空'}</p>
    </div>
  );
};

const CustomOptionDemo = () => (
  <div style={{ maxWidth: 360 }}>
    <AutoComplete
      options={memberOptions}
      placeholder="输入成员姓名"
      notFoundContent="没有匹配的成员"
    />
  </div>
);

const AsyncDemo = () => {
  const [value, setValue] = useState('');
  const [options, setOptions] = useState<AutoCompleteOptionItem[]>([]);
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
  }, []);

  const handleSearch = (input: string) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (!input.trim()) {
      setOptions([]);
      return;
    }
    // 模拟 400ms 后返回异步结果
    timerRef.current = window.setTimeout(() => {
      const keyword = input.trim().toLowerCase();
      setOptions(emails.filter(email => email.toLowerCase().includes(keyword)));
    }, 400);
  };

  return (
    <div style={{ maxWidth: 360 }}>
      <AutoComplete
        value={value}
        onChange={setValue}
        onSearch={handleSearch}
        options={options}
        filterOption={false}
        placeholder="输入 zhang 体验异步搜索"
        notFoundContent="暂无异步搜索结果"
      />
    </div>
  );
};

const SizeAndDisabledDemo = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 360 }}>
    <AutoComplete size="small" options={emails} placeholder="小尺寸" />
    <AutoComplete options={emails} placeholder="默认尺寸" />
    <AutoComplete disabled defaultValue="zhangxiaoming@example.com" options={emails} />
  </div>
);

const autoCompleteDemo: DemoConfig = {
  intro:
    '自动完成组件在输入框下方展示候选建议，支持本地过滤、异步搜索、自定义选项文案与禁用项；输入值可自由填写，选中候选项后回填到输入框。',
  demos: [
    {
      title: '基础用法',
      desc: '通过 options 传入候选列表，默认按输入值做不区分大小写的包含匹配。',
      code: `const [value, setValue] = useState('');

<AutoComplete
  value={value}
  onChange={setValue}
  options={['zhangxiaoming@example.com', 'lina@example.com']}
  placeholder="输入邮箱前缀"
/>`,
      render: <BasicDemo />
    },
    {
      title: '自定义选项',
      desc: 'options 支持对象形式，label 可为任意节点；disabled 可禁用单个候选项，notFoundContent 自定义空状态。',
      code: `<AutoComplete
  options={[
    { value: 'zhangxiaoming', label: '张小明（产品设计中心）' },
    { value: 'lina', label: '李娜（研发中心）' },
    { value: 'chenjing', label: '陈静（已离职）', disabled: true }
  ]}
  placeholder="输入成员姓名"
  notFoundContent="没有匹配的成员"
/>`,
      render: <CustomOptionDemo />
    },
    {
      title: '异步搜索',
      desc: '通过 onSearch 触发请求，配合 filterOption={false} 直接展示异步返回的候选，避免二次本地过滤。',
      code: `<AutoComplete
  value={value}
  onChange={setValue}
  onSearch={handleSearch}
  options={options}
  filterOption={false}
  placeholder="输入 zhang 体验异步搜索"
/>`,
      render: <AsyncDemo />
    },
    {
      title: '尺寸与禁用',
      desc: '尺寸与 Input 保持一致，支持 small / medium / large；设置 disabled 禁用整个组件。',
      code: `<AutoComplete size="small" options={options} />
<AutoComplete options={options} />
<AutoComplete disabled defaultValue="zhangxiaoming@example.com" options={options} />`,
      render: <SizeAndDisabledDemo />
    }
  ],
  api: [
    { prop: 'options', desc: '候选列表，支持字符串或 { value, label, disabled } 对象', type: '(string | AutoCompleteOption)[]', default: '[]' },
    { prop: 'value', desc: '受控输入值', type: 'string', default: '-' },
    { prop: 'defaultValue', desc: '非受控初始输入值', type: 'string', default: '-' },
    { prop: 'filterOption', desc: '过滤规则，false 关闭本地过滤，函数可自定义匹配', type: 'boolean | (input, option) => boolean', default: 'true' },
    { prop: 'notFoundContent', desc: '无匹配项时的提示内容', type: 'ReactNode', default: "'暂无匹配项'" },
    { prop: 'placeholder', desc: '输入框占位文案', type: 'string', default: '-' },
    { prop: 'disabled', desc: '是否禁用', type: 'boolean', default: 'false' },
    { prop: 'size', desc: '尺寸', type: "'small' | 'medium' | 'large'", default: "'medium'" },
    { prop: 'prefix', desc: '输入框前缀', type: 'ReactNode', default: '-' },
    { prop: 'suffix', desc: '输入框后缀', type: 'ReactNode', default: '-' },
    { prop: 'onSearch', desc: '输入变化回调，适合触发异步请求', type: '(value: string) => void', default: '-' },
    { prop: 'onChange', desc: '输入值变化回调，选中候选项时也会触发', type: '(value: string) => void', default: '-' },
    { prop: 'onSelect', desc: '选中候选项回调', type: '(value, option) => void', default: '-' },
    { prop: 'onFocus', desc: '聚焦回调', type: 'function', default: '-' },
    { prop: 'onBlur', desc: '失焦回调', type: 'function', default: '-' }
  ]
};

export default autoCompleteDemo;
