import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Button from '../Button/Button';
import Divider from '../Divider/Divider';
import Space from './Space';

const boxStyle = (height: number) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 80,
  height,
  borderRadius: 8,
  background: '#eef2f7',
  color: '#595959',
  fontSize: 14
});

const spaceDemo: DemoConfig = {
  intro:
    '间距组件用于控制一组元素之间的间距，支持水平/垂直排列、预设或自定义间距、自动换行、分隔符与对齐方式。',
  demos: [
    {
      title: '基础用法',
      desc: '默认水平排列，相邻元素之间使用 8px 间距。',
      code: `<Space>
  <Button>新建</Button>
  <Button>编辑</Button>
  <Button>删除</Button>
</Space>`,
      render: (
        <Space>
          <Button>新建</Button>
          <Button>编辑</Button>
          <Button>删除</Button>
        </Space>
      )
    },
    {
      title: '间距尺寸',
      desc: 'size 支持 small、middle、large 预设值，也可直接传入数字自定义间距。',
      code: `<Space size="small">...</Space>
<Space size="middle">...</Space>
<Space size="large">...</Space>
<Space size={32}>...</Space>`,
      render: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Space size="small">
            <Button>按钮</Button>
            <Button>按钮</Button>
            <Button>按钮</Button>
          </Space>
          <Space size="middle">
            <Button>按钮</Button>
            <Button>按钮</Button>
            <Button>按钮</Button>
          </Space>
          <Space size="large">
            <Button>按钮</Button>
            <Button>按钮</Button>
            <Button>按钮</Button>
          </Space>
          <Space size={32}>
            <Button>按钮</Button>
            <Button>按钮</Button>
            <Button>按钮</Button>
          </Space>
        </div>
      )
    },
    {
      title: '垂直排列',
      desc: 'direction="vertical" 时元素从上到下排列。',
      code: `<Space direction="vertical" size="middle">
  <Button block>保存</Button>
  <Button block>保存并发布</Button>
  <Button block>取消</Button>
</Space>`,
      render: (
        <Space direction="vertical" size="middle">
          <Button block>保存</Button>
          <Button block>保存并发布</Button>
          <Button block>取消</Button>
        </Space>
      )
    },
    {
      title: '自动换行',
      desc: '设置 wrap 后空间不足时自动换行，行间距与列间距保持一致。',
      code: `<div style={{ width: 320 }}>
  <Space wrap>
    {Array.from({ length: 10 }, (_, i) => (
      <Button key={i}>标签 {i + 1}</Button>
    ))}
  </Space>
</div>`,
      render: (
        <div style={{ width: 320, padding: 12, border: '1px dashed #d9d9d9', borderRadius: 8 }}>
          <Space wrap>
            {Array.from({ length: 10 }, (_, i) => (
              <Button key={i}>标签 {i + 1}</Button>
            ))}
          </Space>
        </div>
      )
    },
    {
      title: '分隔符',
      desc: 'split 为相邻元素之间插入分隔符，常配合垂直分割线使用。',
      code: `<Space split={<Divider type="vertical" />}>
  <span>编辑</span>
  <span>复制</span>
  <span>删除</span>
</Space>`,
      render: (
        <Space split={<Divider type="vertical" />}>
          <span>编辑</span>
          <span>复制</span>
          <span>删除</span>
        </Space>
      )
    },
    {
      title: '对齐方式',
      desc: 'align 控制交叉轴对齐，不同高度的元素可分别顶部、居中、底部或基线对齐。',
      code: `<Space align="start">...</Space>
<Space align="center">...</Space>
<Space align="end">...</Space>`,
      render: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Space align="start">
            <div style={boxStyle(56)}>56px</div>
            <div style={boxStyle(32)}>32px</div>
            <div style={boxStyle(44)}>44px</div>
          </Space>
          <Space align="center">
            <div style={boxStyle(56)}>56px</div>
            <div style={boxStyle(32)}>32px</div>
            <div style={boxStyle(44)}>44px</div>
          </Space>
          <Space align="end">
            <div style={boxStyle(56)}>56px</div>
            <div style={boxStyle(32)}>32px</div>
            <div style={boxStyle(44)}>44px</div>
          </Space>
        </div>
      )
    }
  ],
  api: [
    { prop: 'direction', desc: '排列方向', type: "'horizontal' | 'vertical'", default: "'horizontal'" },
    { prop: 'size', desc: '间距，支持预设值与数字（px）', type: "'small' | 'middle' | 'large' | number", default: "'small'" },
    { prop: 'align', desc: '交叉轴对齐方式', type: "'start' | 'end' | 'center' | 'baseline'", default: '-' },
    { prop: 'wrap', desc: '是否自动换行，仅水平方向生效', type: 'boolean', default: 'false' },
    { prop: 'split', desc: '相邻元素之间的分隔符', type: 'ReactNode', default: '-' },
    { prop: 'children', desc: '需要控制间距的元素', type: 'ReactNode', default: '-' }
  ]
};

export default spaceDemo;
