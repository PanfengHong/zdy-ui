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
  return (
    <div className={classNames('zdy-api-api-table', className)} style={style}>
      <Table columns={apiColumns} dataSource={dataSource} />
    </div>
  );
};

export default ApiTable;