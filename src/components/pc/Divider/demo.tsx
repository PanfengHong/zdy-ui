import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Divider from './Divider';

const paragraphStyle = {
  margin: 0,
  color: '#8c8c8c',
  fontSize: 14,
  lineHeight: '22px'
};

const dividerDemo: DemoConfig = {
  intro:
    '分割线用于区隔内容区块，支持水平与垂直方向、带文字、文字位置调整与虚线样式。',
  demos: [
    {
      title: '基础用法',
      desc: '默认渲染水平分割线，用于分隔上下内容。',
      code: `<p>设计系统是一套可复用的组件与规范...</p>
<Divider />
<p>分割线用于区隔内容区块...</p>`,
      render: (
        <div>
          <p style={paragraphStyle}>设计系统是一套可复用的组件与规范，帮助团队保持一致的产品体验。</p>
          <Divider />
          <p style={paragraphStyle}>分割线用于区隔内容区块，可配合标题、正文一起使用。</p>
        </div>
      )
    },
    {
      title: '带文字',
      desc: '通过在 children 中传入文字展示带文字的分割线，orientation 控制文字位置。',
      code: `<Divider>居中文字</Divider>
<Divider orientation="left">左侧文字</Divider>
<Divider orientation="right">右侧文字</Divider>`,
      render: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Divider>居中文字</Divider>
          <Divider orientation="left">左侧文字</Divider>
          <Divider orientation="right">右侧文字</Divider>
        </div>
      )
    },
    {
      title: '虚线',
      desc: '设置 dashed 展示虚线分割线，可同时带文字。',
      code: `<Divider dashed />
<Divider dashed>虚线分割</Divider>`,
      render: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Divider dashed />
          <Divider dashed>虚线分割</Divider>
        </div>
      )
    },
    {
      title: '垂直分割',
      desc: 'type="vertical" 时展示垂直分割线，常用于行内操作之间。',
      code: `<span>编辑</span>
<Divider type="vertical" />
<span>复制</span>
<Divider type="vertical" />
<span>删除</span>`,
      render: (
        <div style={{ display: 'flex', alignItems: 'center', color: '#1677ff' }}>
          <span>编辑</span>
          <Divider type="vertical" />
          <span>复制</span>
          <Divider type="vertical" />
          <span>删除</span>
        </div>
      )
    }
  ],
  api: [
    { prop: 'type', desc: '分割线方向', type: "'horizontal' | 'vertical'", default: "'horizontal'" },
    { prop: 'orientation', desc: '文字位置，仅水平带文字时生效', type: "'left' | 'center' | 'right'", default: "'center'" },
    { prop: 'dashed', desc: '是否为虚线', type: 'boolean', default: 'false' },
    { prop: 'children', desc: '分割线文字，仅水平方向支持', type: 'ReactNode', default: '-' }
  ]
};

export default dividerDemo;
