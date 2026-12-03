import React from 'react';
import classNames from 'classnames';
import Table from '../../../components/pc/Table';
import type { TableColumn } from '../../../components/pc/Table/types';
import type { DemoApiItem } from '../Demo/types';
import './ApiTable.less';

interface ApiTableProps {
  dataSource: DemoApiItem[];
  className?: string;
  style?: React.CSSProperties;
}

const apiColumns: TableColumn<DemoApiItem>[] = [
  { title: '参数', dataIndex: 'prop' },
  { title: '说明', dataIndex: 'desc' },
  { title: '类型', dataIndex: 'type' },
  { title: '默认值', dataIndex: 'default' },
];

const ApiTable: React.FC<ApiTableProps> = ({
  dataSource,
  className = '',
  style
}) => {
  // 按 group 切分为连续分组：未分组的行直接渲染，有分组的行带子标题
  const groups = React.useMemo(() => {
    const result: { name?: string; items: DemoApiItem[] }[] = [];
    dataSource.forEach(item => {
      const last = result[result.length - 1];
      if (last && last.name === item.group) {
        last.items.push(item);
      } else {
        result.push({ name: item.group, items: [item] });
      }
    });
    return result;
  }, [dataSource]);

  return (
    <div className={classNames('zdy-api-api-table', className)} style={style}>
      {groups.map((group, index) => (
        <section className="zdy-api-group" key={`${group.name || 'default'}-${index}`}>
          {group.name && <h4 className="zdy-api-group-title">{group.name}</h4>}
          <Table columns={apiColumns} dataSource={group.items} />
        </section>
      ))}
    </div>
  );
};

export default ApiTable;