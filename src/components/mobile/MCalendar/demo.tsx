/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';

import type { DemoConfig } from '../../../pages/Components/Demo/types';
import { formatDate } from '../../../utils/picker-utils';
import MCalendar from './MCalendar';

const BasicDemo = () => {
  const [selected, setSelected] = useState<Date | null>(null);

  return (
    <div className="mdemo-stack">
      <MCalendar onSelect={setSelected} />
      <p className="mdemo-tip">当前选择：{selected ? formatDate(selected, 'YYYY-MM-DD') : '未选择'}</p>
    </div>
  );
};

const DisabledDemo = () => {
  const today = new Date();
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  return (
    <div className="mdemo-stack">
      <MCalendar defaultValue={todayStart} disabledDate={date => date < todayStart} />
      <p className="mdemo-tip">今天之前的日期不可选。</p>
    </div>
  );
};

const YearDemo = () => (
  <div className="mdemo-stack">
    <MCalendar defaultMode="year" />
  </div>
);

const mCalendarDemo: DemoConfig = {
  intro:
    '移动端日历用于日期选择与月份浏览，日期格提供 48px 触控高度，支持受控/非受控、禁用日期、自定义单元格与月/年视图切换。',
  demos: [
    {
      title: '基础用法',
      desc: '点击日期选择，点击标题可在月视图和年视图之间切换。',
      code: `const [selected, setSelected] = useState<Date | null>(null);

<MCalendar onSelect={setSelected} />`,
      render: <BasicDemo />
    },
    {
      title: '禁用日期',
      desc: 'disabledDate 返回 true 的日期不可点击。',
      code: `const today = new Date();
const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());

<MCalendar defaultValue={todayStart} disabledDate={date => date < todayStart} />`,
      render: <DisabledDemo />
    },
    {
      title: '年视图',
      desc: 'defaultMode="year" 直接展示月份选择网格。',
      code: `<MCalendar defaultMode="year" />`,
      render: <YearDemo />
    }
  ],
  api: [
    { prop: 'value', desc: '选中日期（受控）', type: 'Date', default: '-' },
    { prop: 'defaultValue', desc: '默认选中日期', type: 'Date', default: '今天' },
    { prop: 'mode', desc: '当前视图（受控）', type: "'month' | 'year'", default: '-' },
    { prop: 'defaultMode', desc: '默认视图', type: "'month' | 'year'", default: "'month'" },
    { prop: 'disabledDate', desc: '判断日期是否禁用', type: 'function(date)', default: '-' },
    { prop: 'dateCellRender', desc: '自定义日期单元格内容', type: 'function(date)', default: '-' },
    { prop: 'monthCellRender', desc: '自定义月份单元格内容', type: 'function(date)', default: '-' },
    { prop: 'headerRender', desc: '自定义头部', type: 'function(date, mode)', default: '-' },
    { prop: 'onChange', desc: '日期变化回调', type: 'function(date, mode)', default: '-' },
    { prop: 'onPanelChange', desc: '视图变化回调', type: 'function(date, mode)', default: '-' },
    { prop: 'onSelect', desc: '日期点击回调', type: 'function(date)', default: '-' },
    { prop: 'className', desc: '自定义类名', type: 'string', default: '-' },
    { prop: 'style', desc: '自定义样式', type: 'CSSProperties', default: '-' }
  ]
};

export default mCalendarDemo;
