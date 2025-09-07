import { Card, Table } from 'antd';

const DataTable = ({ title = 'Table', tableData = [], columns = [], loading = false }) => {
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
        pagination={{
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} products`,
          pageSize: 10,
          pageSizeOptions: ['10', '20', '50', '100'],
        }}
        scroll={{ x: 1400 }}
        bordered={true}
        className="homekrew-product-table"
      />
    </Card>
  );
};

export default DataTable;
