/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';

import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MSearchBar from './MSearchBar';

const BasicDemo = () => {
  const [value, setValue] = useState('');
  const [searched, setSearched] = useState('未搜索');

  return (
    <div className="mdemo-stack">
      <MSearchBar
        value={value}
        placeholder="搜索商品、店铺"
        onChange={setValue}
        onSearch={setSearched}
      />
      <div className="mdemo-tip">当前输入：{value || '-'}；最近搜索：{searched}</div>
    </div>
  );
};

const CancelDemo = () => {
  const [value, setValue] = useState('');
  const [status, setStatus] = useState('未操作');

  return (
    <div className="mdemo-stack">
      <MSearchBar
        value={value}
        placeholder="输入关键词"
        showCancel
        onChange={setValue}
        onSearch={next => setStatus(`搜索：${next}`)}
        onCancel={() => {
          setValue('');
          setStatus('已取消');
        }}
      />
      <div className="mdemo-tip">当前状态：{status}</div>
    </div>
  );
};

const DisabledDemo = () => (
  <div className="mdemo-stack">
    <MSearchBar shape="default" disabled placeholder="搜索暂不可用" />
    <div className="mdemo-tip">禁用状态下不响应输入、清除与搜索</div>
  </div>
);

const mSearchBarDemo: DemoConfig = {
  intro:
    'MSearchBar 是移动端顶部搜索框，支持受控与非受控输入、清除、取消、搜索提交和吸顶展示，适合列表页、商品页与内容检索场景。',
  demos: [
    {
      title: '基础用法',
      desc: '通过 value 与 onChange 控制输入，回车触发 onSearch；输入内容后显示清除按钮。',
      code: `<MSearchBar
  value={value}
  placeholder="搜索商品、店铺"
  onChange={setValue}
  onSearch={next => setSearched(next)}
/>`,
      render: <BasicDemo />,
    },
    {
      title: '取消按钮',
      desc: 'showCancel 显示右侧取消按钮，cancelText 可自定义文案；onCancel 由业务侧决定如何退出搜索。',
      code: `<MSearchBar
  value={value}
  placeholder="输入关键词"
  showCancel
  cancelText="取消"
  onChange={setValue}
  onCancel={() => setValue('')}
/>`,
      render: <CancelDemo />,
    },
    {
      title: '禁用与方形',
      desc: 'shape="default" 切换为方形搜索框；disabled 禁用输入、清除与搜索提交。',
      code: `<MSearchBar shape="default" disabled placeholder="搜索暂不可用" />`,
      render: <DisabledDemo />,
    },
  ],
  api: [
    { prop: 'value', desc: '输入值（受控）', type: 'string', default: '-' },
    { prop: 'defaultValue', desc: '初始输入值（非受控）', type: 'string', default: "''" },
    { prop: 'placeholder', desc: '占位文案', type: 'string', default: '-' },
    { prop: 'shape', desc: '搜索框形状', type: "'default' | 'round'", default: "'round'" },
    { prop: 'disabled', desc: '是否禁用', type: 'boolean', default: 'false' },
    { prop: 'clearable', desc: '是否显示清除按钮', type: 'boolean', default: 'true' },
    { prop: 'showCancel', desc: '是否显示取消按钮', type: 'boolean', default: 'false' },
    { prop: 'cancelText', desc: '取消按钮文案', type: 'ReactNode', default: "'取消'" },
    { prop: 'sticky', desc: '是否吸顶', type: 'boolean', default: 'false' },
    { prop: 'leftIcon', desc: '左侧图标', type: 'ReactNode', default: '搜索图标' },
    { prop: 'onChange', desc: '输入变化回调', type: '(value: string) => void', default: '-' },
    { prop: 'onSearch', desc: '提交搜索回调', type: '(value: string) => void', default: '-' },
    { prop: 'onClear', desc: '清除回调', type: '() => void', default: '-' },
    { prop: 'onCancel', desc: '取消回调', type: '() => void', default: '-' },
    { prop: 'onFocus', desc: '获取焦点回调', type: '(event) => void', default: '-' },
    { prop: 'onBlur', desc: '失去焦点回调', type: '(event) => void', default: '-' },
    { prop: 'className', desc: '自定义类名', type: 'string', default: '-' },
    { prop: 'style', desc: '自定义样式', type: 'CSSProperties', default: '-' },
  ],
};

export default mSearchBarDemo;
