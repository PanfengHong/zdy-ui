import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MButton from '../MButton/MButton';
import MResult from './MResult';

const mResultDemo: DemoConfig = {
  intro:
    '移动端结果页用于反馈操作任务的处理结果，提供状态图标、标题、次级说明与底部操作区，操作按钮按移动端触控尺寸铺满可用宽度。',
  demos: [
    {
      title: '成功',
      desc: 'status="success" 展示成功图标，title 说明结果，subTitle 补充次要信息。',
      code: `<MResult
  status="success"
  title="提交成功"
  subTitle="订单已提交，我们会在 24 小时内完成审核。"
  extra={<MButton type="primary">返回列表</MButton>}
/>`,
      render: (
        <MResult
          status="success"
          title="提交成功"
          subTitle="订单已提交，我们会在 24 小时内完成审核。"
          extra={<MButton type="primary">返回列表</MButton>}
        />
      )
    },
    {
      title: '失败',
      desc: '使用 status="error" 表达操作失败，并通过 extra 提供重试与返回入口。',
      code: `<MResult
  status="error"
  title="提交失败"
  subTitle="请检查网络连接后重试。"
  extra={[
    <MButton type="primary" key="retry">重新提交</MButton>,
    <MButton key="back">返回修改</MButton>
  ]}
/>`,
      render: (
        <MResult
          status="error"
          title="提交失败"
          subTitle="请检查网络连接后重试。"
          extra={[
            <MButton type="primary" key="retry">重新提交</MButton>,
            <MButton key="back">返回修改</MButton>
          ]}
        />
      )
    },
    {
      title: '警告与提示',
      desc: '通过 status="warning" / "info" 区分警告与普通提示场景。',
      code: `<MResult status="warning" title="存在待处理事项" subTitle="当前有 3 个任务即将超时。" />
<MResult status="info" title="审核中" subTitle="预计 1 个工作日内完成审核。" />`,
      render: (
        <div>
          <MResult status="warning" title="存在待处理事项" subTitle="当前有 3 个任务即将超时。" />
          <MResult status="info" title="审核中" subTitle="预计 1 个工作日内完成审核。" />
        </div>
      )
    },
    {
      title: '自定义图标',
      desc: 'icon 可替换默认状态图标，适合 404、403 等自定义插画场景。',
      code: `<MResult
  icon={<div style={{ fontSize: 48, lineHeight: 1 }}>🔒</div>}
  title="403"
  subTitle="抱歉，您没有权限访问该页面。"
  extra={<MButton type="primary">返回首页</MButton>}
/>`,
      render: (
        <MResult
          icon={<div style={{ fontSize: 48, lineHeight: 1 }}>🔒</div>}
          title="403"
          subTitle="抱歉，您没有权限访问该页面。"
          extra={<MButton type="primary">返回首页</MButton>}
        />
      )
    },
    {
      title: '带额外内容',
      desc: 'children 展示在操作区下方，可用于展示错误详情、订单信息等。',
      code: `<MResult status="error" title="发布失败" subTitle="以下问题需要处理后重试。">
  <div style={{ padding: 12, background: '#fafafa', borderRadius: 8, color: '#666' }}>
    <p>1. 标题不能为空</p>
    <p>2. 至少选择一张封面图片</p>
  </div>
</MResult>`,
      render: (
        <MResult status="error" title="发布失败" subTitle="以下问题需要处理后重试。">
          <div style={{ padding: 12, background: '#fafafa', borderRadius: 8, color: '#666' }}>
            <p style={{ margin: 0 }}>1. 标题不能为空</p>
            <p style={{ margin: 0 }}>2. 至少选择一张封面图片</p>
          </div>
        </MResult>
      )
    }
  ],
  api: [
    { prop: 'status', desc: '结果状态，决定默认图标与颜色', type: "'success' | 'error' | 'info' | 'warning'", default: "'info'" },
    { prop: 'icon', desc: '自定义图标，替换默认状态图标', type: 'ReactNode', default: '-' },
    { prop: 'title', desc: '主标题', type: 'ReactNode', default: '-' },
    { prop: 'subTitle', desc: '次级说明', type: 'ReactNode', default: '-' },
    { prop: 'extra', desc: '操作区，通常放置 MButton', type: 'ReactNode', default: '-' },
    { prop: 'children', desc: '额外内容，展示在操作区下方', type: 'ReactNode', default: '-' }
  ]
};

export default mResultDemo;
