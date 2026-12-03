/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';

import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MColorPicker from './MColorPicker';

const BasicDemo = () => (
  <div className="mdemo-stack">
    <MColorPicker inline showText />
    <p className="mdemo-tip">点击色块打开底部选择面板，拖动色板或滑杆实时取色。</p>
  </div>
);

const ControlledDemo = () => {
  const [color, setColor] = useState('#52c41a');

  return (
    <div className="mdemo-stack">
      <MColorPicker
        inline
        value={color}
        onChange={setColor}
        showText
        disabledAlpha
        presets={[
          {
            label: '主题色',
            colors: ['#1677ff', '#52c41a', '#faad14', '#f5222d', '#722ed1']
          }
        ]}
      />
      <p className="mdemo-tip">当前颜色：{color}</p>
    </div>
  );
};

const FormatDemo = () => {
  const [color, setColor] = useState('rgba(250, 173, 20, 1)');

  return (
    <div className="mdemo-stack">
      <MColorPicker inline format="rgb" value={color} onChange={setColor} showText allowClear />
      <p className="mdemo-tip">format="rgb" 时输出 rgb/rgba 字符串，清除按钮只回调 onClear。</p>
    </div>
  );
};

const mColorPickerDemo: DemoConfig = {
  intro:
    '移动端颜色选择器以底部面板呈现，支持色板与色相/透明度滑杆、预设色、格式切换和内联渲染，所有操作区适配触屏。',
  demos: [
    {
      title: '基础用法',
      desc: 'showText 在触发器旁显示当前颜色值；inline 让弹层限制在手机预览容器内。',
      code: `<MColorPicker inline showText />`,
      render: <BasicDemo />
    },
    {
      title: '受控与自定义预设',
      desc: '通过 value/onChange 受控，disabledAlpha 隐藏透明度滑杆，presets 覆盖默认预设。',
      code: `const [color, setColor] = useState('#52c41a');

<MColorPicker
  inline
  value={color}
  onChange={setColor}
  showText
  disabledAlpha
  presets={[
    {
      label: '主题色',
      colors: ['#1677ff', '#52c41a', '#faad14', '#f5222d', '#722ed1']
    }
  ]}
/>`,
      render: <ControlledDemo />
    },
    {
      title: '格式与清除',
      desc: 'format 决定输出字符串格式，allowClear 提供清除入口。',
      code: `const [color, setColor] = useState('rgba(250, 173, 20, 1)');

<MColorPicker inline format="rgb" value={color} onChange={setColor} showText allowClear />`,
      render: <FormatDemo />
    }
  ],
  api: [
    { prop: 'value', desc: '当前颜色（受控）', type: 'string', default: '-' },
    { prop: 'defaultValue', desc: '默认颜色', type: 'string', default: "'#1677ff'" },
    { prop: 'format', desc: '输出格式', type: "'hex' | 'rgb' | 'hsb'", default: "'hex'" },
    { prop: 'disabled', desc: '是否禁用', type: 'boolean', default: 'false' },
    { prop: 'disabledAlpha', desc: '是否隐藏透明度滑杆', type: 'boolean', default: 'false' },
    { prop: 'showText', desc: '触发器是否显示颜色文本', type: 'boolean', default: 'false' },
    { prop: 'presets', desc: '预设色分组', type: '{ label: ReactNode; colors: string[] }[]', default: '内置常用色' },
    { prop: 'allowClear', desc: '是否显示清除按钮', type: 'boolean', default: 'false' },
    { prop: 'open', desc: '面板是否展开（受控）', type: 'boolean', default: '-' },
    { prop: 'defaultOpen', desc: '面板默认是否展开', type: 'boolean', default: 'false' },
    { prop: 'onOpenChange', desc: '展开状态变化回调', type: 'function(open)', default: '-' },
    { prop: 'title', desc: '面板标题', type: 'ReactNode', default: "'选择颜色'" },
    { prop: 'inline', desc: '是否在容器内内联渲染', type: 'boolean', default: 'false' },
    { prop: 'closeOnMaskClick', desc: '点击遮罩是否关闭', type: 'boolean', default: 'true' },
    { prop: 'onChange', desc: '颜色变化回调', type: 'function(value, color)', default: '-' },
    { prop: 'onClear', desc: '点击清除按钮回调', type: 'function()', default: '-' },
    { group: "触发器", prop: 'className', desc: '触发器自定义类名', type: 'string', default: '-' },
    { group: "触发器", prop: 'style', desc: '触发器自定义样式', type: 'CSSProperties', default: '-' }
  ]
};

export default mColorPickerDemo;
