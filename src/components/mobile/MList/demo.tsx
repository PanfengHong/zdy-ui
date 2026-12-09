import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MList from './MList';
import type { ListItemProps } from './types';

const baseData = [
  {
    key: '1',
    title: '订单支付成功',
    description: '订单 #20260101 已完成支付，等待商家发货。',
    avatar: (
      <span style={{ color: '#1677ff', fontSize: 16, fontWeight: 600 }}>单</span>
    ),
    extra: '10:24'
  },
  {
    key: '2',
    title: '新的系统消息',
    description: '组件库 v1.0.3 已发布，新增多个移动端组件。',
    avatar: (
      <span style={{ color: '#52c41a', fontSize: 16, fontWeight: 600 }}>系</span>
    ),
    extra: '09:10'
  },
  {
    key: '3',
    title: '优惠券即将到期',
    description: '您有 1 张满 100 减 20 的优惠券将在 3 天后过期。',
    avatar: (
      <span style={{ color: '#faad14', fontSize: 16, fontWeight: 600 }}>惠</span>
    ),
    extra: '昨天'
  }
];

const actionData = baseData.map(item => ({
  ...item,
  content: '点击查看订单详情，或标记为已读以减少未读数量。',
  actions: ['查看详情', '标记已读']
}));

const pagedData = Array.from({ length: 9 }).map((_, index) => ({
  key: `p${index}`,
  title: `任务 ${index + 1}`,
  description: `这是第 ${index + 1} 条任务记录，点击分页按钮查看更多。`,
  extra: `第 ${index + 1} 页`
}));

const DragMListDemo = () => {
  const [data, setData] = useState<ListItemProps[]>(baseData);
  return (
    <div className="mdemo-stack">
      <MList
        dataSource={data}
        draggable
        onDragEnd={(_from, _to, newData) => setData(newData)}
      />
      <div className="mdemo-tip">长按左侧手柄拖动排序</div>
    </div>
  );
};

const PullRefreshListDemo = () => {
  const [data, setData] = useState<ListItemProps[]>(baseData);
  const handleRefresh = () =>
    new Promise<void>(resolve => {
      setTimeout(() => {
        setData(prev => [
          {
            key: `refresh-${Date.now()}`,
            title: `新消息 ${prev.length + 1}`,
            description: '下拉刷新后获取到的最新消息。',
            extra: '刚刚'
          },
          ...prev
        ]);
        resolve();
      }, 1200);
    });

  return (
    <div className="mdemo-stack">
      <div className="mdemo-scroll-box">
        <MList
          dataSource={data}
          pullToRefresh={{ onRefresh: handleRefresh }}
        />
      </div>
      <div className="mdemo-tip">在列表顶部向下拖动，松开后触发刷新</div>
    </div>
  );
};

const LOAD_MORE_PAGE_SIZE = 6;
const LOAD_MORE_TOTAL = 18;

const createLoadMoreData = (start: number, count: number): ListItemProps[] =>
  Array.from({ length: count }).map((_, index) => ({
    key: `load-${start + index}`,
    title: `任务 ${start + index + 1}`,
    description: `上拉加载的第 ${start + index + 1} 条任务记录。`,
    avatar: (
      <span style={{ color: '#1677ff', fontSize: 16, fontWeight: 600 }}>
        {start + index + 1}
      </span>
    ),
    extra: '待处理'
  }));

const LoadMoreListDemo = () => {
  const [data, setData] = useState<ListItemProps[]>(() =>
    createLoadMoreData(0, LOAD_MORE_PAGE_SIZE)
  );
  const handleLoadMore = () =>
    new Promise<void>(resolve => {
      setTimeout(() => {
        setData(prev => [
          ...prev,
          ...createLoadMoreData(prev.length, LOAD_MORE_PAGE_SIZE)
        ]);
        resolve();
      }, 900);
    });

  return (
    <div className="mdemo-stack">
      <div className="mdemo-scroll-box">
        <MList
          dataSource={data}
          loadMore={{
            onLoadMore: handleLoadMore,
            hasMore: data.length < LOAD_MORE_TOTAL
          }}
        />
      </div>
      <div className="mdemo-tip">滚动到底部自动加载，最多 {LOAD_MORE_TOTAL} 条</div>
    </div>
  );
};

const mListDemo: DemoConfig = {
  intro:
    '移动端列表用于展示结构化数据，支持头像、标题、描述、扩展信息与操作区，并提供加载态、空状态、分页、下拉刷新与上拉加载。分页复用 MPagination 的简洁模式，与 MTable 共用统一分页逻辑。',
  demos: [
    {
      title: '基础列表',
      desc: '通过 dataSource 传入数据，使用 header 添加列表标题。',
      code: `<MList
  header="消息中心"
  dataSource={data}
/>`,
      render: (
        <div className="mdemo-stack">
          <MList header="消息中心" dataSource={baseData} />
        </div>
      )
    },
    {
      title: '拖拽排序',
      desc: '开启 draggable 后每项左侧出现手柄，长按手柄拖动即可调整顺序，松手时平滑落位。',
      code: `const [data, setData] = useState(listData);

<MList
  dataSource={data}
  draggable
  onDragEnd={(from, to, newData) => setData(newData)}
/>`,
      render: <DragMListDemo />
    },
    {
      title: '下拉刷新',
      desc: '传入 pullToRefresh 后，在列表顶部向下拖动即可触发刷新，刷新完成前保持加载态。',
      code: `const [data, setData] = useState(listData);

<MList
  dataSource={data}
  pullToRefresh={{ onRefresh: handleRefresh }}
/>`,
      render: <PullRefreshListDemo />
    },
    {
      title: '上拉加载',
      desc: '传入 loadMore 后，滚动接近底部自动触发加载，hasMore 为 false 时展示没有更多了。',
      code: `const [data, setData] = useState(listData);

<MList
  dataSource={data}
  loadMore={{ onLoadMore: handleLoadMore, hasMore }}
/>`,
      render: <LoadMoreListDemo />
    },
    {
      title: '垂直布局与操作区',
      desc: 'itemLayout="vertical" 将头像与内容纵向排列，actions 渲染为触控友好的操作项。',
      code: `<MList
  itemLayout="vertical"
  dataSource={data}
/>`,
      render: (
        <div className="mdemo-stack">
          <MList itemLayout="vertical" dataSource={actionData} />
        </div>
      )
    },
    {
      title: '分页',
      desc: 'pagination 配置每页条数，列表底部通过 MPagination 简洁模式渲染上一页 / 下一页按钮。',
      code: `<MList
  dataSource={data}
  pagination={{ pageSize: 3 }}
/>`,
      render: (
        <div className="mdemo-stack">
          <MList dataSource={pagedData} pagination={{ pageSize: 3 }} />
          <div className="mdemo-tip">点击底部按钮切换分页数据</div>
        </div>
      )
    }
  ],
  api: [
    { prop: 'header', desc: '列表头部', type: 'ReactNode', default: '-' },
    { prop: 'footer', desc: '列表底部', type: 'ReactNode', default: '-' },
    { prop: 'loading', desc: '是否显示加载骨架', type: 'boolean', default: 'false' },
    { prop: 'itemLayout', desc: '列表项布局', type: "'horizontal' | 'vertical'", default: "'horizontal'" },
    { prop: 'divided', desc: '是否显示分隔线', type: 'boolean', default: 'true' },
    { prop: 'dataSource', desc: '列表数据', type: 'ListItemProps[]', default: '-' },
    { prop: 'renderItem', desc: '自定义列表项渲染', type: '(item, index) => ReactNode', default: '-' },
    { prop: 'draggable', desc: '是否开启拖拽排序', type: 'boolean', default: 'false' },
    { prop: 'onDragEnd', desc: '拖拽排序完成回调，返回重排后的完整数据', type: '(from, to, newData) => void', default: '-' },
    { prop: 'pagination', desc: '分页配置，false 表示不分页；由 MPagination 简洁模式渲染', type: 'false | ListPaginationConfig', default: 'false' },
    { prop: 'pullToRefresh', desc: '下拉刷新配置，false / 不传表示关闭', type: 'false | MListPullToRefreshConfig', default: 'false' },
    { prop: 'loadMore', desc: '上拉加载配置，false / 不传表示关闭；开启后不渲染分页', type: 'false | MListLoadMoreConfig', default: 'false' },
    { prop: 'locale', desc: '空状态与刷新/加载文案配置', type: '{ emptyText, pullDownText, releaseText, refreshingText, loadMoreText, loadingText, noMoreText }', default: '-' },
    { prop: 'children', desc: '自定义列表内容，优先于 dataSource', type: 'ReactNode', default: '-' },
  ]
};

export default mListDemo;
