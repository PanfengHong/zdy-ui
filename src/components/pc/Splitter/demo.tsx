/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';
import type { CSSProperties } from 'react';

import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Splitter from './Splitter';

const fill = (background: string, color = '#1f2937'): CSSProperties => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '100%',
  background,
  color,
  fontSize: 13
});

const BasicDemo = () => (
  <div style={{ height: 220 }}>
    <Splitter>
      <Splitter.Panel defaultSize={30}>
        <div style={fill('#eef2f7')}>左侧 30%</div>
      </Splitter.Panel>
      <Splitter.Panel>
        <div style={fill('#f8fafc')}>右侧自适应</div>
      </Splitter.Panel>
    </Splitter>
  </div>
);

const VerticalDemo = () => (
  <div style={{ height: 240 }}>
    <Splitter vertical>
      <Splitter.Panel defaultSize={40}>
        <div style={fill('#eef2f7')}>上方 40%</div>
      </Splitter.Panel>
      <Splitter.Panel>
        <div style={fill('#f8fafc')}>下方自适应</div>
      </Splitter.Panel>
    </Splitter>
  </div>
);

const LimitDemo = () => (
  <div style={{ height: 220 }}>
    <Splitter>
      <Splitter.Panel defaultSize={30} min={20} max={60}>
        <div style={fill('#eef2f7')}>可拖范围 20% ~ 60%</div>
      </Splitter.Panel>
      <Splitter.Panel defaultSize={70} min={40}>
        <div style={fill('#f8fafc')}>最小 40%</div>
      </Splitter.Panel>
    </Splitter>
  </div>
);

const NestedDemo = () => (
  <div style={{ height: 260 }}>
    <Splitter>
      <Splitter.Panel defaultSize={35} min={20}>
        <div style={fill('#eef2f7')}>左侧面板</div>
      </Splitter.Panel>
      <Splitter.Panel>
        <Splitter vertical>
          <Splitter.Panel defaultSize={50}>
            <div style={fill('#f0fdf4')}>右上</div>
          </Splitter.Panel>
          <Splitter.Panel>
            <div style={fill('#fef3c7')}>右下</div>
          </Splitter.Panel>
        </Splitter>
      </Splitter.Panel>
    </Splitter>
  </div>
);

const EventDemo = () => {
  const [sizes, setSizes] = useState([40, 35, 25]);

  return (
    <div>
      <div style={{ height: 200 }}>
        <Splitter onResizeEnd={next => setSizes(next.map(size => Math.round(size)))}>
          <Splitter.Panel defaultSize={40}>
            <div style={fill('#eef2f7')}>面板 A</div>
          </Splitter.Panel>
          <Splitter.Panel defaultSize={35}>
            <div style={fill('#f8fafc')}>面板 B</div>
          </Splitter.Panel>
          <Splitter.Panel>
            <div style={fill('#eef2f7')}>面板 C</div>
          </Splitter.Panel>
        </Splitter>
      </div>
      <p style={{ margin: '8px 0 0', color: '#8c8c8c', fontSize: 13 }}>
        拖拽结束后占比：{sizes.join(' / ')}（%）
      </p>
    </div>
  );
};

const splitterDemo: DemoConfig = {
  intro:
    '面板分割组件用于将容器划分为可拖拽调整大小的多个区域，支持左右/上下分割、最小最大占比限制、键盘调整与嵌套使用；尺寸以百分比表示，容器需设置高度。',
  demos: [
    {
      title: '基础用法',
      desc: '默认左右分割，defaultSize 设置初始占比（%），未设置的面板均分剩余空间。',
      code: `<div style={{ height: 220 }}>
  <Splitter>
    <Splitter.Panel defaultSize={30}>左侧 30%</Splitter.Panel>
    <Splitter.Panel>右侧自适应</Splitter.Panel>
  </Splitter>
</div>`,
      render: <BasicDemo />
    },
    {
      title: '上下分割',
      desc: '设置 vertical 后按上下方向分割，拖拽条方向同步变化。',
      code: `<div style={{ height: 240 }}>
  <Splitter vertical>
    <Splitter.Panel defaultSize={40}>上方 40%</Splitter.Panel>
    <Splitter.Panel>下方自适应</Splitter.Panel>
  </Splitter>
</div>`,
      render: <VerticalDemo />
    },
    {
      title: '最小/最大占比',
      desc: '通过 min、max 限制单个面板的可拖范围，约束冲突时优先保证最小占比。',
      code: `<Splitter>
  <Splitter.Panel defaultSize={30} min={20} max={60}>可拖范围 20% ~ 60%</Splitter.Panel>
  <Splitter.Panel defaultSize={70} min={40}>最小 40%</Splitter.Panel>
</Splitter>`,
      render: <LimitDemo />
    },
    {
      title: '嵌套使用',
      desc: 'Splitter 可嵌套，实现先左右再上下的复合分栏布局。',
      code: `<Splitter>
  <Splitter.Panel defaultSize={35} min={20}>左侧面板</Splitter.Panel>
  <Splitter.Panel>
    <Splitter vertical>
      <Splitter.Panel>右上</Splitter.Panel>
      <Splitter.Panel>右下</Splitter.Panel>
    </Splitter>
  </Splitter.Panel>
</Splitter>`,
      render: <NestedDemo />
    },
    {
      title: '拖拽回调',
      desc: 'onResize 在拖拽过程中持续触发，onResizeEnd 在拖拽结束时触发，均返回各面板占比数组。',
      code: `const [sizes, setSizes] = useState([40, 35, 25]);

<Splitter onResizeEnd={next => setSizes(next.map(size => Math.round(size)))}>
  <Splitter.Panel defaultSize={40}>面板 A</Splitter.Panel>
  <Splitter.Panel defaultSize={35}>面板 B</Splitter.Panel>
  <Splitter.Panel>面板 C</Splitter.Panel>
</Splitter>`,
      render: <EventDemo />
    }
  ],
  api: [
    { prop: 'vertical', desc: '是否上下分割', type: 'boolean', default: 'false' },
    { prop: 'barSize', desc: '分割条粗细', type: 'number', default: '6' },
    { prop: 'onResize', desc: '拖拽过程中回调，返回各面板占比数组', type: '(sizes: number[]) => void', default: '-' },
    { prop: 'onResizeEnd', desc: '拖拽结束回调，返回各面板最终占比', type: '(sizes: number[]) => void', default: '-' },
    { prop: 'children', desc: 'Splitter.Panel 面板集合', type: 'ReactNode', default: '-' },
    { prop: 'Splitter.Panel.defaultSize', desc: '初始占比，单位 %，未设置时均分剩余空间', type: 'number', default: '-' },
    { prop: 'Splitter.Panel.min', desc: '最小占比，单位 %', type: 'number', default: '0' },
    { prop: 'Splitter.Panel.max', desc: '最大占比，单位 %', type: 'number', default: '100' }
  ]
};

export default splitterDemo;
