import React, { useMemo } from 'react';
import classNames from 'classnames';
import { getMonthDates, isSameDay, isSameMonth, isToday, MONTHS, WEEK_DAYS } from '../../../utils/picker-utils';
import Icon from '../../shared/Icon';

export interface DateRangePanelProps {
  /** 左侧日历所在月份（取该月任意一天） */
  viewDate: Date;
  start: Date | null;
  end: Date | null;
  /** 已选起点、未选终点时的悬停预览日期 */
  hoverDate?: Date | null;
  disabledDate?: (date: Date) => boolean;
  onSelect: (date: Date) => void;
  onViewDateChange: (date: Date) => void;
  onHover?: (date: Date | null) => void;
  footer?: React.ReactNode;
  className?: string;
}

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

/**
 * PC 端范围选择共用的双月日历面板：
 * 左月跟随 viewDate，右月为下一个月，起止区间与悬停预览高亮。
 */
const DateRangePanel: React.FC<DateRangePanelProps> = ({
  viewDate,
  start,
  end,
  hoverDate,
  disabledDate,
  onSelect,
  onViewDateChange,
  onHover,
  footer,
  className,
}) => {
  const months = useMemo(() => {
    const first = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1);
    const second = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1);
    return [first, second];
  }, [viewDate]);

  const startDay = start ? startOfDay(start) : null;
  const previewEnd = start && !end ? hoverDate : end;
  const endDay = previewEnd ? startOfDay(previewEnd) : null;
  const [from, to] =
    startDay && endDay && endDay < startDay ? [endDay, startDay] : [startDay, endDay];

  const goPrev = () =>
    onViewDateChange(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  const goNext = () =>
    onViewDateChange(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));

  return (
    <div className={classNames('zdy-picker-panel', 'zdy-picker-range-panel', className)}>
      <div className="zdy-picker-range-header">
        <button className="zdy-picker-panel-btn" onClick={goPrev} title="上个月">
          <Icon type="chevron-left" />
        </button>
        {months.map((month) => (
          <span className="zdy-picker-range-title" key={month.getTime()}>
            {month.getFullYear()}年 {MONTHS[month.getMonth()]}
          </span>
        ))}
        <button className="zdy-picker-panel-btn" onClick={goNext} title="下个月">
          <Icon type="chevron-right" />
        </button>
      </div>
      <div className="zdy-picker-range-body">
        {months.map((month) => (
          <div className="zdy-picker-range-month" key={month.getTime()}>
            <div className="zdy-picker-week-header">
              {WEEK_DAYS.map((day) => (
                <div key={day} className="zdy-picker-week-day">
                  {day}
                </div>
              ))}
            </div>
            <div className="zdy-picker-date-grid zdy-picker-date-grid--range">
              {getMonthDates(month).map((date, index) => {
                const currentMonth = isSameMonth(date, month);
                const day = startOfDay(date);
                const disabled = disabledDate?.(date) ?? false;
                const isStart = !!from && isSameDay(day, from);
                const isEnd = !!to && isSameDay(day, to);
                const inRange = !!from && !!to && day > from && day < to;
                return (
                  <div
                    key={index}
                    className={classNames('zdy-picker-date-cell', {
                      'zdy-picker-date-cell--other': !currentMonth,
                      'zdy-picker-date-cell--today': isToday(date),
                      'zdy-picker-date-cell--disabled': disabled,
                      'zdy-picker-date-cell--in-range': inRange,
                      'zdy-picker-date-cell--range-start': isStart,
                      'zdy-picker-date-cell--range-end': isEnd,
                      'zdy-picker-date-cell--selected': isStart || isEnd,
                    })}
                    onClick={() => !disabled && onSelect(date)}
                    onMouseEnter={() => !disabled && onHover?.(date)}
                    onMouseLeave={() => onHover?.(null)}
                  >
                    {date.getDate()}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      {footer}
    </div>
  );
};

export default DateRangePanel;
