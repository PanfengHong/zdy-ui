import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Button from '../Button/Button';
import Descriptions from './Descriptions';
import type { DescriptionsItem } from './types';

const baseItems: DescriptionsItem[] = [
  { key: 'name', label: '姓名', children: '张小明' },
  { key: 'no', label: '工号', children: 'ZD-2048' },
  { key: 'dept', label: '部门', children: '产品设计中心' },
  { key: 'role', label: '职位', children: '高级交互设计师' },
  { key: 'email', label: '邮箱', children: 'zhangxiaoming@example.com' },
  { key: 'phone', label: '手机号', children: '138 0000 1234' }
];

const descriptionsDemo: DemoConfig = {
  intro:
    '描述列表用于成组展示多个只读字段，常用于详情页、配置信息等场景；支持自定义列数、跨列、横向/纵向布局、带边框与小尺寸。',
  demos: [
    {
      title: '基础用法',
      desc: '通过 items 传入描述项，默认每行 3 列；label 为字段名，children 为字段值。',
      code: `const items = [
  { label: '姓名', children: '张小明' },
  { label: '工号', children: 'ZD-2048' },
  { label: '部门', children: '产品设计中心' },
  { label: '职位', children: '高级交互设计师' },
  { label: '邮箱', children: 'zhangxiaoming@example.com' },
  { label: '手机号', children: '138 0000 1234' },
];

<Descriptions items={items} />`,
      render: <Descriptions items={baseItems} />
    },
    {
      title: '带边框',
      desc: '设置 bordered 后以表格样式展示，字段名与字段值通过边框区分。',
      code: `<Descriptions bordered items={items} />`,
      render: <Descriptions bordered items={baseItems} />
    },
    {
      title: '竖向布局',
      desc: 'layout="vertical" 时字段名显示在字段值上方，可配合 bordered 使用。',
      code: `<Descriptions layout="vertical" items={items} />
<Descriptions layout="vertical" bordered items={items} />`,
      render: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Descriptions layout="vertical" items={baseItems} />
          <Descriptions layout="vertical" bordered items={baseItems} />
        </div>
      )
    },
    {
      title: '自定义列数与跨列',
      desc: '通过 column 设置每行列数，items[].span 控制单项占用列数，适合备注、地址等长内容。',
      code: `const items = [
  { label: '订单号', children: 'NO.20261209001' },
  { label: '下单时间', children: '2026-12-09 10:24:36' },
  { label: '收货地址', span: 2, children: '浙江省杭州市西湖区文三路 100 号 8 幢 1201 室' },
];

<Descriptions column={2} bordered items={items} />`,
      render: (
        <Descriptions
          column={2}
          bordered
          items={[
            { label: '订单号', children: 'NO.20261209001' },
            { label: '下单时间', children: '2026-12-09 10:24:36' },
            { label: '收货地址', span: 2, children: '浙江省杭州市西湖区文三路 100 号 8 幢 1201 室' }
          ]}
        />
      )
    },
    {
      title: '标题与操作区',
      desc: 'title 展示标题，extra 展示右侧操作区，常用于详情页右上角的编辑入口。',
      code: `<Descriptions
  title="用户信息"
  extra={<Button size="small">编辑</Button>}
  bordered
  items={items}
/>`,
      render: (
        <Descriptions
          title="用户信息"
          extra={<Button size="small">编辑</Button>}
          bordered
          items={baseItems}
        />
      )
    },
    {
      title: '小尺寸',
      desc: 'size="small" 缩小字号与内边距，适合信息密度较高的页面。',
      code: `<Descriptions size="small" bordered items={items} />`,
      render: <Descriptions size="small" bordered items={baseItems} />
    }
  ],
  api: [
    { prop: 'items', desc: '描述项数据', type: 'DescriptionsItem[]', default: '[]' },
    { prop: 'column', desc: '每行展示的列数', type: 'number', default: '3' },
    { prop: 'layout', desc: '标签与内容的排列方向', type: "'horizontal' | 'vertical'", default: "'horizontal'" },
    { prop: 'bordered', desc: '是否展示边框', type: 'boolean', default: 'false' },
    { prop: 'size', desc: '尺寸，small 会缩小字号与内边距', type: "'default' | 'small'", default: "'default'" },
    { prop: 'colon', desc: '横向无边框布局下标签后是否展示冒号', type: 'boolean', default: 'true' },
    { prop: 'title', desc: '标题', type: 'ReactNode', default: '-' },
    { prop: 'extra', desc: '标题右侧操作区', type: 'ReactNode', default: '-' },
    { prop: 'labelStyle', desc: '标签自定义样式', type: 'CSSProperties', default: '-' },
    { prop: 'contentStyle', desc: '内容自定义样式', type: 'CSSProperties', default: '-' },
    { prop: 'items[].label', desc: '字段名', type: 'ReactNode', default: '-' },
    { prop: 'items[].children', desc: '字段值', type: 'ReactNode', default: '-' },
    { prop: 'items[].span', desc: '占用列数，超出 column 时按 column 处理', type: 'number', default: '1' }
  ]
};

export default descriptionsDemo;
