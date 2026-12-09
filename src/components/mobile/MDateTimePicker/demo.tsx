/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';

import type { DemoConfig } from '../../../pages/Components/Demo/types';
import type { DateRange } from '../../../types';
import MDateTimePicker from './MDateTimePicker';

const PickerDemo = () => {
  const [date, setDate] = useState<Date | null>(new Date());

  return (
    <div className="mdemo-stack">
      <MDateTimePicker
        inline
        value={date}
        onChange={v => setDate(Array.isArray(v) ? null : v)}
        allowClear
      />
      <p className="mdemo-tip">当前时间：{date ? date.toLocaleString('zh-CN') : '未选择'}</p>
    </div>
  );
};

const CalendarDemo = () => {
  const [date, setDate] = useState<Date | null>(null);

  return (
    <div className="mdemo-stack">
      <MDateTimePicker
        inline
        mode="calendar"
        showTime={false}
        value={date}
        onChange={v => setDate(Array.isArray(v) ? null : v)}
      />
      <p className="mdemo-tip">当前日期：{date ? date.toLocaleDateString('zh-CN') : '未选择'}</p>
    </div>
  );
};

const RangeDemo = () => {
  const [value, setValue] = useState<DateRange | null>(null);

  return (
    <div className="mdemo-stack">
      <MDateTimePicker
        inline
        range
        showTime={false}
        value={value}
        onChange={v => setValue(Array.isArray(v) ? v : null)}
        allowClear
      />
      <p className="mdemo-tip">
        当前范围：
        {value
          ? `${value[0].toLocaleDateString('zh-CN')} ~ ${value[1].toLocaleDateString('zh-CN')}`
          : '未选择'}
      </p>
    </div>
  );
};

const DisabledDemo = () => {
  const today = new Date();
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  return (
    <div className="mdemo-stack">
      <MDateTimePicker
        inline
        defaultMode="picker"
        showTime={false}
        placeholder="选择今天或之后的日期"
        disabledDate={date => date < todayStart}
      />
      <p className="mdemo-tip">滚动选择时禁用日期不可点击。</p>
    </div>
  );
};

const mDateTimePickerDemo: DemoConfig = {
  intro:
    '移动端日期时间选择器默认使用滚轮式 Picker 交互，也可通过 mode 使用日历模式；支持受控取值、禁用日期、清除与内联渲染。',
  demos: [
    {
      title: '滚动选择',
      desc: '默认 mode="picker"，按年/月/日/时/分/秒分列滚动选择，点击中间高亮区域也可快速选中。',
      code: `const [date, setDate] = useState<Date | null>(new Date());

<MDateTimePicker inline value={date} onChange={setDate} allowClear />`,
      render: <PickerDemo />
    },
    {
      title: '范围选择',
      desc: '设置 range 后，面板顶部可切换开始/结束端点；滚轮或日历选择完成后点击确定提交 [开始, 结束]。',
      code: `const [range, setRange] = useState<[Date, Date] | null>(null);

<MDateTimePicker inline range showTime={false} value={range} onChange={v => setRange(Array.isArray(v) ? v : null)} allowClear />`,
      render: <RangeDemo />
    },
    {
      title: '日历模式',
      desc: 'mode="calendar" 提供日历网格；showTime={false} 时只选择日期。',
      code: `const [date, setDate] = useState<Date | null>(null);

<MDateTimePicker inline mode="calendar" showTime={false} value={date} onChange={setDate} />`,
      render: <CalendarDemo />
    },
    {
      title: '禁用日期',
      desc: 'disabledDate 返回 true 的日期在滚动列和日历中都不可选。',
      code: `const today = new Date();
const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());

<MDateTimePicker
  inline
  defaultMode="picker"
  showTime={false}
  disabledDate={date => date < todayStart}
/>`,
      render: <DisabledDemo />
    }
  ],
  api: [
    { prop: 'range', desc: '是否为范围选择', type: 'boolean', default: 'false' },
    { prop: 'value', desc: '当前日期时间或范围（受控）', type: 'Date | [Date, Date] | null', default: '-' },
    { prop: 'defaultValue', desc: '默认日期时间或范围', type: 'Date | [Date, Date] | null', default: 'null' },
    { prop: 'format', desc: '显示格式，支持 YYYY/MM/DD/HH/mm/ss', type: 'string', default: '按 showTime 推导' },
    { prop: 'placeholder', desc: '未选择时的占位文案，范围模式可传 [开始占位, 结束占位]', type: 'string | [string, string]', default: "'请选择日期时间'" },
    { prop: 'disabled', desc: '是否禁用触发器', type: 'boolean', default: 'false' },
    { prop: 'disabledDate', desc: '判断日期是否禁用', type: 'function(date)', default: '-' },
    { prop: 'showTime', desc: '是否显示时间列或时间步进器', type: 'boolean', default: 'true' },
    { prop: 'allowClear', desc: '是否显示清除按钮', type: 'boolean', default: 'false' },
    { prop: 'mode', desc: '选择模式（受控）', type: "'picker' | 'calendar'", default: '-' },
    { prop: 'defaultMode', desc: '默认选择模式', type: "'picker' | 'calendar'", default: "'picker'" },
    { prop: 'onModeChange', desc: '选择模式变化回调', type: "function(mode)", default: '-' },
    { prop: 'open', desc: '面板是否展开（受控）', type: 'boolean', default: '-' },
    { prop: 'defaultOpen', desc: '面板默认是否展开', type: 'boolean', default: 'false' },
    { prop: 'onOpenChange', desc: '展开状态变化回调', type: 'function(open)', default: '-' },
    { prop: 'onChange', desc: '确认或清除时的回调', type: 'function(value: Date | [Date, Date] | null)', default: '-' },
    { prop: 'title', desc: '面板标题', type: 'ReactNode', default: "'选择日期时间'" },
    { prop: 'inline', desc: '是否在容器内内联渲染', type: 'boolean', default: 'false' },
    { prop: 'closeOnMaskClick', desc: '点击遮罩是否关闭', type: 'boolean', default: 'true' },
    { group: "触发器", prop: 'className', desc: '触发器自定义类名', type: 'string', default: '-' },
    { group: "触发器", prop: 'style', desc: '触发器自定义样式', type: 'CSSProperties', default: '-' }
  ]
};

export default mDateTimePickerDemo;
