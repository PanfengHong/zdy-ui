import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Popconfirm from './Popconfirm';
import Button from '../Button/Button';
import Icon from '../Icon/Icon';
import Message from '../Message';

const BasicDemo = () => (
  <Popconfirm
    title="确定删除这条记录吗？"
    description="删除后不可恢复，请谨慎操作。"
    onConfirm={() => Message.success('已删除')}
    onCancel={() => Message.info('已取消')}
  >
    <Button type="danger">删除记录</Button>
  </Popconfirm>
);

const AsyncDemo = () => (
  <Popconfirm
    title="确定提交审核？"
    description="提交为异步操作，处理完成前按钮保持加载状态。"
    okText="提交"
    onConfirm={() =>
      new Promise<void>(resolve => {
        setTimeout(() => {
          Message.success('提交成功');
          resolve();
        }, 1200);
      })
    }
  >
    <Button type="primary">提交审核</Button>
  </Popconfirm>
);

const DangerDemo = () => (
  <Popconfirm
    title="此操作会清空所有缓存"
    description="清空后需要重新加载数据，请确认已保存当前内容。"
    okText="清空"
    okType="danger"
    icon={<Icon type="circle-question-mark" size={16} color="#faad14" />}
    onConfirm={() => Message.success('缓存已清空')}
  >
    <Button>清空缓存</Button>
  </Popconfirm>
);

const PlacementDemo = () => (
  <div style={{ display: 'flex', gap: 16 }}>
    <Popconfirm
      placement="bottom"
      title="下方弹出"
      onConfirm={() => Message.success('已确认')}
    >
      <Button>Bottom</Button>
    </Popconfirm>
    <Popconfirm
      placement="right"
      title="右侧弹出"
      onConfirm={() => Message.success('已确认')}
    >
      <Button>Right</Button>
    </Popconfirm>
  </div>
);

const DisabledDemo = () => (
  <Popconfirm
    title="禁用状态下不会弹出"
    disabled
    onConfirm={() => Message.success('不会执行')}
  >
    <Button>禁用</Button>
  </Popconfirm>
);

const popconfirmDemo: DemoConfig = {
  intro:
    'Popconfirm 在触发器旁弹出轻量确认气泡，用于删除、提交等需要二次确认的操作。支持异步确认加载态、自定义按钮文案与确认按钮类型，并复用 Popover 的定位与动效能力。',
  demos: [
    {
      title: '基础用法',
      code: `<Popconfirm
  title="确定删除这条记录吗？"
  description="删除后不可恢复，请谨慎操作。"
  onConfirm={() => Message.success('已删除')}
  onCancel={() => Message.info('已取消')}
>
  <Button type="danger">删除记录</Button>
</Popconfirm>`,
      render: <BasicDemo />
    },
    {
      title: '异步确认',
      code: `const handleConfirm = () =>
  new Promise<void>(resolve => {
    setTimeout(() => {
      Message.success('提交成功');
      resolve();
    }, 1200);
  });

<Popconfirm
  title="确定提交审核？"
  okText="提交"
  onConfirm={handleConfirm}
>
  <Button type="primary">提交审核</Button>
</Popconfirm>`,
      render: <AsyncDemo />
    },
    {
      title: '危险操作',
      code: `<Popconfirm
  title="此操作会清空所有缓存"
  description="清空后需要重新加载数据。"
  okText="清空"
  okType="danger"
  icon={<Icon type="circle-question-mark" size={16} color="#faad14" />}
  onConfirm={() => Message.success('缓存已清空')}
>
  <Button>清空缓存</Button>
</Popconfirm>`,
      render: <DangerDemo />
    },
    {
      title: '弹出位置',
      code: `<Popconfirm placement="bottom" title="下方弹出" onConfirm={handleConfirm}>
  <Button>Bottom</Button>
</Popconfirm>
<Popconfirm placement="right" title="右侧弹出" onConfirm={handleConfirm}>
  <Button>Right</Button>
</Popconfirm>`,
      render: <PlacementDemo />
    },
    {
      title: '禁用',
      code: `<Popconfirm title="禁用状态下不会弹出" disabled>
  <Button>禁用</Button>
</Popconfirm>`,
      render: <DisabledDemo />
    }
  ],
  api: [
    { prop: 'title', desc: '确认框标题', type: 'ReactNode', default: '-' },
    { prop: 'description', desc: '标题下方的补充说明', type: 'ReactNode', default: '-' },
    { prop: 'okText', desc: '确认按钮文字', type: 'string', default: "'确定'" },
    { prop: 'cancelText', desc: '取消按钮文字', type: 'string', default: "'取消'" },
    { prop: 'okType', desc: '确认按钮类型', type: 'ButtonType', default: "'primary'" },
    { prop: 'showCancel', desc: '是否显示取消按钮', type: 'boolean', default: 'true' },
    { prop: 'icon', desc: '自定义图标，传 null 隐藏图标', type: 'ReactNode | null', default: '警示图标' },
    { prop: 'placement', desc: '气泡位置（12 种）', type: 'PopoverPlacement', default: "'top'" },
    { prop: 'disabled', desc: '是否禁用', type: 'boolean', default: 'false' },
    { prop: 'defaultOpen', desc: '默认是否打开', type: 'boolean', default: 'false' },
    { prop: 'open', desc: '是否打开（受控）', type: 'boolean', default: '-' },
    { prop: 'onOpenChange', desc: '打开状态变化回调', type: 'function(open)', default: '-' },
    { prop: 'onConfirm', desc: '点击确认；返回 Promise 时展示加载态并在完成后关闭', type: '() => void | Promise<void>', default: '-' },
    { prop: 'onCancel', desc: '点击取消回调', type: '() => void', default: '-' }
  ]
};

export default popconfirmDemo;
