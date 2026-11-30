/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';

import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MRate from './MRate';

const BasicDemo = () => {
  const [value, setValue] = useState(4);

  return (
    <div className="mdemo-stack">
      <MRate value={value} onChange={setValue} />
      <p className="mdemo-tip">当前评分：{value} 星；再次点击当前值可清除</p>
    </div>
  );
};

const HalfDemo = () => {
  const [value, setValue] = useState(3.5);

  return (
    <div className="mdemo-stack">
      <MRate allowHalf value={value} onChange={setValue} />
      <p className="mdemo-tip">点击星星左半区记半星，右半区记整星：{value} 星</p>
    </div>
  );
};

const CustomDemo = () => (
  <div className="mdemo-stack">
    <MRate character="★" defaultValue={3} />
    <MRate defaultValue={2} disabled />
  </div>
);

const mRateDemo: DemoConfig = {
  intro:
    '移动端评分组件使用 44×44 的触控区域，支持受控/非受控、半星、清除与自定义符号；交互不依赖 hover，适合触屏评分场景。',
  demos: [
    {
      title: '基础用法',
      desc: '默认 5 星，点击评分；再次点击当前值会清除评分。',
      code: `const [value, setValue] = useState(4);

<MRate value={value} onChange={setValue} />`,
      render: <BasicDemo />
    },
    {
      title: '半星评分',
      desc: '点击星星左半区记半星，右半区记整星，无需 hover 预览。',
      code: `const [value, setValue] = useState(3.5);

<MRate allowHalf value={value} onChange={setValue} />`,
      render: <HalfDemo />
    },
    {
      title: '自定义符号与禁用',
      desc: 'character 可替换为任意 ReactNode；disabled 时保留选中态但不可交互。',
      code: `<MRate character="★" defaultValue={3} />
<MRate defaultValue={2} disabled />`,
      render: <CustomDemo />
    }
  ],
  api: [
    { prop: 'count', desc: '星星数量', type: 'number', default: '5' },
    { prop: 'value', desc: '当前评分（受控）', type: 'number', default: '-' },
    { prop: 'defaultValue', desc: '默认评分（非受控）', type: 'number', default: '0' },
    { prop: 'allowHalf', desc: '是否允许半星', type: 'boolean', default: 'false' },
    { prop: 'allowClear', desc: '再次点击当前值是否清除', type: 'boolean', default: 'true' },
    { prop: 'disabled', desc: '是否禁用', type: 'boolean', default: 'false' },
    { prop: 'character', desc: '自定义星星符号', type: 'ReactNode', default: '-' },
    { prop: 'size', desc: '星星尺寸，触控区域始终为 44px', type: "'small' | 'default' | 'large'", default: "'default'" },
    { prop: 'aria-label', desc: '评分组无障碍标签', type: 'string', default: "'评分'" },
    { prop: 'onChange', desc: '评分变化回调', type: 'function(value)', default: '-' },
    { prop: 'className', desc: '自定义类名', type: 'string', default: '-' },
    { prop: 'style', desc: '自定义样式', type: 'CSSProperties', default: '-' }
  ]
};

export default mRateDemo;
