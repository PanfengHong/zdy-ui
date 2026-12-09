import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Icon from '../../shared/Icon/Icon';
import MTimeline from './MTimeline';
import type { MTimelineItem } from './types';

const baseItems: MTimelineItem[] = [
  { key: '1', color: 'green', label: '10:24', children: '订单已提交，等待商家确认。' },
  { key: '2', color: 'blue', label: '11:02', children: '商家已接单，正在打包商品。' },
  { key: '3', color: 'gray', label: '预计 14:00', children: '骑手取货后开始配送。' },
];

const customItems: MTimelineItem[] = [
  {
    key: 'c1',
    color: 'green',
    dot: <Icon type="check" size="sm" />,
    label: '已完成',
    children: '实名认证已通过。',
  },
  {
    key: 'c2',
    color: 'blue',
    dot: <Icon type="clock" size="sm" />,
    label: '进行中',
    children: '正在审核收货地址。',
  },
  {
    key: 'c3',
    color: 'gray',
    dot: <Icon type="more" size="sm" />,
    label: '待开始',
    children: '审核通过后即可下单。',
  },
];

const mTimelineDemo: DemoConfig = {
  intro:
    '移动端时间轴用于展示订单、物流、审批等流程节点，支持节点颜色、自定义图标、倒序与待办节点。',
  demos: [
    {
      title: '基础时间轴',
      desc: '通过 items 传入节点数据，label 展示时间，children 展示节点描述。',
      code: `const items = [
  { color: 'green', label: '10:24', children: '订单已提交。' },
  { color: 'blue', label: '11:02', children: '商家已接单。' },
  { color: 'gray', label: '预计 14:00', children: '骑手开始配送。' },
];

<MTimeline items={items} />`,
      render: <MTimeline items={baseItems} />,
    },
    {
      title: '自定义节点',
      desc: '通过 dot 替换默认圆点，配合 color 控制图标颜色。',
      code: `<MTimeline
  items={[
    { color: 'green', dot: <Icon type="check" />, label: '已完成', children: '实名认证已通过。' },
    { color: 'blue', dot: <Icon type="clock" />, label: '进行中', children: '正在审核收货地址。' },
  ]}
/>`,
      render: <MTimeline items={customItems} />,
    },
    {
      title: '待办节点',
      desc: 'pending 展示在末尾，以虚线节点表示尚未完成的流程。',
      code: `<MTimeline items={items} pending="等待骑手取货" />`,
      render: <MTimeline items={baseItems.slice(0, 2)} pending="等待骑手取货" />,
    },
  ],
  api: [
    { prop: 'items', desc: '时间轴节点数据', type: 'MTimelineItem[]', default: '[]' },
    { prop: 'reverse', desc: '是否倒序展示节点', type: 'boolean', default: 'false' },
    { prop: 'pending', desc: '末尾待办节点内容', type: 'ReactNode', default: '-' },
    { prop: 'items[].color', desc: '节点颜色，支持预设色或自定义色值', type: "'blue' | 'green' | 'red' | 'gray' | string", default: "'blue'" },
    { prop: 'items[].dot', desc: '自定义节点，替换默认圆点', type: 'ReactNode', default: '-' },
    { prop: 'items[].label', desc: '节点上方的时间或标题', type: 'ReactNode', default: '-' },
    { prop: 'items[].children', desc: '节点内容', type: 'ReactNode', default: '-' },
  ],
};

export default mTimelineDemo;
