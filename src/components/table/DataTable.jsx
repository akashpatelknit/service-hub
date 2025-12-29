import { Card, Table } from 'antd';

const DataTable = ({
  title = 'Table',
  tableData = [],
  columns = [],
  loading = false,
  pagination = null,
  onPaginationChange = () => {},
  isScroll = true,
  size = 'middle',
}) => {
  const paginationConfig = pagination
    ? {
        current: pagination.currentPage,
        total: pagination.total,
        pageSize: pagination.limit || 10, // Add fallback
        showSizeChanger: true,
        showQuickJumper: true,
        showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
        pageSizeOptions: ['5', '10', '20', '50', '100'],
        onChange: (page, pageSize) => {
          onPaginationChange({ page, limit: pageSize }); // Change to 'limit'
        },
        onShowSizeChange: (current, pageSize) => {
          onPaginationChange({ page: 1, limit: pageSize }); // Change to 'limit'
        },
      }
    : {
        showSizeChanger: true,
        showQuickJumper: true,
        showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
        pageSize: 5,
        pageSizeOptions: ['5', '10', '20', '50', '100'],
      };

  return (
    <Card
      styles={{
        body: {
          padding: 0,
        },
      }}
    >
      <Table
        columns={columns}
        dataSource={tableData}
        rowKey="_id"
        loading={loading}
        pagination={paginationConfig}
        scroll={isScroll && { x: 1400 }}
        bordered={true}
        size={size}
        rowClassName={(record) => (record.isDeleted ? 'row-deleted' : '')}
      />
    </Card>
  );
};

export default DataTable;
