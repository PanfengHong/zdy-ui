import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Icon from '../../shared/Icon/Icon';
import Timeline from './Timeline';
import type { TimelineItem } from './types';

const baseItems: TimelineItem[] = [
  {
    key: '1',
    color: 'green',
    label: '2026-12-09 10:24',
    children: '创建项目并完成初始化配置。',
  },
  {
    key: '2',
    color: 'blue',
    label: '2026-12-09 11:02',
    children: '提交第一版设计稿，等待团队评审。',
  },
  {
    key: '3',
    color: 'red',
    label: '2026-12-09 14:35',
    children: '修复登录流程中的异常提示问题。',
  },
  {
    key: '4',
    color: 'gray',
    label: '2026-12-10 09:00',
    children: '进入测试阶段，等待验收。',
  },
];

const alternateItems: TimelineItem[] = [
  { key: 'a', color: 'green', label: '09:00', children: '需求评审通过' },
  { key: 'b', color: 'blue', label: '11:30', children: '完成交互设计' },
  { key: 'c', color: 'blue', label: '14:00', children: '开发联调完成' },
  { key: 'd', color: 'gray', label: '18:00', children: '等待发布' },
];

const customItems: TimelineItem[] = [
  {
    key: 'c1',
    color: 'green',
    dot: <Icon type="check" size="sm" />,
    label: '已完成',
    children: '构建产物已生成并上传。',
  },
  {
    key: 'c2',
    color: 'blue',
    dot: <Icon type="clock" size="sm" />,
    label: '进行中',
    children: '正在执行自动化测试。',
  },
  {
    key: 'c3',
    color: 'gray',
    dot: <Icon type="more" size="sm" />,
    label: '待开始',
    children: '等待测试环境释放。',
  },
];

const timelineDemo: DemoConfig = {
  intro:
    '时间轴用于按时间顺序展示事件流，支持左右位置、颜色、自定义节点、倒序与待办节点。',
  demos: [
    {
      title: '基础时间轴',
      desc: '通过 items 传入节点数据，使用 color 区分节点状态。',
      code: `const items = [
  { color: 'green', label: '2026-12-09 10:24', children: '创建项目并完成初始化配置。' },
  { color: 'blue', label: '2026-12-09 11:02', children: '提交第一版设计稿。' },
  { color: 'red', label: '2026-12-09 14:35', children: '修复登录流程中的异常提示问题。' },
];

<Timeline items={items} />`,
      render: <Timeline items={baseItems} />,
    },
    {
      title: '左右交替',
      desc: 'mode="alternate" 时节点左右交替分布，也可通过 item.position 单独指定。',
      code: `<Timeline mode="alternate" items={items} />`,
      render: <Timeline mode="alternate" items={alternateItems} />,
    },
    {
      title: '自定义节点',
      desc: '通过 dot 替换默认圆点，配合 color 控制图标颜色。',
      code: `<Timeline
  items={[
    { color: 'green', dot: <Icon type="check" />, label: '已完成', children: '构建产物已生成。' },
    { color: 'blue', dot: <Icon type="clock" />, label: '进行中', children: '正在执行自动化测试。' },
  ]}
/>`,
      render: <Timeline items={customItems} />,
    },
    {
      title: '待办节点',
      desc: 'pending 展示在末尾，以虚线节点表示尚未完成的事项。',
      code: `<Timeline
  items={items}
  pending="等待验收"
/>`,
      render: <Timeline items={baseItems.slice(0, 3)} pending="等待验收" />,
    },
  ],
  api: [
    { prop: 'items', desc: '时间轴节点数据', type: 'TimelineItem[]', default: '[]' },
    { prop: 'mode', desc: '展示模式，左右交替时可通过 position 单独指定', type: "'left' | 'right' | 'alternate'", default: "'left'" },
    { prop: 'reverse', desc: '是否倒序展示节点', type: 'boolean', default: 'false' },
    { prop: 'pending', desc: '末尾待办节点内容', type: 'ReactNode', default: '-' },
    { prop: 'items[].color', desc: '节点颜色，支持预设色或自定义色值', type: "'blue' | 'green' | 'red' | 'gray' | string", default: "'blue'" },
    { prop: 'items[].dot', desc: '自定义节点，替换默认圆点', type: 'ReactNode', default: '-' },
    { prop: 'items[].label', desc: '节点上方的时间或标题', type: 'ReactNode', default: '-' },
    { prop: 'items[].children', desc: '节点内容', type: 'ReactNode', default: '-' },
  ],
};

export default timelineDemo;
