/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MMenu from './MMenu';

const BasicDemo = () => {
  const [selected, setSelected] = useState('home');

  return (
    <div className="mdemo-stack">
      <MMenu defaultSelectedKeys={[selected]} onSelect={setSelected}>
        <MMenu.Item itemKey="home" icon={<span>🏠</span>}>
          首页
        </MMenu.Item>
        <MMenu.Item itemKey="profile" icon={<span>👤</span>}>
          个人中心
        </MMenu.Item>
        <MMenu.Item itemKey="settings" icon={<span>⚙️</span>}>
          系统设置
        </MMenu.Item>
      </MMenu>
      <div className="mdemo-tip">当前选中：{selected}</div>
    </div>
  );
};

const GroupDemo = () => {
  const [openKeys, setOpenKeys] = useState<string[]>(['goods']);
  const [selected, setSelected] = useState('goods-list');

  return (
    <div className="mdemo-stack">
      <MMenu
        openKeys={openKeys}
        defaultSelectedKeys={[selected]}
        onOpenChange={setOpenKeys}
        onSelect={setSelected}
      >
        <MMenu.SubMenu itemKey="goods" icon={<span>📦</span>} title="商品管理">
          <MMenu.Item itemKey="goods-list">商品列表</MMenu.Item>
          <MMenu.Item itemKey="goods-category">商品分类</MMenu.Item>
          <MMenu.Item itemKey="goods-stock" disabled>
            库存盘点
          </MMenu.Item>
        </MMenu.SubMenu>
        <MMenu.SubMenu itemKey="order" icon={<span>📋</span>} title="订单管理">
          <MMenu.Item itemKey="order-list">订单列表</MMenu.Item>
          <MMenu.Item itemKey="refund">退款管理</MMenu.Item>
        </MMenu.SubMenu>
      </MMenu>
      <div className="mdemo-tip">
        展开：{openKeys.join('、') || '无'} · 已选：{selected}
      </div>
    </div>
  );
};

const ControlledDemo = () => {
  const [selected, setSelected] = useState('analytics');

  return (
    <div className="mdemo-stack">
      <MMenu selectedKeys={[selected]} onSelect={setSelected}>
        <MMenu.Item itemKey="analytics" icon={<span>📊</span>}>
          数据分析
        </MMenu.Item>
        <MMenu.Item itemKey="export" icon={<span>⬇️</span>}>
          导出报表
        </MMenu.Item>
        <MMenu.Item itemKey="clear" icon={<span>🗑️</span>} danger>
          清空缓存
        </MMenu.Item>
      </MMenu>
      <div className="mdemo-tip">当前页面：{selected}</div>
    </div>
  );
};

const mMenuDemo: DemoConfig = {
  intro:
    '移动端菜单只渲染菜单列表，不包含抽屉、遮罩与关闭按钮；选中与展开语义复用 PC Menu，并按小屏触控规范提供 44px 行高。',
  demos: [
    {
      title: '基础菜单',
      desc: '直接渲染菜单列表，选中态由组件内部维护。',
      code: `const [selected, setSelected] = useState('home');

<MMenu defaultSelectedKeys={[selected]} onSelect={setSelected}>
  <MMenu.Item itemKey="home" icon={<span>🏠</span>}>首页</MMenu.Item>
  <MMenu.Item itemKey="profile" icon={<span>👤</span>}>个人中心</MMenu.Item>
  <MMenu.Item itemKey="settings" icon={<span>⚙️</span>}>系统设置</MMenu.Item>
</MMenu>`,
      render: <BasicDemo />
    },
    {
      title: '分组与展开',
      desc: 'SubMenu 支持展开切换与禁用子项，展开状态可受控。',
      code: `const [openKeys, setOpenKeys] = useState(['goods']);
const [selected, setSelected] = useState('goods-list');

<MMenu
  openKeys={openKeys}
  defaultSelectedKeys={[selected]}
  onOpenChange={setOpenKeys}
  onSelect={setSelected}
>
  <MMenu.SubMenu itemKey="goods" icon={<span>📦</span>} title="商品管理">
    <MMenu.Item itemKey="goods-list">商品列表</MMenu.Item>
    <MMenu.Item itemKey="goods-category">商品分类</MMenu.Item>
    <MMenu.Item itemKey="goods-stock" disabled>库存盘点</MMenu.Item>
  </MMenu.SubMenu>
  <MMenu.SubMenu itemKey="order" icon={<span>📋</span>} title="订单管理">
    <MMenu.Item itemKey="order-list">订单列表</MMenu.Item>
  </MMenu.SubMenu>
</MMenu>`,
      render: <GroupDemo />
    },
    {
      title: '受控选中与危险项',
      desc: 'selectedKeys 受控，danger 用于高亮危险操作。',
      code: `const [selected, setSelected] = useState('analytics');

<MMenu selectedKeys={[selected]} onSelect={setSelected}>
  <MMenu.Item itemKey="analytics" icon={<span>📊</span>}>数据分析</MMenu.Item>
  <MMenu.Item itemKey="export" icon={<span>⬇️</span>}>导出报表</MMenu.Item>
  <MMenu.Item itemKey="clear" icon={<span>🗑️</span>} danger>清空缓存</MMenu.Item>
</MMenu>`,
      render: <ControlledDemo />
    }
  ],
  api: [
    { prop: 'selectedKeys', desc: '当前选中项（受控）', type: 'string[]', default: '-' },
    { prop: 'defaultSelectedKeys', desc: '默认选中项（非受控）', type: 'string[]', default: '[]' },
    { prop: 'openKeys', desc: '当前展开项（受控）', type: 'string[]', default: '-' },
    { prop: 'defaultOpenKeys', desc: '默认展开项（非受控）', type: 'string[]', default: '[]' },
    { prop: 'onSelect', desc: '菜单项选中回调', type: '(key: string) => void', default: '-' },
    { prop: 'onOpenChange', desc: '展开项变化回调', type: '(keys: string[]) => void', default: '-' },
    { group: "菜单列表", prop: 'className', desc: '菜单列表自定义类名', type: 'string', default: '-' },
    { group: "菜单列表", prop: 'style', desc: '菜单列表自定义样式', type: 'CSSProperties', default: '-' },
    { group: "MMenu.Item / MMenu.SubMenu", prop: 'itemKey', desc: 'MMenu.Item / MMenu.SubMenu 的唯一 key', type: 'string', default: '-' },
    { group: "MMenu.Item / MMenu.SubMenu", prop: 'icon', desc: '菜单项前置图标', type: 'ReactNode', default: '-' },
    { group: "MMenu.Item / MMenu.SubMenu", prop: 'disabled', desc: '菜单项是否禁用', type: 'boolean', default: 'false' },
    { group: "MMenu.Item / MMenu.SubMenu", prop: 'danger', desc: 'MMenu.Item 是否为危险项', type: 'boolean', default: 'false' },
    { group: "MMenu.Item / MMenu.SubMenu", prop: 'title', desc: 'MMenu.SubMenu 的标题', type: 'ReactNode', default: '-' },
    { group: "MMenu.Item / MMenu.SubMenu", prop: 'onClick', desc: 'MMenu.Item 点击回调', type: '() => void', default: '-' }
  ]
};

export default mMenuDemo;
