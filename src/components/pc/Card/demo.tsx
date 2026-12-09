import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Card from './Card';
import Button from '../Button/Button';
import Icon from '../Icon/Icon';

const coverStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: 160,
  color: '#fff',
  fontSize: 16,
  background: 'linear-gradient(135deg, #1890ff, #69c0ff)',
};

const cardDemo: DemoConfig = {
  intro:
    '卡片用于承载信息与操作，支持封面、标题、额外操作与底部操作区，以及边框与悬停浮起等展示形态。',
  demos: [
    {
      title: '基础用法',
      code: `
<Card style={{ width: 300 }}>
  <p style={{ margin: 0 }}>卡片内容</p>
</Card>
      `.trim(),
      render: (
        <Card style={{ width: 300 }}>
          <p style={{ margin: 0 }}>卡片内容</p>
        </Card>
      ),
    },
    {
      title: '标题与额外操作',
      code: `
<Card
  title="卡片标题"
  extra={<Button type="link" size="small">更多</Button>}
  style={{ width: 300 }}
>
  <p style={{ margin: 0 }}>通过 title 与 extra 设置标题栏内容。</p>
</Card>
      `.trim(),
      render: (
        <Card
          title="卡片标题"
          extra={<Button type="link" size="small">更多</Button>}
          style={{ width: 300 }}
        >
          <p style={{ margin: 0 }}>通过 title 与 extra 设置标题栏内容。</p>
        </Card>
      ),
    },
    {
      title: '封面',
      code: `
<Card
  cover={<div style={{ height: 160, background: 'linear-gradient(135deg, #1890ff, #69c0ff)' }} />}
  title="封面卡片"
  style={{ width: 300 }}
>
  <p style={{ margin: 0 }}>封面内容会显示在标题上方。</p>
</Card>
      `.trim(),
      render: (
        <Card cover={<div style={coverStyle}>封面区域</div>} title="封面卡片" style={{ width: 300 }}>
          <p style={{ margin: 0 }}>封面内容会显示在标题上方。</p>
        </Card>
      ),
    },
    {
      title: '图文卡片',
      code: `
<Card
  style={{ width: 300 }}
  cover={<div style={{ height: 180, background: 'linear-gradient(135deg, #dbeafe, #93c5fd)' }} />}
  actions={[
    <Icon key="settings" type="settings" />,
    <Icon key="edit" type="edit" />,
    <Icon key="more" type="more" />,
  ]}
>
  <div style={{ display: 'flex', gap: 12 }}>
    <img src="avatar.png" alt="" width={32} height={32} style={{ borderRadius: '50%' }} />
    <div>
      <div style={{ fontSize: 16, fontWeight: 700, color: '#1f2329' }}>Card title</div>
      <div style={{ marginTop: 4, color: '#8a9099' }}>This is the description</div>
    </div>
  </div>
</Card>
      `.trim(),
      render: (
        <Card
          style={{ width: 300 }}
          cover={<div style={{ height: 180, background: 'linear-gradient(135deg, #dbeafe, #93c5fd 55%, #1e3a8a)' }} />}
          actions={[
            <Icon key="settings" type="settings" size="sm" />,
            <Icon key="edit" type="edit" size="sm" />,
            <Icon key="more" type="more" size="sm" />,
          ]}
        >
          <div style={{ display: 'flex', gap: 12 }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
                width: 32,
                height: 32,
                borderRadius: '50%',
                background: '#e0f2fe',
                color: '#0369a1',
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              Z
            </span>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#1f2329', lineHeight: 1.4 }}>
                Card title
              </div>
              <div style={{ marginTop: 4, color: '#8a9099', lineHeight: 1.5 }}>
                This is the description
              </div>
            </div>
          </div>
        </Card>
      ),
    },
    {
      title: '操作区',
      code: `
<Card
  title="操作卡片"
  actions={[
    <span key="detail"><Icon type="eye" size="xs" /> 详情</span>,
    <span key="edit"><Icon type="edit" size="xs" /> 编辑</span>,
    <span key="delete"><Icon type="delete" size="xs" /> 删除</span>,
  ]}
  style={{ width: 320 }}
>
  <p style={{ margin: 0 }}>通过 actions 添加底部操作块。</p>
</Card>
      `.trim(),
      render: (
        <Card
          title="操作卡片"
          actions={[
            <span key="detail"><Icon type="eye" size="xs" /> 详情</span>,
            <span key="edit"><Icon type="edit" size="xs" /> 编辑</span>,
            <span key="delete"><Icon type="delete" size="xs" /> 删除</span>,
          ]}
          style={{ width: 320 }}
        >
          <p style={{ margin: 0 }}>通过 actions 添加底部操作块。</p>
        </Card>
      ),
    },
    {
      title: '悬浮与无边框',
      code: `
<Card title="可悬浮" hoverable style={{ width: 220 }}>
  <p style={{ margin: 0 }}>鼠标悬停时浮起</p>
</Card>
<Card title="无边框" bordered={false} style={{ width: 220 }}>
  <p style={{ margin: 0 }}>bordered 为 false</p>
</Card>
      `.trim(),
      render: (
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <Card title="可悬浮" hoverable style={{ width: 220 }}>
            <p style={{ margin: 0 }}>鼠标悬停时浮起</p>
          </Card>
          <Card title="无边框" bordered={false} style={{ width: 220, background: 'var(--zdy-bg-light)' }}>
            <p style={{ margin: 0 }}>bordered 为 false</p>
          </Card>
        </div>
      ),
    },
    {
      title: '尺寸',
      code: `
<Card size="default" title="默认尺寸" style={{ width: 220 }}>
  <p style={{ margin: 0 }}>默认内边距</p>
</Card>
<Card size="small" title="小尺寸" style={{ width: 220 }}>
  <p style={{ margin: 0 }}>更紧凑的内边距</p>
</Card>
      `.trim(),
      render: (
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <Card size="default" title="默认尺寸" style={{ width: 220 }}>
            <p style={{ margin: 0 }}>默认内边距</p>
          </Card>
          <Card size="small" title="小尺寸" style={{ width: 220 }}>
            <p style={{ margin: 0 }}>更紧凑的内边距</p>
          </Card>
        </div>
      ),
    },
  ],
  api: [
    { prop: 'title', desc: '卡片标题', type: 'ReactNode', default: '-' },
    { prop: 'extra', desc: '标题右侧的额外内容', type: 'ReactNode', default: '-' },
    { prop: 'cover', desc: '封面内容，通常为图片', type: 'ReactNode', default: '-' },
    { prop: 'actions', desc: '底部操作区，每项对应一个操作块', type: 'ReactNode[]', default: '-' },
    { prop: 'bordered', desc: '是否显示边框', type: 'boolean', default: 'true' },
    { prop: 'hoverable', desc: '是否在悬停时浮起', type: 'boolean', default: 'false' },
    { prop: 'size', desc: '尺寸', type: "'default' | 'small'", default: "'default'" },
  ],
};

export default cardDemo;
