import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Icon from '../../shared/Icon/Icon';
import MBadge from './MBadge';

const iconBox = (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 44,
      height: 44,
      borderRadius: 12,
      background: '#eef2f7',
      color: '#595959'
    }}
  >
    <Icon type="bell" size={22} />
  </div>
);

const badges = [
  { status: 'success' as const, text: '成功' },
  { status: 'processing' as const, text: '进行中' },
  { status: 'error' as const, text: '错误' },
  { status: 'warning' as const, text: '警告' },
  { status: 'default' as const, text: '默认' }
];

const mBadgeDemo: DemoConfig = {
  intro:
    '移动端徽标与 PC 端共用同一套渲染逻辑，仅按移动端令牌调整尺寸；可展示数字、小红点或独立状态点，用于消息提醒与状态标识。',
  demos: [
    {
      title: '基础用法',
      desc: '通过 children 包裹需要展示徽标的内容，count 为展示数字；count 为 0 时默认隐藏。',
      code: `<MBadge count={5}>{icon}</MBadge>
<MBadge count={0}>{icon}</MBadge>`,
      render: (
        <div style={{ display: 'flex', gap: 32 }}>
          <MBadge count={5}>{iconBox}</MBadge>
          <MBadge count={0}>{iconBox}</MBadge>
        </div>
      )
    },
    {
      title: '封顶数字',
      desc: '超过 overflowCount 时显示为 ${overflowCount}+；showZero 可在 count 为 0 时继续展示。',
      code: `<MBadge count={100} overflowCount={99}>{icon}</MBadge>
<MBadge count={1000} overflowCount={999}>{icon}</MBadge>
<MBadge count={0} showZero>{icon}</MBadge>`,
      render: (
        <div style={{ display: 'flex', gap: 32 }}>
          <MBadge count={100} overflowCount={99}>{iconBox}</MBadge>
          <MBadge count={1000} overflowCount={999}>{iconBox}</MBadge>
          <MBadge count={0} showZero>{iconBox}</MBadge>
        </div>
      )
    },
    {
      title: '小红点',
      desc: '设置 dot 后仅展示小红点，适合只需提醒存在新内容的场景。',
      code: `<MBadge dot>{icon}</MBadge>`,
      render: <MBadge dot>{iconBox}</MBadge>
    },
    {
      title: '独立展示',
      desc: '不传 children 时徽标独立展示，可作为数量或状态标记使用。',
      code: `<MBadge count={25} />
<MBadge count={100} overflowCount={99} />
<MBadge dot />
<MBadge count={0} showZero />`,
      render: (
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <MBadge count={25} />
          <MBadge count={100} overflowCount={99} />
          <MBadge dot />
          <MBadge count={0} showZero />
        </div>
      )
    },
    {
      title: '状态点',
      desc: '通过 status 展示独立状态点，text 为状态文案，适合列表与详情页的状态标识。',
      code: `<MBadge status="success" text="成功" />
<MBadge status="processing" text="进行中" />
<MBadge status="error" text="错误" />
<MBadge status="warning" text="警告" />
<MBadge status="default" text="默认" />`,
      render: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {badges.map(item => (
            <MBadge key={item.status} status={item.status} text={item.text} />
          ))}
        </div>
      )
    },
    {
      title: '自定义颜色与偏移',
      desc: 'color 自定义徽标底色，offset 以 [水平, 垂直] 调整徽标相对右上角的偏移。',
      code: `<MBadge count={9} color="#52c41a">{icon}</MBadge>
<MBadge count={9} offset={[8, 4]}>{icon}</MBadge>`,
      render: (
        <div style={{ display: 'flex', gap: 48 }}>
          <MBadge count={9} color="#52c41a">{iconBox}</MBadge>
          <MBadge count={9} offset={[8, 4]}>{iconBox}</MBadge>
        </div>
      )
    },
    {
      title: '尺寸',
      desc: 'size="small" 使用更小的数字徽标与圆点，适合紧凑布局。',
      code: `<MBadge size="small" count={5}>{icon}</MBadge>
<MBadge size="small" dot>{icon}</MBadge>`,
      render: (
        <div style={{ display: 'flex', gap: 32 }}>
          <MBadge size="small" count={5}>{iconBox}</MBadge>
          <MBadge size="small" dot>{iconBox}</MBadge>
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

export default mBadgeDemo;
