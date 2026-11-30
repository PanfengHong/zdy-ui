import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MButton from './MButton';

const mButtonDemo: DemoConfig = {
  intro:
    '移动端按钮用于触发操作，提供多种类型、状态与尺寸，点击区域适配触屏交互，最小高度 44px。',
  demos: [
    {
      title: '基础用法',
      desc: '通过 type 设置按钮类型，默认为 default。',
      code: `<MButton type="primary">主要按钮</MButton>
<MButton>次要按钮</MButton>`,
      render: (
        <div className="mdemo-stack">
          <MButton type="primary">主要按钮</MButton>
          <MButton>次要按钮</MButton>
        </div>
      )
    },
    {
      title: '状态与类型',
      desc: '通过 disabled 与 loading 控制按钮状态。',
      code: `<MButton type="success">成功</MButton>
<MButton type="warning">警告</MButton>
<MButton type="error">危险</MButton>
<MButton disabled>禁用</MButton>
<MButton loading>加载中</MButton>`,
      render: (
        <div className="mdemo-stack">
          <MButton type="success">成功</MButton>
          <MButton type="warning">警告</MButton>
          <MButton type="error">危险</MButton>
          <MButton disabled>禁用</MButton>
          <MButton loading>加载中</MButton>
        </div>
      )
    }
  ],
  api: [
    { prop: 'type', desc: '按钮类型', type: "'primary' | 'default' | 'success' | 'info' | 'warning' | 'danger' | 'error' | 'text' | 'link'", default: "'default'" },
    { prop: 'size', desc: '按钮尺寸', type: "'small' | 'medium' | 'large'", default: "'medium'" },
    { prop: 'shape', desc: '按钮形状', type: "'default' | 'circle' | 'round'", default: "'default'" },
    { prop: 'disabled', desc: '是否禁用', type: 'boolean', default: 'false' },
    { prop: 'loading', desc: '是否显示加载状态', type: 'boolean', default: 'false' },
    { prop: 'prefix', desc: '按钮前置内容', type: 'ReactNode', default: '-' },
    { prop: 'suffix', desc: '按钮后置内容', type: 'ReactNode', default: '-' },
    { prop: 'onClick', desc: '点击回调', type: 'function(event)', default: '-' },
    { prop: 'children', desc: '按钮内容', type: 'ReactNode', default: '-' },
    { prop: 'className', desc: '自定义类名', type: 'string', default: '-' },
    { prop: 'style', desc: '自定义样式', type: 'CSSProperties', default: '-' }
  ]
};

export default mButtonDemo;
