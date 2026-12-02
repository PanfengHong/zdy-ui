/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Icon from '../../shared/Icon/Icon';
import MActionBar from './MActionBar';
import type { MActionBarIconAction } from './types';

const actionIcons = {
  service: <Icon type="message" size={22} />,
  cart: <Icon type="cart" size={22} />,
  shop: <Icon type="shop" size={22} />,
  favorite: <Icon type="star" size={22} />,
  order: <Icon type="package" size={22} />,
  settings: <Icon type="settings" size={22} />,
};

const baseIcons: MActionBarIconAction[] = [
  { key: 'service', icon: actionIcons.service, label: '客服' },
  { key: 'cart', icon: actionIcons.cart, label: '购物车' },
  { key: 'shop', icon: actionIcons.shop, label: '店铺' },
];

const badgeIcons: MActionBarIconAction[] = [
  { key: 'service', icon: actionIcons.service, label: '客服', dot: true },
  { key: 'cart', icon: actionIcons.cart, label: '购物车', badge: 5 },
  { key: 'shop', icon: actionIcons.shop, label: '店铺', badge: 12 },
];

const colorIcons: MActionBarIconAction[] = [
  { key: 'service', icon: <Icon type="message" size={22} />, label: '客服', color: 'var(--zdy-color-error)' },
  { key: 'cart', icon: <Icon type="cart" size={22} />, label: '购物车' },
  { key: 'favorite', icon: <Icon type="star" size={22} />, label: '已收藏', color: 'var(--zdy-color-warning)' },
];

const overflowIcons: MActionBarIconAction[] = [
  { key: 'service', icon: actionIcons.service, label: '客服' },
  { key: 'cart', icon: actionIcons.cart, label: '购物车', badge: 5 },
  { key: 'shop', icon: actionIcons.shop, label: '店铺' },
  { key: 'favorite', icon: actionIcons.favorite, label: '收藏' },
  { key: 'order', icon: actionIcons.order, label: '订单' },
  { key: 'settings', icon: actionIcons.settings, label: '设置' },
];

const buyAction = {
  key: 'buy',
  label: '立即购买',
  type: 'primary' as const,
};

const BadgeDemo = () => {
  const [lastAction, setLastAction] = useState('-');

  return (
    <div className="mdemo-stack">
      <MActionBar
        iconActions={badgeIcons}
        actions={[
          { key: 'add-cart', label: '加入购物车', type: 'warning' },
          buyAction,
        ]}
        onAction={setLastAction}
      />
      <div className="mdemo-tip">最近操作：{lastAction}</div>
    </div>
  );
};

const OverflowDemo = () => {
  const [lastAction, setLastAction] = useState('-');

  return (
    <div className="mdemo-stack">
      <MActionBar
        iconActions={overflowIcons}
        maxIconActions={3}
        actions={[buyAction]}
        sheetInline
        onAction={setLastAction}
      />
      <div className="mdemo-tip">最近操作：{lastAction}，点击左侧“更多”查看其余操作</div>
    </div>
  );
};

const mActionBarDemo: DemoConfig = {
  intro:
    'MActionBar 是移动端底部操作栏，采用图标在上、文案在下的操作入口与系统 MButton 主按钮；主按钮沿用系统类型与大圆角，适合商品详情、弹窗 footer、操作面板等需要突出主操作的场景。',
  demos: [
    {
      title: '基础用法',
      desc: 'iconActions 渲染线性图标与文案，actions 渲染系统 MButton 主按钮；单个主按钮自动铺满剩余宽度。',
      code: `<MActionBar
  iconActions={[
    { key: 'service', icon: <Icon type="message" size={22} />, label: '客服' },
    { key: 'cart', icon: <Icon type="cart" size={22} />, label: '购物车' },
    { key: 'shop', icon: <Icon type="shop" size={22} />, label: '店铺' }
  ]}
  actions={[
    { key: 'buy', label: '立即购买', type: 'primary' }
  ]}
/>`,
      render: (
        <div className="mdemo-stack">
          <MActionBar iconActions={baseIcons} actions={[buyAction]} />
          <div className="mdemo-tip">点击图标或主按钮均可触发操作</div>
        </div>
      ),
    },
    {
      title: '徽标提示',
      desc: '图标项支持红点与数字角标；主按钮使用系统 warning、primary 类型与大圆角，两个按钮紧密拼接。',
      code: `<MActionBar
  iconActions={[
    { key: 'service', icon: <Icon type="message" size={22} />, label: '客服', dot: true },
    { key: 'cart', icon: <Icon type="cart" size={22} />, label: '购物车', badge: 5 },
    { key: 'shop', icon: <Icon type="shop" size={22} />, label: '店铺', badge: 12 }
  ]}
  actions={[
    { key: 'add-cart', label: '加入购物车', type: 'warning' },
    { key: 'buy', label: '立即购买', type: 'primary' }
  ]}
  onAction={key => console.log(key)}
/>`,
      render: <BadgeDemo />,
    },
    {
      title: '自定义图标颜色',
      desc: '通过 color 单独设置线性图标颜色，文案仍保持次级文字色；常用于强调收藏、选中或品牌色。',
      code: `<MActionBar
  iconActions={[
    { key: 'service', icon: <Icon type="message" size={22} />, label: '客服', color: 'var(--zdy-color-error)' },
    { key: 'cart', icon: <Icon type="cart" size={22} />, label: '购物车' },
    { key: 'favorite', icon: <Icon type="star" size={22} />, label: '已收藏', color: 'var(--zdy-color-warning)' }
  ]}
  actions={[
    { key: 'add-cart', label: '加入购物车', type: 'warning' },
    { key: 'buy', label: '立即购买', type: 'primary' }
  ]}
/>`,
      render: (
        <div className="mdemo-stack">
          <MActionBar
            iconActions={colorIcons}
            actions={[
              { key: 'add-cart', label: '加入购物车', type: 'warning' },
              buyAction,
            ]}
          />
          <div className="mdemo-tip">color 只影响图标，不影响下方文案</div>
        </div>
      ),
    },
    {
      title: '更多操作',
      desc: '超过 maxIconActions（含“更多”本身）时，最左侧显示“更多”；点击后从底部弹出 MActionSheetGrid 宫格面板，剩余 action 在面板中操作。',
      code: `<MActionBar
  iconActions={[
    { key: 'service', icon: <Icon type="message" size={22} />, label: '客服' },
    { key: 'cart', icon: <Icon type="cart" size={22} />, label: '购物车' },
    { key: 'shop', icon: <Icon type="shop" size={22} />, label: '店铺' },
    { key: 'favorite', icon: <Icon type="star" size={22} />, label: '收藏' },
    { key: 'order', icon: <Icon type="package" size={22} />, label: '订单' }
  ]}
  maxIconActions={3}
  actions={[{ key: 'buy', label: '立即购买', type: 'primary' }]}
  sheetInline
/>`,
      render: <OverflowDemo />,
    },
  ],
  api: [
    { prop: 'iconActions', desc: '图标操作项', type: 'MActionBarIconAction[]', default: '[]' },
    { prop: 'maxIconActions', desc: '最多直接显示的图标操作数量，包含“更多”本身', type: 'number', default: '3' },
    { prop: 'actions', desc: '主要操作按钮，使用系统 MButton', type: 'MActionBarAction[]', default: '[]' },
    { prop: 'onAction', desc: '任意操作触发后的统一回调', type: '(key: string) => void', default: '-' },
    { prop: 'fixed', desc: '是否固定在视口底部', type: 'boolean', default: 'false' },
    { prop: 'safeArea', desc: '是否适配底部安全区', type: 'boolean', default: 'true' },
    { prop: 'divider', desc: '是否显示图标区与按钮区之间的分隔线', type: 'boolean', default: 'false' },
    { prop: 'sheetInline', desc: '更多操作面板是否内联渲染（文档预览场景）', type: 'boolean', default: 'false' },
    { prop: 'key', desc: '操作项唯一标识', type: 'string', default: '-' },
    { prop: 'icon', desc: '线性图标内容，推荐使用 Icon 组件', type: 'ReactNode', default: '-' },
    { prop: 'label', desc: '图标下方文案 / 按钮文案', type: 'string | ReactNode', default: '-' },
    { prop: 'badge', desc: '图标项数字角标', type: 'string | number', default: '-' },
    { prop: 'dot', desc: '图标项是否显示小红点', type: 'boolean', default: 'false' },
    { prop: 'color', desc: '图标项自定义颜色', type: 'string', default: '-' },
    { prop: 'type', desc: '主操作按钮类型，与系统 MButton 一致', type: "'primary' | 'default' | 'success' | 'info' | 'warning' | 'danger' | 'error' | 'text' | 'link'", default: "'default'" },
    { prop: 'disabled', desc: '是否禁用操作项', type: 'boolean', default: 'false' },
    { prop: 'loading', desc: '主操作按钮是否显示加载态', type: 'boolean', default: 'false' },
    { prop: 'onClick', desc: '单项点击回调', type: '() => void', default: '-' },
    { prop: 'className', desc: '自定义类名', type: 'string', default: '-' },
    { prop: 'style', desc: '自定义样式', type: 'CSSProperties', default: '-' },
  ],
};

export default mActionBarDemo;
