import { Card, Table } from 'antd';

const DataTable = ({
  title = 'Table',
  tableData = [],
  columns = [],
  loading = false,
  pagination = null,
  onPaginationChange = () => {},
}) => {
  const paginationConfig = pagination
    ? {
        current: pagination.currentPage,
        total: pagination.totalBookings,
        pageSize: pagination.limit,
        showSizeChanger: true,
        showQuickJumper: true,
        showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
        pageSizeOptions: ['10', '20', '50', '100'],
        onChange: (page, pageSize) => {
          onPaginationChange({ page, pageSize });
        },
        onShowSizeChange: (current, size) => {
          onPaginationChange({ page: 1, pageSize: size }); // Reset to first page when changing page size
        },
      }
    : {
        showSizeChanger: true,
        showQuickJumper: true,
        showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
        pageSize: 10,
        pageSizeOptions: ['10', '20', '50', '100'],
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
        size="middle"
        loading={loading}
        pagination={paginationConfig}
        scroll={{ x: 1400 }}
        bordered={true}
        className="homekrew-product-table"
      />
    </Card>
  );
};

export default DataTable;
