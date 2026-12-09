import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MTable from './MTable';
import type { RowAction, TableColumn } from './types';

interface TaskRecord {
  key: string;
  name: string;
  owner: string;
  status: string;
  updatedAt: string;
}

const columns: TableColumn<TaskRecord>[] = [
  { title: '任务名称', dataIndex: 'name', key: 'name' },
  { title: '负责人', dataIndex: 'owner', key: 'owner' },
  {
    title: '状态',
    dataIndex: 'status',
    key: 'status',
    render: (value: string) => (
      <span style={{ color: value === '进行中' ? '#1677ff' : '#16a34a' }}>{value}</span>
    )
  },
  { title: '更新时间', dataIndex: 'updatedAt', key: 'updatedAt' }
];

const dataSource: TaskRecord[] = [
  { key: '1', name: '组件文档整理', owner: '林一', status: '进行中', updatedAt: '10:24' },
  { key: '2', name: '移动端适配评审', owner: '陈晨', status: '已完成', updatedAt: '09:10' },
  { key: '3', name: '发布 v1.0.3', owner: '周舟', status: '已完成', updatedAt: '昨天' }
];

const pagedDataSource: TaskRecord[] = Array.from({ length: 9 }).map((_, index) => ({
  key: `p${index}`,
  name: `任务 ${index + 1}`,
  owner: `成员 ${(index % 3) + 1}`,
  status: index % 2 === 0 ? '进行中' : '已完成',
  updatedAt: `第 ${index + 1} 天`
}));

const rowActions: RowAction<TaskRecord>[] = [
  { key: 'detail', label: '查看详情', onClick: (record) => console.log('查看详情', record) },
  { key: 'done', label: '标记完成', danger: true, onClick: (record) => console.log('标记完成', record) }
];

const DragMTableDemo = () => {
  const [tableData, setTableData] = useState<TaskRecord[]>(dataSource);
  const [cardData, setCardData] = useState<TaskRecord[]>(dataSource);

  return (
    <div className="mdemo-stack">
      <div className="mdemo-tip">表格模式：拖动左侧手柄排序</div>
      <MTable
        columns={columns}
        dataSource={tableData}
        draggable
        onDragEnd={(_from, _to, newData) => setTableData(newData)}
      />
      <div className="mdemo-tip">卡片模式：拖动右上角手柄排序</div>
      <MTable
        mode="card"
        columns={columns}
        dataSource={cardData}
        draggable
        onDragEnd={(_from, _to, newData) => setCardData(newData)}
      />
    </div>
  );
};

const mTableDemo: DemoConfig = {
  intro:
    '移动端表格默认以传统表格展示，列多时可横向滚动并吸附首列；通过 mode="card" 可切换为卡片列表。支持行操作、加载态、空状态和分页，分页与 MList、MPagination 共用统一逻辑。',
  demos: [
    {
      title: '基础表格（默认）',
      desc: '默认表格模式按 columns 渲染表头和数据行；窄屏下横向滚动，首列保持可见。',
      code: `const columns = [
  { title: '任务名称', dataIndex: 'name', key: 'name' },
  { title: '负责人', dataIndex: 'owner', key: 'owner' },
  {
    title: '状态',
    dataIndex: 'status',
    key: 'status',
    render: (value: string) => <span>{value}</span>
  },
  { title: '更新时间', dataIndex: 'updatedAt', key: 'updatedAt' }
];

<MTable columns={columns} dataSource={data} />`,
      render: (
        <div className="mdemo-stack">
          <MTable columns={columns} dataSource={dataSource} />
          <div className="mdemo-tip">左右滑动表格查看其余列，首列会吸附在左侧</div>
        </div>
      )
    },
    {
      title: '卡片列表',
      desc: 'mode="card" 时首列作为卡片标题，其余列以字段形式展示；status 列通过 render 自定义内容。',
      code: `<MTable mode="card" columns={columns} dataSource={data} />`,
      render: (
        <div className="mdemo-stack">
          <MTable mode="card" columns={columns} dataSource={dataSource} />
        </div>
      )
    },
    {
      title: '行操作',
      desc: '表格模式渲染为触控友好的操作列，卡片模式通过 rowActions 左滑露出。',
      code: `const actions = [
  { key: 'detail', label: '查看详情', onClick: record => console.log('查看详情', record) },
  { key: 'done', label: '标记完成', danger: true, onClick: record => console.log('标记完成', record) }
];

<MTable columns={columns} dataSource={data} rowActions={actions} />
<MTable mode="card" columns={columns} dataSource={data} rowActions={actions} />`,
      render: (
        <div className="mdemo-stack">
          <div className="mdemo-tip">表格模式：点击操作列按钮</div>
          <MTable columns={columns} dataSource={dataSource} rowActions={rowActions} />
          <div className="mdemo-tip">卡片模式：左滑卡片查看操作项</div>
          <MTable mode="card" columns={columns} dataSource={dataSource} rowActions={rowActions} />
        </div>
      )
    },
    {
      title: '拖拽排序',
      desc: '开启 draggable 后，表格模式在首列前增加拖拽列，卡片模式在右上角显示手柄，拖动即可调整行顺序。',
      code: `const [data, setData] = useState(tableData);

<MTable
  columns={columns}
  dataSource={data}
  draggable
  onDragEnd={(from, to, newData) => setData(newData)}
/>
<MTable mode="card" columns={columns} dataSource={data} draggable onDragEnd={onDragEnd} />`,
      render: <DragMTableDemo />
    },
    {
      title: '分页',
      desc: 'pagination 配置每页条数，默认表格模式同样复用 MPagination；demo 中传 inline 以适配手机预览容器。',
      code: `<MTable
  columns={columns}
  dataSource={data}
  pagination={{ pageSize: 3 }}
  inline
/>`,
      render: (
        <div className="mdemo-stack">
          <MTable
            columns={columns}
            dataSource={pagedDataSource}
            pagination={{ pageSize: 3 }}
            inline
          />
          <div className="mdemo-tip">点击底部页码切换数据</div>
        </div>
      )
    }
  ],
  api: [
    { prop: 'mode', desc: '渲染形态：table 为传统表格，card 为卡片列表', type: "'table' | 'card'", default: "'table'" },
    { prop: 'columns', desc: '列配置；表格模式逐列渲染，卡片模式首列作为标题', type: 'TableColumn[]', default: '-' },
    { prop: 'dataSource', desc: '表格数据', type: 'TableRecord[]', default: '-' },
    { prop: 'rowKey', desc: '自定义 row key 字段', type: 'string', default: 'key' },
    { prop: 'divided', desc: '是否显示分隔线', type: 'boolean', default: 'true' },
    { prop: 'loading', desc: '是否显示加载骨架', type: 'boolean', default: 'false' },
    { prop: 'locale', desc: '空状态文案配置', type: '{ emptyText }', default: '-' },
    { prop: 'rowActions', desc: '行操作：表格模式渲染为操作列，卡片模式左滑后展示', type: 'RowAction[]', default: '-' },
    { prop: 'renderCard', desc: '卡片模式下自定义整张卡片渲染', type: '(record, index) => ReactNode', default: '-' },
    { prop: 'pagination', desc: '分页配置，false 表示不分页', type: 'boolean | TablePaginationConfig', default: 'false' },
    { prop: 'draggable', desc: '是否开启行拖拽排序', type: 'boolean', default: 'false' },
    { prop: 'onDragEnd', desc: '拖拽排序完成回调，返回重排后的完整数据', type: '(from, to, newData) => void', default: '-' },
    { prop: 'inline', desc: '分页弹层内联渲染，用于手机预览容器', type: 'boolean', default: 'false' },
  ]
};

export default mTableDemo;
