/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MButton from '../MButton/MButton';
import MSteps from './MSteps';

const { Step } = MSteps;

const ClickableDemo = () => {
  const [current, setCurrent] = useState(1);

  return (
    <div className="mdemo-stack">
      <div className="mdemo-tip">当前步骤：{current}</div>
      <div className="mdemo-stack">
        <MButton onClick={() => setCurrent(value => Math.max(0, value - 1))}>上一步</MButton>
        <MButton onClick={() => setCurrent(value => Math.min(2, value + 1))}>下一步</MButton>
      </div>
      <MSteps current={current} percent={60} onChange={setCurrent}>
        <Step title="提交" description="提交申请" />
        <Step title="审核" description="审核中" />
        <Step title="完成" description="结果通知" />
      </MSteps>
      <div className="mdemo-tip">也可以直接点击步骤切换。</div>
    </div>
  );
};

const mStepsDemo: DemoConfig = {
  intro:
    '移动端步骤条展示任务进度与状态，支持横向与纵向布局、点击切换、进度环、错误状态与自定义图标；可点击项保持 44px 触控高度。',
  demos: [
    {
      title: '基础用法',
      desc: 'current 从 0 开始，默认横向排列；current 之前的步骤为完成态，当前步骤为进行中。',
      code: `<MSteps current={1}>
  <Step title="下单" description="提交订单" />
  <Step title="支付" description="完成付款" />
  <Step title="发货" description="等待发货" />
  <Step title="完成" />
</MSteps>`,
      render: (
        <MSteps current={1}>
          <Step title="下单" description="提交订单" />
          <Step title="支付" description="完成付款" />
          <Step title="发货" description="等待发货" />
          <Step title="完成" />
        </MSteps>
      )
    },
    {
      title: '点击切换与进度',
      desc: '传入 onChange 后步骤可点击；percent 在当前步骤显示进度环，按钮可直接切换步骤。',
      code: `const [current, setCurrent] = useState(1);

<MButton onClick={() => setCurrent(c => Math.max(0, c - 1))}>上一步</MButton>
<MButton onClick={() => setCurrent(c => Math.min(2, c + 1))}>下一步</MButton>

<MSteps current={current} percent={60} onChange={setCurrent}>
  <Step title="提交" description="提交申请" />
  <Step title="审核" description="审核中" />
  <Step title="完成" description="结果通知" />
</MSteps>`,
      render: <ClickableDemo />
    },
    {
      title: '垂直方向与状态',
      desc: 'direction="vertical" 展示纵向流程；步骤可通过 status 单独设置错误，disabled 禁止点击。',
      code: `<MSteps current={2} direction="vertical">
  <Step title="下载" description="安装包已下载" icon="📦" />
  <Step title="安装" description="正在安装应用" />
  <Step title="验证" description="签名校验失败" status="error" />
  <Step title="完成" description="等待重试" disabled />
</MSteps>`,
      render: (
        <MSteps current={2} direction="vertical">
          <Step title="下载" description="安装包已下载" icon="📦" />
          <Step title="安装" description="正在安装应用" />
          <Step title="验证" description="签名校验失败" status="error" />
          <Step title="完成" description="等待重试" disabled />
        </MSteps>
      )
    }
  ],
  api: [
    { prop: 'current', desc: '当前步骤索引（从 0 开始）', type: 'number', default: '0' },
    { prop: 'initial', desc: '起始步骤序号', type: 'number', default: '0' },
    { prop: 'direction', desc: '排列方向', type: "'horizontal' | 'vertical'", default: "'horizontal'" },
    { prop: 'status', desc: '当前步骤状态', type: 'MStepStatus', default: "'process'" },
    { prop: 'size', desc: '步骤条尺寸', type: "'default' | 'small'", default: "'default'" },
    { prop: 'labelPlacement', desc: '标题相对图标的位置', type: "'horizontal' | 'vertical'", default: "'vertical'" },
    { prop: 'percent', desc: '当前步骤进度百分比', type: 'number', default: '-' },
    { prop: 'type', desc: '步骤条类型', type: "'default' | 'navigation'", default: "'default'" },
    { prop: 'onChange', desc: '点击步骤时回调', type: '(current: number) => void', default: '-' },
    { prop: 'title', desc: '步骤标题', type: 'ReactNode', default: '-' },
    { prop: 'description', desc: '步骤描述', type: 'ReactNode', default: '-' },
    { prop: 'icon', desc: '自定义步骤图标', type: 'ReactNode', default: '-' },
    { prop: 'status（Step）', desc: '单步状态，覆盖自动计算', type: 'MStepStatus', default: '-' },
    { prop: 'disabled', desc: '是否禁用点击', type: 'boolean', default: 'false' },
    { prop: 'onClick', desc: '单步点击回调', type: '(e) => void', default: '-' },
    { prop: 'className', desc: '自定义类名', type: 'string', default: '-' },
    { prop: 'style', desc: '自定义样式', type: 'CSSProperties', default: '-' }
  ]
};

export default mStepsDemo;
