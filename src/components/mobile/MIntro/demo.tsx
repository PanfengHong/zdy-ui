/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MButton from '../MButton/MButton';
import MIntro from './MIntro';
import type { MIntroStep } from './types';

const basicSteps: MIntroStep[] = [
  {
    target: '#intro-basic-new',
    title: '新建内容',
    content: '点击这里创建你的第一条内容。',
    placement: 'bottom'
  },
  {
    target: '#intro-basic-draft',
    title: '草稿箱',
    content: '未发布的草稿会暂时保存在这里。',
    placement: 'bottom'
  },
  {
    target: '#intro-basic-profile',
    title: '个人中心',
    content: '这是最后一步，点击完成结束引导。',
    placement: 'top',
    doneBtnText: '知道了'
  }
];

const customSteps: MIntroStep[] = [
  {
    target: '#intro-custom-search',
    title: '自定义按钮',
    content: '可以通过步骤配置修改上一步、下一步和完成按钮的文字。',
    placement: 'bottom',
    nextBtnText: '继续'
  },
  {
    target: '#intro-custom-filter',
    title: '事件回调',
    content: '切换步骤时会触发 onNext、onPrev 与 onDone。',
    placement: 'bottom',
    prevBtnText: '返回',
    doneBtnText: '结束'
  }
];

const closableSteps: MIntroStep[] = [
  {
    target: '#intro-closable-card',
    title: '点击遮罩关闭',
    content: 'maskClosable 开启后，点击高亮区域外即可关闭引导。',
    placement: 'bottom'
  },
  {
    target: '#intro-closable-more',
    title: '更大的高亮内边距',
    content: 'padding 与 borderRadius 可以调整高亮框的留白与圆角。',
    placement: 'top'
  }
];

const BasicDemo = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="mdemo-stack">
      <div id="intro-basic-new">
        <MButton>新建内容</MButton>
      </div>
      <div id="intro-basic-draft">
        <MButton>草稿箱</MButton>
      </div>
      <div id="intro-basic-profile">
        <MButton>个人中心</MButton>
      </div>
      <MButton type="primary" onClick={() => setOpen(true)}>
        开始引导
      </MButton>
      <MIntro inline steps={basicSteps} open={open} onOpenChange={setOpen} />
    </div>
  );
};

const CustomDemo = () => {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState('未触发');

  return (
    <div className="mdemo-stack">
      <div id="intro-custom-search">
        <MButton>搜索</MButton>
      </div>
      <div id="intro-custom-filter">
        <MButton>筛选</MButton>
      </div>
      <MButton type="primary" onClick={() => setOpen(true)}>
        自定义引导
      </MButton>
      <MIntro
        inline
        steps={customSteps}
        open={open}
        onOpenChange={setOpen}
        onNext={current => setLog(`onNext(${current})`)}
        onPrev={current => setLog(`onPrev(${current})`)}
        onDone={() => setLog('onDone()')}
        onSkip={() => setLog('onSkip()')}
      />
      <div className="mdemo-tip">最近事件：{log}</div>
    </div>
  );
};

const ClosableDemo = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="mdemo-stack">
      <div id="intro-closable-card" className="mdemo-tip">
        常用功能卡片
      </div>
      <div id="intro-closable-more">
        <MButton>查看更多</MButton>
      </div>
      <MButton type="primary" onClick={() => setOpen(true)}>
        点击遮罩关闭示例
      </MButton>
      <MIntro
        inline
        steps={closableSteps}
        open={open}
        onOpenChange={setOpen}
        maskClosable
        showSteps={false}
        showSkip={false}
        padding={8}
        borderRadius={12}
        highlightColor="#722ed1"
      />
    </div>
  );
};

const mIntroDemo: DemoConfig = {
  intro:
    '移动端分步引导，支持高亮目标、8 种气泡方位、步骤切换与遮罩交互；inline 模式可限制在手机预览容器内，不会遮挡文档页。',
  demos: [
    {
      title: '基础用法',
      desc: '通过选择器指定高亮目标，点击按钮开始引导；最后一步点击“知道了”结束。',
      code: `const [open, setOpen] = useState(false);

const steps = [
  { target: '#intro-basic-new', title: '新建内容', content: '在这里创建第一条内容。', placement: 'bottom' },
  { target: '#intro-basic-draft', title: '草稿箱', content: '未发布的草稿保存在这里。', placement: 'bottom' },
  { target: '#intro-basic-profile', title: '个人中心', content: '点击完成结束引导。', placement: 'top', doneBtnText: '知道了' },
];

<div className="mdemo-stack">
  <div id="intro-basic-new"><MButton>新建内容</MButton></div>
  <div id="intro-basic-draft"><MButton>草稿箱</MButton></div>
  <div id="intro-basic-profile"><MButton>个人中心</MButton></div>
  <MButton type="primary" onClick={() => setOpen(true)}>开始引导</MButton>
  <MIntro inline steps={steps} open={open} onOpenChange={setOpen} />
</div>`,
      render: <BasicDemo />
    },
    {
      title: '自定义按钮与回调',
      desc: '通过步骤配置自定义按钮文字，并监听 onNext、onPrev、onDone 与 onSkip。',
      code: `const [open, setOpen] = useState(false);
const [log, setLog] = useState('未触发');

const steps = [
  { target: '#intro-custom-search', title: '自定义按钮', content: '自定义下一步文字。', nextBtnText: '继续' },
  { target: '#intro-custom-filter', title: '事件回调', content: '切换步骤触发回调。', prevBtnText: '返回', doneBtnText: '结束' },
];

<MIntro
  inline
  steps={steps}
  open={open}
  onOpenChange={setOpen}
  onNext={current => setLog(\`onNext(\${current})\`)}
  onPrev={current => setLog(\`onPrev(\${current})\`)}
  onDone={() => setLog('onDone()')}
  onSkip={() => setLog('onSkip()')}
/>`,
      render: <CustomDemo />
    },
    {
      title: '遮罩点击关闭',
      desc: 'maskClosable 允许点击高亮区域外关闭；padding、borderRadius 与 highlightColor 可定制高亮框。',
      code: `const [open, setOpen] = useState(false);

const steps = [
  { target: '#intro-closable-card', title: '点击遮罩关闭', content: '点击高亮区域外关闭引导。', placement: 'bottom' },
  { target: '#intro-closable-more', title: '更大的高亮内边距', content: '调整留白与圆角。', placement: 'top' },
];

<MIntro
  inline
  steps={steps}
  open={open}
  onOpenChange={setOpen}
  maskClosable
  showSteps={false}
  showSkip={false}
  padding={8}
  borderRadius={12}
  highlightColor="#722ed1"
/>`,
      render: <ClosableDemo />
    }
  ],
  api: [
    { prop: 'steps', desc: '引导步骤数组', type: 'MIntroStep[]', default: '-' },
    { prop: 'target', desc: '目标选择器、元素或返回元素的函数', type: 'string | HTMLElement | function', default: '-' },
    { group: "步骤配置", prop: 'title', desc: '步骤标题', type: 'ReactNode', default: '-' },
    { group: "步骤配置", prop: 'content', desc: '步骤说明', type: 'ReactNode', default: '-' },
    { group: "步骤配置", prop: 'placement', desc: '气泡方位，越界时自动翻转', type: 'MIntroPlacement', default: "'bottom'" },
    { group: "步骤配置", prop: 'className', desc: '步骤气泡自定义类名', type: 'string', default: '-' },
    { group: "步骤配置", prop: 'style', desc: '步骤气泡自定义样式', type: 'CSSProperties', default: '-' },
    { prop: 'allowClickTarget', desc: '高亮区域是否允许点击目标元素', type: 'boolean', default: 'false' },
    { prop: 'nextBtnText', desc: '下一步按钮文字', type: 'string', default: "'下一步'" },
    { prop: 'prevBtnText', desc: '上一步按钮文字', type: 'string', default: "'上一步'" },
    { prop: 'doneBtnText', desc: '完成按钮文字', type: 'string', default: "'完成'" },
    { prop: 'hidePrev', desc: '隐藏当前步骤的上一步按钮', type: 'boolean', default: 'false' },
    { prop: 'hideNext', desc: '隐藏当前步骤的下一步按钮', type: 'boolean', default: 'false' },
    { prop: 'defaultOpen', desc: '默认是否打开', type: 'boolean', default: 'false' },
    { prop: 'open', desc: '是否打开（受控）', type: 'boolean', default: '-' },
    { prop: 'current', desc: '当前步骤索引（受控）', type: 'number', default: '-' },
    { prop: 'defaultCurrent', desc: '默认步骤索引', type: 'number', default: '0' },
    { prop: 'mask', desc: '是否遮罩并高亮目标', type: 'boolean', default: 'true' },
    { prop: 'maskClosable', desc: '点击高亮区域外是否关闭', type: 'boolean', default: 'false' },
    { prop: 'showSteps', desc: '显示步骤计数', type: 'boolean', default: 'true' },
    { prop: 'showSkip', desc: '显示跳过按钮', type: 'boolean', default: 'true' },
    { prop: 'allowKeyboard', desc: '支持 Esc 与左右方向键', type: 'boolean', default: 'true' },
    { prop: 'inline', desc: '内联渲染到最近定位父级（预览场景）', type: 'boolean', default: 'false' },
    { prop: 'padding', desc: '高亮框内边距', type: 'number', default: '4' },
    { prop: 'borderRadius', desc: '高亮框圆角', type: 'number', default: '8' },
    { prop: 'scrollIntoView', desc: '自动滚动目标到可视区', type: 'boolean', default: 'true' },
    { prop: 'highlightColor', desc: '高亮边框颜色', type: 'string', default: "'#1890ff'" },
    { prop: 'zIndex', desc: '层级', type: 'number', default: '1100' },
    { prop: 'onOpenChange', desc: '打开状态变化回调', type: '(open: boolean) => void', default: '-' },
    { prop: 'onCurrentChange', desc: '步骤变化回调', type: '(current: number) => void', default: '-' },
    { prop: 'onChange', desc: '步骤变化回调（兼容）', type: '(current: number) => void', default: '-' },
    { prop: 'onClose', desc: '关闭回调', type: '() => void', default: '-' },
    { prop: 'onDone', desc: '完成所有步骤回调', type: '() => void', default: '-' },
    { prop: 'onSkip', desc: '跳过回调', type: '() => void', default: '-' },
    { prop: 'onNext', desc: '下一步回调', type: '(current: number) => void', default: '-' },
    { prop: 'onPrev', desc: '上一步回调', type: '(current: number) => void', default: '-' },
    { prop: 'renderButtons', desc: '自定义按钮渲染', type: '(ctx: MIntroButtonContext) => ReactNode', default: '-' }
  ]
};

export default mIntroDemo;
