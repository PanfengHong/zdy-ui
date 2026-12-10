/* eslint-disable react-refresh/only-export-components */
import type { CSSProperties } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Statistic from './Statistic';
import Icon from '../Icon/Icon';

const gridStyle: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  gap: '16px',
};

const BasicStatisticDemo = () => (
  <div style={gridStyle}>
    <Statistic
      title="总用户数"
      value={12846}
      icon={<Icon type="users" size={22} />}
      iconVariant="primary"
      trend="up"
      trendValue="12.5%"
      trendLabel="较上周"
    />
    <Statistic
      title="今日订单"
      value={1024}
      icon={<Icon type="package" size={22} />}
      iconVariant="success"
      trend="up"
      trendValue="8.2%"
      trendLabel="较上周"
    />
    <Statistic
      title="本月销售额"
      value={328560}
      prefix="¥"
      icon={<Icon type="heart" size={22} />}
      iconVariant="warning"
      trend="up"
      trendValue="15.4%"
      trendLabel="较上周"
    />
    <Statistic
      title="待处理工单"
      value={23}
      icon={<Icon type="circle-exclamation-point" size={22} />}
      iconVariant="danger"
      trend="down"
      trendValue="4.1%"
      trendLabel="较上周"
    />
  </div>
);

const FormatStatisticDemo = () => (
  <div style={gridStyle}>
    <Statistic title="账户余额" value={112893.456} precision={2} prefix="¥" />
    <Statistic
      title="任务完成率"
      value={0.928}
      formatter={(value) => `${(Number(value) * 100).toFixed(1)}%`}
      trend="up"
      trendValue="2.3%"
      trendLabel="较上月"
    />
    <Statistic
      title="欧式格式"
      value={1234567.89}
      precision={2}
      groupSeparator=" "
      decimalSeparator=","
    />
  </div>
);

const StateStatisticDemo = () => (
  <div style={gridStyle}>
    <Statistic
      title="加载中的数据"
      value={0}
      loading
      icon={<Icon type="package" size={22} />}
    />
    <Statistic
      title="自定义趋势颜色"
      value={-12.4}
      precision={1}
      suffix="%"
      trend="down"
      trendValue="12.4%"
      trendLabel="较上周"
      trendColor="var(--zdy-color-primary)"
    />
    <Statistic
      title="同比增长"
      value={23.8}
      precision={1}
      suffix="%"
      trend="up"
      trendValue="23.8%"
      trendLabel="较去年同期"
      valueStyle={{ color: 'var(--zdy-color-success)' }}
    />
  </div>
);

const statisticDemo: DemoConfig = {
  demos: [
    {
      title: '基础卡片',
      desc: '中后台数据卡片：左侧图标、标题、数值与趋势。iconVariant 控制图标底色，trend 自动匹配箭头与颜色。',
      code: `<Statistic
  title="总用户数"
  value={12846}
  icon={<Icon type="users" />}
  iconVariant="primary"
  trend="up"
  trendValue="12.5%"
  trendLabel="较上周"
/>`,
      render: <BasicStatisticDemo />,
    },
    {
      title: '数值格式',
      desc: '支持 precision、千分位/小数点符号替换与 formatter；不传 icon 时自动省略图标区域。',
      code: `<Statistic title="账户余额" value={112893.456} precision={2} prefix="¥" />
<Statistic
  title="任务完成率"
  value={0.928}
  formatter={(value) => \`\${(Number(value) * 100).toFixed(1)}%\`}
/>
<Statistic
  title="欧式格式"
  value={1234567.89}
  precision={2}
  groupSeparator=" "
  decimalSeparator=","
/>`,
      render: <FormatStatisticDemo />,
    },
    {
      title: '加载与趋势颜色',
      desc: 'loading 显示脉冲占位块；trendColor 可覆盖趋势默认颜色，valueStyle 可覆盖数值颜色。',
      code: `<Statistic title="加载中的数据" value={0} loading />
<Statistic
  title="自定义趋势颜色"
  value={-12.4}
  precision={1}
  suffix="%"
  trend="down"
  trendValue="12.4%"
  trendLabel="较上周"
  trendColor="var(--zdy-color-primary)"
/>`,
      render: <StateStatisticDemo />,
    },
  ],
  api: [
    { prop: 'title', desc: '数值标题', type: 'ReactNode', default: '-' },
    { prop: 'value', desc: '数值', type: 'number | string', default: '0' },
    { prop: 'precision', desc: '小数位数', type: 'number', default: '-' },
    { prop: 'prefix', desc: '前缀内容', type: 'ReactNode', default: '-' },
    { prop: 'suffix', desc: '后缀内容', type: 'ReactNode', default: '-' },
    { prop: 'groupSeparator', desc: '千分位分隔符', type: 'string', default: "','" },
    { prop: 'decimalSeparator', desc: '小数点符号', type: 'string', default: "'.'" },
    { prop: 'formatter', desc: '自定义格式化，优先于精度与分隔符', type: 'function', default: '-' },
    { prop: 'valueStyle', desc: '数值区域样式', type: 'CSSProperties', default: '-' },
    { prop: 'loading', desc: '加载状态', type: 'boolean', default: 'false' },
    { prop: 'icon', desc: '左侧图标', type: 'ReactNode', default: '-' },
    {
      prop: 'iconVariant',
      desc: '图标底色语义',
      type: "'primary' | 'success' | 'warning' | 'danger'",
      default: "'primary'",
    },
    { prop: 'trend', desc: '趋势方向，自动显示箭头与颜色', type: "'up' | 'down'", default: '-' },
    { prop: 'trendValue', desc: '趋势数值', type: 'ReactNode', default: '-' },
    { prop: 'trendLabel', desc: '趋势说明', type: 'ReactNode', default: '-' },
    { prop: 'trendColor', desc: '趋势颜色覆盖', type: 'string', default: '-' },
  ],
};

export default statisticDemo;
