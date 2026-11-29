/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MButton from '../MButton/MButton';
import MMenu from './MMenu';

const BasicDemo = () => {
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState('home');

  return (
    <div className="mdemo-stack">
      <MButton type="primary" onClick={() => setVisible(true)}>
        打开侧滑菜单
      </MButton>
      <div className="mdemo-tip">当前选中：{selected}</div>
      <MMenu
        inline
        visible={visible}
        title="功能导航"
        defaultSelectedKeys={[selected]}
        onSelect={setSelected}
        onClose={() => setVisible(false)}
      >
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
    </div>
  );
};

const GroupDemo = () => {
  const [visible, setVisible] = useState(false);
  const [openKeys, setOpenKeys] = useState<string[]>(['goods']);
  const [selected, setSelected] = useState('goods-list');

  return (
    <div className="mdemo-stack">
      <MButton onClick={() => setVisible(true)}>打开分组菜单</MButton>
      <div className="mdemo-tip">
        展开：{openKeys.join('、') || '无'} · 已选：{selected}
      </div>
      <MMenu
        inline
        visible={visible}
        title="业务菜单"
        closeOnSelect={false}
        defaultSelectedKeys={[selected]}
        openKeys={openKeys}
        onOpenChange={setOpenKeys}
        onSelect={setSelected}
        onClose={() => setVisible(false)}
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
    </div>
  );
};

const ControlledDemo = () => {
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState('analytics');

  const handleSelect = (key: string) => {
    setSelected(key);
    setVisible(false);
  };

  return (
    <div className="mdemo-stack">
      <MButton onClick={() => setVisible(true)}>打开右侧菜单</MButton>
      <div className="mdemo-tip">当前页面：{selected}</div>
      <MMenu
        inline
        visible={visible}
        placement="right"
        width={280}
        title="受控菜单"
        maskClosable={false}
        closeOnSelect={false}
        selectedKeys={[selected]}
        onSelect={handleSelect}
        onClose={() => setVisible(false)}
      >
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
    </div>
  );
};

const mMenuDemo: DemoConfig = {
  intro:
    '移动端侧滑菜单，复用 PC Menu 的选中与展开规则，并按小屏触控规范提供 44px 行高、遮罩、ESC 关闭与容器内预览。',
  demos: [
    {
      title: '基础侧滑菜单',
      desc: '默认从左侧滑出，点击菜单项后自动关闭；选中态由组件内部维护。',
      code: `const [visible, setVisible] = useState(false);
const [selected, setSelected] = useState('home');

<MButton type="primary" onClick={() => setVisible(true)}>打开侧滑菜单</MButton>
<MMenu
  inline
  visible={visible}
  title="功能导航"
  defaultSelectedKeys={[selected]}
  onSelect={setSelected}
  onClose={() => setVisible(false)}
>
  <MMenu.Item itemKey="home" icon={<span>🏠</span>}>首页</MMenu.Item>
  <MMenu.Item itemKey="profile" icon={<span>👤</span>}>个人中心</MMenu.Item>
  <MMenu.Item itemKey="settings" icon={<span>⚙️</span>}>系统设置</MMenu.Item>
</MMenu>`,
      render: <BasicDemo />
    },
    {
      title: '分组与展开',
      desc: 'SubMenu 支持展开切换与禁用子项；closeOnSelect=false 时选择后保持抽屉打开。',
      code: `const [visible, setVisible] = useState(false);
const [openKeys, setOpenKeys] = useState(['goods']);

<MMenu
  inline
  visible={visible}
  title="业务菜单"
  closeOnSelect={false}
  defaultOpenKeys={openKeys}
  openKeys={openKeys}
  onOpenChange={setOpenKeys}
  onClose={() => setVisible(false)}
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
      title: '受控与右侧抽屉',
      desc: 'placement 控制滑出方向，selectedKeys 受控，maskClosable=false 时只能由关闭按钮或菜单项关闭。',
      code: `const [visible, setVisible] = useState(false);
const [selected, setSelected] = useState('analytics');

const handleSelect = (key) => {
  setSelected(key);
  setVisible(false);
};

<MMenu
  inline
  visible={visible}
  placement="right"
  width={280}
  title="受控菜单"
  maskClosable={false}
  closeOnSelect={false}
  selectedKeys={[selected]}
  onSelect={handleSelect}
  onClose={() => setVisible(false)}
>
  <MMenu.Item itemKey="analytics" icon={<span>📊</span>}>数据分析</MMenu.Item>
  <MMenu.Item itemKey="export" icon={<span>⬇️</span>}>导出报表</MMenu.Item>
  <MMenu.Item itemKey="clear" icon={<span>🗑️</span>} danger>清空缓存</MMenu.Item>
</MMenu>`,
      render: <ControlledDemo />
    }
  ],
  api: [
    { prop: 'visible', desc: '是否显示（受控）', type: 'boolean', default: '-' },
    { prop: 'defaultVisible', desc: '默认是否显示（非受控）', type: 'boolean', default: 'false' },
    { prop: 'inline', desc: '是否在容器内渲染，用于手机预览', type: 'boolean', default: 'false' },
    { prop: 'placement', desc: '抽屉滑出方向', type: "'left' | 'right'", default: "'left'" },
    { prop: 'title', desc: '菜单标题', type: 'ReactNode', default: '-' },
    { prop: 'width', desc: '抽屉宽度', type: 'number | string', default: '-' },
    { prop: 'maskClosable', desc: '点击遮罩是否关闭', type: 'boolean', default: 'true' },
    { prop: 'closable', desc: '是否显示关闭按钮', type: 'boolean', default: 'true' },
    { prop: 'keyboard', desc: '是否支持 ESC 关闭', type: 'boolean', default: 'true' },
    { prop: 'closeOnSelect', desc: '选中菜单项后是否自动关闭', type: 'boolean', default: 'true' },
    { prop: 'selectedKeys', desc: '当前选中项（受控）', type: 'string[]', default: '-' },
    { prop: 'defaultSelectedKeys', desc: '默认选中项（非受控）', type: 'string[]', default: '[]' },
    { prop: 'openKeys', desc: '当前展开项（受控）', type: 'string[]', default: '-' },
    { prop: 'defaultOpenKeys', desc: '默认展开项（非受控）', type: 'string[]', default: '[]' },
    { prop: 'onSelect', desc: '菜单项选中回调', type: '(key: string) => void', default: '-' },
    { prop: 'onOpenChange', desc: '展开项变化回调', type: '(keys: string[]) => void', default: '-' },
    { prop: 'onClose', desc: '关闭回调', type: '() => void', default: '-' },
    { prop: 'className', desc: '抽屉面板自定义类名', type: 'string', default: '-' },
    { prop: 'style', desc: '抽屉面板自定义样式', type: 'CSSProperties', default: '-' },
    { prop: 'itemKey', desc: 'MMenu.Item / MMenu.SubMenu 的唯一 key', type: 'string', default: '-' },
    { prop: 'icon', desc: '菜单项前置图标', type: 'ReactNode', default: '-' },
    { prop: 'disabled', desc: '菜单项是否禁用', type: 'boolean', default: 'false' },
    { prop: 'danger', desc: 'MMenu.Item 是否为危险项', type: 'boolean', default: 'false' },
    { prop: 'title', desc: 'MMenu.SubMenu 的标题', type: 'ReactNode', default: '-' },
    { prop: 'onClick', desc: 'MMenu.Item 点击回调', type: '() => void', default: '-' }
  ]
};

export default mMenuDemo;
