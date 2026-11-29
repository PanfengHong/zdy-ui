/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MButton from '../MButton/MButton';
import MTabs from './MTabs';

const ControlledDemo = () => {
  const [activeKey, setActiveKey] = useState('1');

  return (
    <div className="mdemo-stack">
      <MButton
        type="primary"
        onClick={() => setActiveKey(activeKey === '1' ? '2' : '1')}
      >
        切换受控页
      </MButton>
      <MTabs
        activeKey={activeKey}
        onChange={setActiveKey}
        tabPosition="bottom"
        swipeable={false}
      >
        <MTabs.TabPane tabKey="1" title="首页" icon="🏠">
          <div className="mdemo-stack">
            <div className="mdemo-tip">受控首页内容</div>
          </div>
        </MTabs.TabPane>
        <MTabs.TabPane tabKey="2" title="我的" icon="👤">
          <div className="mdemo-stack">
            <div className="mdemo-tip">受控我的内容</div>
          </div>
        </MTabs.TabPane>
      </MTabs>
      <div className="mdemo-tip">当前页：{activeKey}</div>
    </div>
  );
};

const mTabsDemo: DemoConfig = {
  intro:
    '移动端标签页复用 PC Tabs 的激活项状态逻辑，提供滑动指示条、横向滚动标签栏、左右滑内容切换和底部导航形态，适配小屏触控操作。',
  demos: [
    {
      title: '基础选项卡',
      desc: '默认下划线形态，指示条平滑滑动；点击标签或左右滑动内容区均可切换。',
      code: `<MTabs defaultActiveKey="1">
  <MTabs.TabPane tabKey="1" title="推荐">
    推荐内容
  </MTabs.TabPane>
  <MTabs.TabPane tabKey="2" title="关注">
    关注内容
  </MTabs.TabPane>
  <MTabs.TabPane tabKey="3" title="热榜">
    热榜内容
  </MTabs.TabPane>
</MTabs>`,
      render: (
        <div className="mdemo-stack">
          <MTabs defaultActiveKey="1">
            <MTabs.TabPane tabKey="1" title="推荐">
              <div className="mdemo-tip">为你推荐的最新内容</div>
            </MTabs.TabPane>
            <MTabs.TabPane tabKey="2" title="关注">
              <div className="mdemo-tip">已关注作者的内容</div>
            </MTabs.TabPane>
            <MTabs.TabPane tabKey="3" title="热榜">
              <div className="mdemo-tip">当前热门内容榜单</div>
            </MTabs.TabPane>
          </MTabs>
          <div className="mdemo-tip">点击标签或左右滑动内容区切换</div>
        </div>
      )
    },
    {
      title: '胶囊分段与角标',
      desc: 'type="capsule" 呈现分段控件；支持图标、数字角标、小红点和禁用项。',
      code: `<MTabs type="capsule" defaultActiveKey="2" swipeable={false}>
  <MTabs.TabPane tabKey="1" title="消息" icon="💬" badge={5}>消息内容</MTabs.TabPane>
  <MTabs.TabPane tabKey="2" title="待办" dot>待办内容</MTabs.TabPane>
  <MTabs.TabPane tabKey="3" title="设置" icon="⚙️" disabled>设置内容</MTabs.TabPane>
</MTabs>`,
      render: (
        <div className="mdemo-stack">
          <MTabs type="capsule" defaultActiveKey="2" swipeable={false}>
            <MTabs.TabPane tabKey="1" title="消息" icon="💬" badge={5}>
              <div className="mdemo-tip">5 条未读消息</div>
            </MTabs.TabPane>
            <MTabs.TabPane tabKey="2" title="待办" dot>
              <div className="mdemo-tip">有待处理事项</div>
            </MTabs.TabPane>
            <MTabs.TabPane tabKey="3" title="设置" icon="⚙️" disabled>
              <div className="mdemo-tip">暂不可用</div>
            </MTabs.TabPane>
          </MTabs>
        </div>
      )
    },
    {
      title: '受控底部导航',
      desc: 'tabPosition="bottom" 呈现底部标签栏；activeKey 与 onChange 组合实现受控切换。',
      code: `const [activeKey, setActiveKey] = useState('1');

<MButton type="primary" onClick={() => setActiveKey(activeKey === '1' ? '2' : '1')}>
  切换受控页
</MButton>
<MTabs
  activeKey={activeKey}
  onChange={setActiveKey}
  tabPosition="bottom"
  swipeable={false}
>
  <MTabs.TabPane tabKey="1" title="首页" icon="🏠">首页内容</MTabs.TabPane>
  <MTabs.TabPane tabKey="2" title="我的" icon="👤">我的内容</MTabs.TabPane>
</MTabs>`,
      render: <ControlledDemo />
    }
  ],
  api: [
    { prop: 'type', desc: '标签页形态', type: "'default' | 'capsule' | 'pill'", default: "'default'" },
    { prop: 'tabPosition', desc: '标签栏位置', type: "'top' | 'bottom'", default: "'top'" },
    { prop: 'activeKey', desc: '当前激活项（受控）', type: 'string', default: '-' },
    { prop: 'defaultActiveKey', desc: '默认激活项（非受控）', type: 'string', default: '-' },
    { prop: 'onChange', desc: '激活项变化回调', type: '(key: string) => void', default: '-' },
    { prop: 'swipeable', desc: '是否允许左右滑动内容区切换', type: 'boolean', default: 'true' },
    { prop: 'scrollable', desc: '标签栏是否可横向滚动并自动居中', type: 'boolean', default: 'true' },
    { prop: 'animated', desc: '内容区是否启用位移动效', type: 'boolean', default: 'true' },
    { prop: 'tabKey', desc: '标签唯一标识', type: 'string', default: '-' },
    { prop: 'title', desc: '标签标题', type: 'ReactNode', default: '-' },
    { prop: 'icon', desc: '标题前的图标', type: 'ReactNode', default: '-' },
    { prop: 'badge', desc: '数字角标', type: 'string | number', default: '-' },
    { prop: 'dot', desc: '是否显示小红点', type: 'boolean', default: 'false' },
    { prop: 'disabled', desc: '是否禁用该标签页', type: 'boolean', default: 'false' },
    { prop: 'className', desc: '自定义类名', type: 'string', default: '-' },
    { prop: 'style', desc: '自定义样式', type: 'CSSProperties', default: '-' }
  ]
};

export default mTabsDemo;
