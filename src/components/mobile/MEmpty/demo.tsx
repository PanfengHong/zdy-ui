import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MButton from '../MButton/MButton';
import MEmpty from './MEmpty';

const mEmptyDemo: DemoConfig = {
  intro:
    '移动端空状态使用与列表、表格一致的轻量插画，提供标题、描述和底部操作区；操作按钮按移动端触控尺寸铺满可用宽度。',
  demos: [
    {
      title: '基础用法',
      desc: '默认展示移动端插画和“暂无数据”描述，适用于列表、详情页等内容为空的场景。',
      code: `<MEmpty />`,
      render: <MEmpty />
    },
    {
      title: '自定义标题、描述与插画',
      desc: 'title 作为主文案，description 作为次级说明；image 可传 ReactNode 并设置 imageStyle。',
      code: `const inboxImage = <div style={{ fontSize: 64, lineHeight: 1 }}>📭</div>;

<MEmpty
  image={inboxImage}
  title="暂无消息"
  description="有新消息时会显示在这里"
  imageStyle={{ marginBottom: 12 }}
/>`,
      render: (
        <MEmpty
          image={<div style={{ fontSize: 64, lineHeight: 1 }}>📭</div>}
          title="暂无消息"
          description="有新消息时会显示在这里"
          imageStyle={{ marginBottom: 12 }}
        />
      )
    },
    {
      title: '纯文字与操作按钮',
      desc: 'image={false} 隐藏插画；children 作为底部操作区，按钮宽度铺满且高度不小于 44px。',
      code: `<MEmpty image={false} title="还没有任何项目" description="创建第一个项目开始使用">
  <MButton type="primary">立即创建</MButton>
  <MButton>查看文档</MButton>
</MEmpty>`,
      render: (
        <MEmpty
          image={false}
          title="还没有任何项目"
          description="创建第一个项目开始使用"
        >
          <MButton type="primary">立即创建</MButton>
          <MButton>查看文档</MButton>
        </MEmpty>
      )
    }
  ],
  api: [
    {
      prop: 'image',
      desc: '自定义插画：字符串作为图片地址，false 不显示，ReactNode 直接渲染',
      type: 'string | ReactNode | false',
      default: '内置 64×41 插画'
    },
    { prop: 'imageStyle', desc: '插画自定义样式', type: 'CSSProperties', default: '-' },
    { prop: 'title', desc: '主文案，移动端空状态标题', type: 'ReactNode', default: '-' },
    {
      prop: 'description',
      desc: '次级说明，传 null 不渲染',
      type: 'ReactNode',
      default: "'暂无数据'"
    },
    { prop: 'children', desc: '底部操作区，通常放 MButton', type: 'ReactNode', default: '-' },
    { prop: 'className', desc: '自定义类名', type: 'string', default: '-' },
    { prop: 'style', desc: '自定义样式', type: 'CSSProperties', default: '-' }
  ]
};

export default mEmptyDemo;
