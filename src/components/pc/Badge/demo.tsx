import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Avatar from '../Avatar/Avatar';
import Badge from './Badge';

const badges = [
  { status: 'success' as const, text: '成功' },
  { status: 'processing' as const, text: '进行中' },
  { status: 'error' as const, text: '错误' },
  { status: 'warning' as const, text: '警告' },
  { status: 'default' as const, text: '默认' }
];

const badgeDemo: DemoConfig = {
  intro:
    '徽标用于展示消息数量、状态提示等，可包裹头像、图标等任意内容，也可独立展示数字、小红点或状态点。',
  demos: [
    {
      title: '基础用法',
      desc: '通过 children 包裹需要展示徽标的内容，count 为展示数字，默认定位在右上角。',
      code: `<Badge count={5}>
  <Avatar shape="square" size={40} text="Z" style={{ marginRight: 0 }} />
</Badge>
<Badge count={0} showZero>
  <Avatar shape="square" size={40} text="Z" style={{ marginRight: 0 }} />
</Badge>`,
      render: (
        <div style={{ display: 'flex', gap: 32 }}>
          <Badge count={5}>
            <Avatar shape="square" size={40} text="Z" style={{ marginRight: 0 }} />
          </Badge>
          <Badge count={0} showZero>
            <Avatar shape="square" size={40} text="Z" style={{ marginRight: 0 }} />
          </Badge>
        </div>
      )
    },
    {
      title: '封顶数字',
      desc: '超过 overflowCount 时显示为 ${overflowCount}+；count 为 0 时默认隐藏，可通过 showZero 展示。',
      code: `<Badge count={100} overflowCount={99}>
  <Avatar shape="square" size={40} text="Z" style={{ marginRight: 0 }} />
</Badge>
<Badge count={1000} overflowCount={999}>
  <Avatar shape="square" size={40} text="Z" style={{ marginRight: 0 }} />
</Badge>
<Badge count={0} showZero>
  <Avatar shape="square" size={40} text="Z" style={{ marginRight: 0 }} />
</Badge>`,
      render: (
        <div style={{ display: 'flex', gap: 32 }}>
          <Badge count={100} overflowCount={99}>
            <Avatar shape="square" size={40} text="Z" style={{ marginRight: 0 }} />
          </Badge>
          <Badge count={1000} overflowCount={999}>
            <Avatar shape="square" size={40} text="Z" style={{ marginRight: 0 }} />
          </Badge>
          <Badge count={0} showZero>
            <Avatar shape="square" size={40} text="Z" style={{ marginRight: 0 }} />
          </Badge>
        </div>
      )
    },
    {
      title: '小红点',
      desc: '设置 dot 后仅展示小红点，适合只需提醒存在新内容的场景。',
      code: `<Badge dot>
  <Avatar shape="square" size={40} text="Z" style={{ marginRight: 0 }} />
</Badge>`,
      render: (
        <Badge dot>
          <Avatar shape="square" size={40} text="Z" style={{ marginRight: 0 }} />
        </Badge>
      )
    },
    {
      title: '独立展示',
      desc: '不传 children 时徽标独立展示，可作为数量或状态标记使用。',
      code: `<Badge count={25} />
<Badge count={100} overflowCount={99} />
<Badge dot />
<Badge count={0} showZero />`,
      render: (
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Badge count={25} />
          <Badge count={100} overflowCount={99} />
          <Badge dot />
          <Badge count={0} showZero />
        </div>
      )
    },
    {
      title: '状态点',
      desc: '通过 status 展示独立状态点，text 为状态文案，适合列表、详情页中的状态标识。',
      code: `<Badge status="success" text="成功" />
<Badge status="processing" text="进行中" />
<Badge status="error" text="错误" />
<Badge status="warning" text="警告" />
<Badge status="default" text="默认" />`,
      render: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {badges.map(item => (
            <Badge key={item.status} status={item.status} text={item.text} />
          ))}
        </div>
      )
    },
    {
      title: '自定义颜色与偏移',
      desc: 'color 自定义徽标底色，offset 以 [水平, 垂直] 调整徽标相对右上角的偏移。',
      code: `<Badge count={9} color="#52c41a">
  <Avatar shape="square" size={40} text="Z" style={{ marginRight: 0 }} />
</Badge>
<Badge count={9} offset={[8, 4]}>
  <Avatar shape="square" size={40} text="Z" style={{ marginRight: 0 }} />
</Badge>`,
      render: (
        <div style={{ display: 'flex', gap: 48 }}>
          <Badge count={9} color="#52c41a">
            <Avatar shape="square" size={40} text="Z" style={{ marginRight: 0 }} />
          </Badge>
          <Badge count={9} offset={[8, 4]}>
            <Avatar shape="square" size={40} text="Z" style={{ marginRight: 0 }} />
          </Badge>
        </div>
      )
    },
    {
      title: '尺寸',
      desc: 'size="small" 使用更小的数字徽标与圆点，适合紧凑布局。',
      code: `<Badge size="small" count={5}>
  <Avatar shape="square" size={32} text="Z" style={{ marginRight: 0 }} />
</Badge>
<Badge size="small" dot>
  <Avatar shape="square" size={32} text="Z" style={{ marginRight: 0 }} />
</Badge>`,
      render: (
        <div style={{ display: 'flex', gap: 32 }}>
          <Badge size="small" count={5}>
            <Avatar shape="square" size={32} text="Z" style={{ marginRight: 0 }} />
          </Badge>
          <Badge size="small" dot>
            <Avatar shape="square" size={32} text="Z" style={{ marginRight: 0 }} />
          </Badge>
        </div>
      )
    }
  ],
  api: [
    { prop: 'count', desc: '展示的数字，0 默认隐藏', type: 'number', default: '-' },
    { prop: 'overflowCount', desc: '封顶数字，超出时显示为 ${overflowCount}+', type: 'number', default: '99' },
    { prop: 'dot', desc: '是否仅展示小红点', type: 'boolean', default: 'false' },
    { prop: 'showZero', desc: 'count 为 0 时是否展示', type: 'boolean', default: 'false' },
    { prop: 'status', desc: '独立状态点类型', type: "'success' | 'processing' | 'error' | 'warning' | 'default'", default: '-' },
    { prop: 'text', desc: '状态点后的文本', type: 'ReactNode', default: '-' },
    { prop: 'color', desc: '自定义徽标颜色', type: 'string', default: '-' },
    { prop: 'offset', desc: '徽标位置偏移 [水平, 垂直]，单位 px', type: '[number, number]', default: '-' },
    { prop: 'size', desc: '尺寸', type: "'default' | 'small'", default: "'default'" },
    { prop: 'children', desc: '包裹内容，不传时徽标独立展示', type: 'ReactNode', default: '-' }
  ]
};

export default badgeDemo;
