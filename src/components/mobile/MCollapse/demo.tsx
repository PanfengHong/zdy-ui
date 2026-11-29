/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MButton from '../MButton/MButton';
import MCollapse from './MCollapse';

const AccordionDemo = () => {
  const [activeKey, setActiveKey] = useState<string[]>(['address']);

  return (
    <div className="mdemo-stack">
      <MCollapse accordion activeKey={activeKey} onChange={setActiveKey}>
        <MCollapse.Panel panelKey="address" header="收货地址">
          <div>浙江省杭州市西湖区文三路 100 号</div>
        </MCollapse.Panel>
        <MCollapse.Panel panelKey="invoice" header="发票信息">
          <div>电子普通发票 · 个人抬头</div>
        </MCollapse.Panel>
        <MCollapse.Panel panelKey="delivery" header="配送方式">
          <div>顺丰速运 · 预计 2 天送达</div>
        </MCollapse.Panel>
      </MCollapse>
      <div className="mdemo-tip">当前展开：{activeKey.join('、') || '无'}</div>
    </div>
  );
};

const MultipleDemo = () => (
  <div className="mdemo-stack">
    <MCollapse defaultActiveKey={['base', 'promotion']} destroyInactivePanel>
      <MCollapse.Panel panelKey="base" header="商品信息" extra={<span>3 项</span>}>
        <div>手机壳 × 1、钢化膜 × 2、数据线 × 1</div>
      </MCollapse.Panel>
      <MCollapse.Panel panelKey="promotion" header="优惠明细">
        <div>满减优惠 -20 元，会员折扣 -8 元</div>
      </MCollapse.Panel>
      <MCollapse.Panel panelKey="logistics" header="物流进度" showArrow={false}>
        <div>已出库，等待快递员揽收</div>
      </MCollapse.Panel>
      <MCollapse.Panel panelKey="disabled" header="已下架商品" disabled>
        <div>该内容不可展开</div>
      </MCollapse.Panel>
    </MCollapse>
    <div className="mdemo-tip">可同时展开多项；收起时会销毁未激活面板内容。</div>
  </div>
);

const ControlledDemo = () => {
  const [activeKey, setActiveKey] = useState('detail');

  return (
    <div className="mdemo-stack">
      <MButton onClick={() => setActiveKey('detail')}>展开详情</MButton>
      <MButton onClick={() => setActiveKey('')}>全部收起</MButton>
      <MCollapse
        ghost
        accordion
        activeKey={activeKey}
        expandIcon={<span>›</span>}
        expandIconPosition="start"
        onChange={keys => setActiveKey(keys[0] ?? '')}
      >
        <MCollapse.Panel panelKey="detail" header="商品详情">
          <div>材质：铝合金；颜色：深空灰；质保：12 个月</div>
        </MCollapse.Panel>
        <MCollapse.Panel panelKey="service" header="售后服务">
          <div>7 天无理由退货，15 天换货</div>
        </MCollapse.Panel>
      </MCollapse>
      <div className="mdemo-tip">当前激活项：{activeKey || '无'}</div>
    </div>
  );
};

const mCollapseDemo: DemoConfig = {
  intro:
    '移动端折叠面板，复用 PC Collapse 的受控、手风琴与高度动画规则，并提供 44px 触控头部与移动端卡片样式。',
  demos: [
    {
      title: '基础手风琴',
      desc: 'accordion 一次只展开一个面板；点击标题切换，当前展开项由外部状态受控。',
      code: `const [activeKey, setActiveKey] = useState(['address']);

<MCollapse accordion activeKey={activeKey} onChange={setActiveKey}>
  <MCollapse.Panel panelKey="address" header="收货地址">
    浙江省杭州市西湖区文三路 100 号
  </MCollapse.Panel>
  <MCollapse.Panel panelKey="invoice" header="发票信息">
    电子普通发票 · 个人抬头
  </MCollapse.Panel>
</MCollapse>`,
      render: <AccordionDemo />
    },
    {
      title: '多项展开与禁用',
      desc: '默认可同时展开多项；extra 添加额外内容，disabled 禁止展开，showArrow=false 隐藏箭头，destroyInactivePanel 收起后销毁内容。',
      code: `<MCollapse defaultActiveKey={['base', 'promotion']} destroyInactivePanel>
  <MCollapse.Panel panelKey="base" header="商品信息" extra={<span>3 项</span>}>
    手机壳 × 1、钢化膜 × 2
  </MCollapse.Panel>
  <MCollapse.Panel panelKey="promotion" header="优惠明细">
    满减优惠 -20 元
  </MCollapse.Panel>
  <MCollapse.Panel panelKey="logistics" header="物流进度" showArrow={false}>
    已出库
  </MCollapse.Panel>
  <MCollapse.Panel panelKey="disabled" header="已下架商品" disabled>
    该内容不可展开
  </MCollapse.Panel>
</MCollapse>`,
      render: <MultipleDemo />
    },
    {
      title: '受控与自定义图标',
      desc: '通过 activeKey 与 onChange 完全受控；ghost 去掉卡片边框，expandIconPosition="start" 将图标置于标题左侧，箭头收起朝右、展开朝下。',
      code: `const [activeKey, setActiveKey] = useState('detail');

<MButton onClick={() => setActiveKey('detail')}>展开详情</MButton>
<MButton onClick={() => setActiveKey('')}>全部收起</MButton>
<MCollapse
  ghost
  accordion
  activeKey={activeKey}
  expandIcon={<span>›</span>}
  expandIconPosition="start"
  onChange={keys => setActiveKey(keys[0] ?? '')}
>
  <MCollapse.Panel panelKey="detail" header="商品详情">
    材质：铝合金；质保：12 个月
  </MCollapse.Panel>
  <MCollapse.Panel panelKey="service" header="售后服务">
    7 天无理由退货
  </MCollapse.Panel>
</MCollapse>`,
      render: <ControlledDemo />
    }
  ],
  api: [
    { prop: 'activeKey', desc: '当前激活项（受控）', type: 'string[] | string', default: '-' },
    { prop: 'defaultActiveKey', desc: '默认激活项（非受控）', type: 'string[] | string', default: '-' },
    { prop: 'accordion', desc: '手风琴模式，一次只展开一个', type: 'boolean', default: 'false' },
    { prop: 'bordered', desc: '是否显示卡片边框与分隔线', type: 'boolean', default: 'true' },
    { prop: 'ghost', desc: '是否为无边框幽灵模式', type: 'boolean', default: 'false' },
    { prop: 'expandIcon', desc: '自定义展开图标', type: 'ReactNode', default: '-' },
    { prop: 'expandIconPosition', desc: '展开图标位置', type: "'start' | 'end'", default: "'end'" },
    { prop: 'destroyInactivePanel', desc: '收起时是否销毁内容', type: 'boolean', default: 'false' },
    { prop: 'onChange', desc: '激活项变化回调', type: '(keys: string[]) => void', default: '-' },
    { prop: 'className', desc: '自定义类名', type: 'string', default: '-' },
    { prop: 'style', desc: '自定义样式', type: 'CSSProperties', default: '-' },
    { prop: 'panelKey', desc: 'MCollapse.Panel 唯一 key', type: 'string', default: '-' },
    { prop: 'header', desc: '面板标题', type: 'ReactNode', default: '-' },
    { prop: 'disabled', desc: '面板是否禁用', type: 'boolean', default: 'false' },
    { prop: 'extra', desc: '标题右侧额外内容', type: 'ReactNode', default: '-' },
    { prop: 'forceRender', desc: '未激活时也渲染内容', type: 'boolean', default: 'false' },
    { prop: 'showArrow', desc: '是否显示展开图标', type: 'boolean', default: 'true' },
    { prop: 'collapsible', desc: '折叠触发方式', type: "'header' | 'disabled' | false", default: "'header'" },
    { prop: 'children', desc: '面板内容', type: 'ReactNode', default: '-' }
  ]
};

export default mCollapseDemo;
