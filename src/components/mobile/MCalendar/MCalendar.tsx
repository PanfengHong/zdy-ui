import React, { useCallback, useMemo, useState } from 'react';
import classNames from 'classnames';
import Icon from '../../shared/Icon/Icon';
import { useControllableState } from '../../../hooks/useControllableState';
import {
  getMonthDates,
  isSameDay,
  isSameMonth,
  isToday,
  MONTHS,
  WEEK_DAYS
} from '../../../utils/picker-utils';
import type { MCalendarMode, MCalendarProps } from './types';

import './MCalendar.less';

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

const MCalendar: React.FC<MCalendarProps> = ({
  value,
  defaultValue,
  mode,
  defaultMode = 'month',
  range = false,
  rangeValue = null,
  disabledDate,
  dateCellRender,
  monthCellRender,
  headerRender,
  onChange,
  onPanelChange,
  onSelect,
  className = '',
  style
}) => {
  const [currentMode, setCurrentMode] = useControllableState<MCalendarMode>({
    value: mode,
    defaultValue: defaultMode
  });
  const [selectedDate, setSelectedDate] = useControllableState<Date>({
    value,
    defaultValue: defaultValue ?? new Date(),
    onChange: date => onChange?.(date, currentMode)
  });
  const [viewDate, setViewDate] = useState(selectedDate);

  const monthDates = useMemo(() => getMonthDates(viewDate), [viewDate]);

  const rangeStartDay = rangeValue?.[0] ? startOfDay(rangeValue[0]) : null;
  const rangeEndDay = rangeValue?.[1] ? startOfDay(rangeValue[1]) : null;
  const [rangeFrom, rangeTo] =
    rangeStartDay && rangeEndDay && rangeEndDay < rangeStartDay
      ? [rangeEndDay, rangeStartDay]
      : [rangeStartDay, rangeEndDay];

  const changeView = useCallback((next: Date) => {
    setViewDate(next);
    onPanelChange?.(next, currentMode);
  }, [currentMode, onPanelChange]);

  const goPrev = useCallback(() => {
    changeView(currentMode === 'month'
      ? new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1)
      : new Date(viewDate.getFullYear() - 1, 0, 1));
  }, [changeView, currentMode, viewDate]);

  const goNext = useCallback(() => {
    changeView(currentMode === 'month'
      ? new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1)
      : new Date(viewDate.getFullYear() + 1, 0, 1));
  }, [changeView, currentMode, viewDate]);

  const goToday = useCallback(() => {
    const now = new Date();
    setSelectedDate(now);
    setViewDate(now);
    onSelect?.(now);
    onPanelChange?.(now, currentMode);
  }, [currentMode, onPanelChange, onSelect, setSelectedDate]);

  const handleModeChange = useCallback((next: MCalendarMode) => {
    if (next === currentMode) return;
    setCurrentMode(next);
    onPanelChange?.(viewDate, next);
  }, [currentMode, onPanelChange, setCurrentMode, viewDate]);

  const handleDateSelect = useCallback((date: Date) => {
    if (disabledDate?.(date)) return;
    setSelectedDate(date);
    if (!isSameMonth(date, viewDate)) {
      setViewDate(new Date(date.getFullYear(), date.getMonth(), 1));
    }
    onSelect?.(date);
  }, [disabledDate, onSelect, setSelectedDate, viewDate]);

  const handleMonthSelect = useCallback((month: number) => {
    const next = new Date(viewDate.getFullYear(), month, 1);
    setViewDate(next);
    setCurrentMode('month');
    onPanelChange?.(next, 'month');
  }, [onPanelChange, setCurrentMode, viewDate]);

  const headerTitle = currentMode === 'month'
    ? `${viewDate.getFullYear()}年 ${viewDate.getMonth() + 1}月`
    : `${viewDate.getFullYear()}年`;

  return (
    <div className={classNames('zdy-mobile-calendar', `zdy-mobile-calendar--${currentMode}`, className)} style={style}>
      {headerRender ? headerRender(viewDate, currentMode) : (
        <div className="zdy-mobile-calendar-header">
          <button type="button" className="zdy-mobile-calendar-nav" aria-label="上一个" onClick={goPrev}>
            <Icon type="chevron-left" size={18} />
          </button>
          <button
            type="button"
            className="zdy-mobile-calendar-title"
            onClick={() => handleModeChange(currentMode === 'month' ? 'year' : 'month')}
          >
            {headerTitle}
          </button>
          <button type="button" className="zdy-mobile-calendar-nav" aria-label="下一个" onClick={goNext}>
            <Icon type="chevron-right" size={18} />
          </button>
          <button type="button" className="zdy-mobile-calendar-today" onClick={goToday}>今天</button>
        </div>
      )}

      {currentMode === 'month' ? (
        <div className="zdy-mobile-calendar-body">
          <div className="zdy-mobile-calendar-week-header">
            {WEEK_DAYS.map(day => <span key={day}>{day}</span>)}
          </div>
          <div className="zdy-mobile-calendar-grid">
            {monthDates.map((date, index) => {
              const disabled = disabledDate?.(date) ?? false;
              const day = startOfDay(date);
              const isRangeStart = range && !!rangeFrom && isSameDay(day, rangeFrom);
              const isRangeEnd = range && !!rangeTo && isSameDay(day, rangeTo);
              const inRange = range && !!rangeFrom && !!rangeTo && day > rangeFrom && day < rangeTo;
              return (
                <button
                  key={index}
                  type="button"
                  className={classNames('zdy-mobile-calendar-cell', {
                    'zdy-mobile-calendar-cell--other': !isSameMonth(date, viewDate),
                    'zdy-mobile-calendar-cell--selected': !range && isSameDay(date, selectedDate),
                    'zdy-mobile-calendar-cell--today': isToday(date),
                    'zdy-mobile-calendar-cell--disabled': disabled,
                    'zdy-mobile-calendar-cell--range-start': isRangeStart,
                    'zdy-mobile-calendar-cell--range-end': isRangeEnd,
                    'zdy-mobile-calendar-cell--in-range': inRange
                  })}
                  disabled={disabled}
                  onClick={() => handleDateSelect(date)}
                >
                  <span className="zdy-mobile-calendar-cell-value">
                    {date.getDate()}
                    {isToday(date) && <span className="zdy-mobile-calendar-cell-dot" />}
                  </span>
                  {dateCellRender && <span className="zdy-mobile-calendar-cell-extra">{dateCellRender(date)}</span>}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="zdy-mobile-calendar-months">
          {MONTHS.map((name, monthIndex) => {
            const monthDate = new Date(viewDate.getFullYear(), monthIndex, 1);
            return (
              <button
                key={name}
                type="button"
                className={classNames('zdy-mobile-calendar-month', {
                  'zdy-mobile-calendar-month--selected':
                    selectedDate.getFullYear() === viewDate.getFullYear() && selectedDate.getMonth() === monthIndex
                })}
                onClick={() => handleMonthSelect(monthIndex)}
              >
                <span>{name}</span>
                {monthCellRender && <small>{monthCellRender(monthDate)}</small>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MCalendar;
