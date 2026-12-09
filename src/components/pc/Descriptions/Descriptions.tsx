import { Fragment } from 'react';
import type { ReactNode } from 'react';
import classNames from 'classnames';
import type { DescriptionsItem, DescriptionsProps } from './types';

import './Descriptions.less';

interface RowEntry {
  item: DescriptionsItem;
  span: number;
}

const getSpan = (span: number | undefined, column: number) => {
  const value = Math.max(1, Math.floor(span ?? 1));
  return Math.min(value, column);
};

// 按 span 累加把描述项切成行，保证带边框表格的单元格对齐
const groupRows = (items: DescriptionsItem[], column: number): RowEntry[][] => {
  const rows: RowEntry[][] = [];
  let current: RowEntry[] = [];
  let used = 0;

  items.forEach(item => {
    const span = getSpan(item.span, column);
    if (used + span > column && current.length > 0) {
      rows.push(current);
      current = [];
      used = 0;
    }
    current.push({ item, span });
    used += span;
  });

  if (current.length > 0) rows.push(current);
  return rows;
};

const renderLabel = (label: ReactNode, colon: boolean): ReactNode => (
  <>
    {label}
    {colon && <span className="zdy-descriptions-colon">:</span>}
  </>
);

const Descriptions = ({
  items = [],
  column = 3,
  layout = 'horizontal',
  bordered = false,
  size = 'default',
  colon = true,
  title,
  extra,
  labelStyle,
  contentStyle,
  className = '',
  style
}: DescriptionsProps) => {
  const vertical = layout === 'vertical';
  const showColon = colon && !vertical && !bordered;
  const rows = groupRows(items, column);
  const hasHeader = title != null || extra != null;

  const renderBorderedTable = () => (
    <table className="zdy-descriptions-table">
      <tbody>
        {vertical
          ? rows.map((row, rowIndex) => {
            const used = row.reduce((sum, entry) => sum + entry.span, 0);
            const fillerSpan = (column - used) * 2;
            return (
              <Fragment key={rowIndex}>
                <tr>
                  {row.map(({ item, span }, index) => (
                    <th
                      key={item.key ?? index}
                      className="zdy-descriptions-label"
                      colSpan={span * 2}
                      style={labelStyle}
                    >
                      {item.label}
                    </th>
                  ))}
                  {fillerSpan > 0 && (
                    <td className="zdy-descriptions-cell--fill" colSpan={fillerSpan} />
                  )}
                </tr>
                <tr>
                  {row.map(({ item, span }, index) => (
                    <td
                      key={item.key ?? index}
                      className="zdy-descriptions-content"
                      colSpan={span * 2}
                      style={contentStyle}
                    >
                      {item.children}
                    </td>
                  ))}
                  {fillerSpan > 0 && (
                    <td className="zdy-descriptions-cell--fill" colSpan={fillerSpan} />
                  )}
                </tr>
              </Fragment>
            );
          })
          : rows.map((row, rowIndex) => {
            const used = row.reduce((sum, entry) => sum + entry.span, 0);
            return (
              <tr key={rowIndex}>
                {row.map(({ item, span }, index) => {
                  const hasLabel = item.label != null;
                  return (
                    <Fragment key={item.key ?? index}>
                      {hasLabel && (
                        <th className="zdy-descriptions-label" style={labelStyle}>
                          {item.label}
                        </th>
                      )}
                      <td
                        className="zdy-descriptions-content"
                        colSpan={hasLabel ? span * 2 - 1 : span * 2}
                        style={contentStyle}
                      >
                        {item.children}
                      </td>
                    </Fragment>
                  );
                })}
                {used < column && (
                  <td className="zdy-descriptions-cell--fill" colSpan={(column - used) * 2} />
                )}
              </tr>
            );
          })}
      </tbody>
    </table>
  );

  const renderItems = () => (
    <div
      className="zdy-descriptions-items"
      style={{ gridTemplateColumns: `repeat(${column}, minmax(0, 1fr))` }}
    >
      {items.map((item, index) => (
        <div
          key={item.key ?? index}
          className="zdy-descriptions-item"
          style={{ gridColumn: `span ${getSpan(item.span, column)}` }}
        >
          {item.label != null && (
            <div className="zdy-descriptions-label" style={labelStyle}>
              {renderLabel(item.label, showColon)}
            </div>
          )}
          <div className="zdy-descriptions-content" style={contentStyle}>
            {item.children}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div
      className={classNames(
        'zdy-descriptions',
        `zdy-descriptions--${layout}`,
        `zdy-descriptions--${size}`,
        { 'zdy-descriptions--bordered': bordered },
        className
      )}
      style={style}
    >
      {hasHeader && (
        <div className="zdy-descriptions-header">
          {title != null && <div className="zdy-descriptions-title">{title}</div>}
          {extra != null && <div className="zdy-descriptions-extra">{extra}</div>}
        </div>
      )}
      {bordered ? renderBorderedTable() : renderItems()}
    </div>
  );
};

export default Descriptions;
