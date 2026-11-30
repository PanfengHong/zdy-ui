import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Icon from '../../shared/Icon/Icon';
import MInput from './MInput';

const mInputDemo: DemoConfig = {
  intro:
    '移动端输入框用于文本录入，支持前后缀图标与禁用态，内置触屏友好的聚焦反馈。',
  demos: [
    {
      title: '基础用法',
      desc: '通过 placeholder 设置占位文案。',
      code: `<MInput placeholder="请输入手机号" />`,
      render: (
        <div className="mdemo-stack">
          <MInput placeholder="请输入手机号" />
        </div>
      )
    },
    {
      title: '前缀图标',
      desc: '通过 prefix 在输入框内添加图标。',
      code: `<MInput
  placeholder="搜索内容"
  prefix={<Icon type="search" size={14} />}
/>`,
      render: (
        <div className="mdemo-stack">
          <MInput
            placeholder="搜索内容"
            prefix={<Icon type="search" size={14} color="#94a3b8" />}
          />
        </div>
      )
    }
  ],
  api: [
    { prop: 'type', desc: '输入框类型', type: "'text' | 'password' | 'number' | 'email' | 'tel'", default: "'text'" },
    { prop: 'value', desc: '输入值（受控）', type: 'string | number', default: '-' },
    { prop: 'onChange', desc: '输入变化回调', type: 'function(event)', default: '-' },
    { prop: 'placeholder', desc: '占位提示', type: 'string', default: '-' },
    { prop: 'disabled', desc: '是否禁用', type: 'boolean', default: 'false' },
    { prop: 'size', desc: '输入框尺寸', type: "'small' | 'medium' | 'large'", default: "'medium'" },
    { prop: 'prefix', desc: '输入框前缀内容', type: 'ReactNode', default: '-' },
    { prop: 'suffix', desc: '输入框后缀内容', type: 'ReactNode', default: '-' },
    { prop: 'className', desc: '自定义类名', type: 'string', default: '-' },
    { prop: 'style', desc: '自定义样式', type: 'CSSProperties', default: '-' }
  ]
};

export default mInputDemo;
