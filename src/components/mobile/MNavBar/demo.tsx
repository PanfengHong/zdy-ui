/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Icon from '../../shared/Icon/Icon';
import MButton from '../MButton/MButton';
import MNavBar from './MNavBar';
import type { MNavBarItem } from './types';

const bottomItems: MNavBarItem[] = [
  { key: 'home', label: '首页', icon: <Icon type="home" size={22} /> },
  { key: 'message', label: '消息', icon: <Icon type="message" size={22} />, badge: 5 },
  { key: 'todo', label: '待办', icon: <Icon type="check" size={22} />, dot: true },
  { key: 'mine', label: '我的', icon: <Icon type="user" size={22} /> },
];

const ControlledDemo = () => {
  const [value, setValue] = useState('home');

  return (
    <div className="mdemo-stack">
      <MNavBar placement="bottom" value={value} onChange={setValue} items={bottomItems} />
      <MButton
        type="primary"
        onClick={() => setValue(value === 'home' ? 'mine' : 'home')}
      >
        切换选中项
      </MButton>
      <div className="mdemo-tip">当前选中：{value}</div>
    </div>
  );
};

const mNavBarDemo: DemoConfig = {
  intro:
    'MNavBar 是移动端纯导航栏组件：顶部形态提供标题与左右插槽，底部形态提供图标、文案、角标和红点导航项，支持受控与非受控选中。',
  demos: [
    {
      title: '顶部标题栏',
      desc: 'placement="top" 展示标题栏；left / right 用于放置返回、操作等入口，触控区域不小于 44px。',
      code: `<MNavBar
  placement="top"
  title="订单详情"
  left={<MButton type="text" size="small">返回</MButton>}
  right={<span>客服</span>}
/>`,
      render: (
        <div className="mdemo-stack">
          <MNavBar
            placement="top"
            title="订单详情"
            left={<MButton type="text" size="small">返回</MButton>}
            right={<span>客服</span>}
          />
          <div className="mdemo-tip">顶部导航栏支持标题与两侧操作插槽</div>
        </div>
      ),
    },
    {
      title: '底部图标导航',
      desc: '默认 placement="bottom"，通过 items 配置图标、文案、数字角标、红点与禁用项；默认选中第一个可用项。',
      code: `<MNavBar
  items={[
    { key: 'home', label: '首页', icon: <Icon type="home" size={22} /> },
    { key: 'message', label: '消息', icon: <Icon type="message" size={22} />, badge: 5 },
    { key: 'todo', label: '待办', icon: <Icon type="check" size={22} />, dot: true },
    { key: 'mine', label: '我的', icon: <Icon type="user" size={22} /> }
  ]}
/>`,
      render: (
        <div className="mdemo-stack">
          <MNavBar items={bottomItems} defaultValue="home" />
          <div className="mdemo-tip">点击导航项切换选中态</div>
        </div>
      ),
    },
    {
      title: '受控切换',
      desc: 'value 与 onChange 组合使用可完全控制选中项，适合配合页面路由或状态管理。',
      code: `const [value, setValue] = useState('home');

<MNavBar
  placement="bottom"
  value={value}
  onChange={setValue}
  items={[
    { key: 'home', label: '首页', icon: <Icon type="home" size={22} /> },
    { key: 'message', label: '消息', icon: <Icon type="message" size={22} />, badge: 5 },
    { key: 'todo', label: '待办', icon: <Icon type="check" size={22} />, dot: true },
    { key: 'mine', label: '我的', icon: <Icon type="user" size={22} /> }
  ]}
/>`,
      render: <ControlledDemo />,
    },
  ],
  api: [
    { prop: 'placement', desc: '导航栏位置', type: "'top' | 'bottom'", default: "'bottom'" },
    { prop: 'items', desc: '导航项配置', type: 'MNavBarItem[]', default: '[]' },
    { prop: 'value', desc: '当前选中项（受控）', type: 'string', default: '-' },
    { prop: 'defaultValue', desc: '默认选中项（非受控）', type: 'string', default: '第一个可用项' },
    { prop: 'onChange', desc: '选中项变化回调', type: '(key: string) => void', default: '-' },
    { prop: 'title', desc: '顶部导航栏标题', type: 'ReactNode', default: '-' },
    { prop: 'left', desc: '顶部导航栏左侧插槽', type: 'ReactNode', default: '-' },
    { prop: 'right', desc: '顶部导航栏右侧插槽', type: 'ReactNode', default: '-' },
    { prop: 'fixed', desc: '是否固定在视口顶部或底部', type: 'boolean', default: 'false' },
    { prop: 'safeArea', desc: '底部导航栏是否适配安全区', type: 'boolean', default: 'false' },
    { prop: 'key', desc: '导航项唯一标识', type: 'string', default: '-' },
    { prop: 'label', desc: '导航项文案', type: 'ReactNode', default: '-' },
    { prop: 'icon', desc: '导航项图标', type: 'ReactNode', default: '-' },
    { prop: 'badge', desc: '导航项数字角标', type: 'string | number', default: '-' },
    { prop: 'dot', desc: '导航项是否显示小红点', type: 'boolean', default: 'false' },
    { prop: 'disabled', desc: '导航项是否禁用', type: 'boolean', default: 'false' },
  ],
};

export default mNavBarDemo;
