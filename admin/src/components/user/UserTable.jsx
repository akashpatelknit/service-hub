import React, { useState, useEffect } from 'react';
import { Table, Card, Typography, Space, Button } from 'antd';
import { BiExport } from 'react-icons/bi';
import { FiUsers } from 'react-icons/fi';

import TableFilters from './TableFilters';
// import BulkActions from './BulkActions';
import { createUserTableColumns, usersData } from './TableColumns';
import { USER_TABLE_CONFIG } from '../../constants/userTableConfig';
import { useAllUsers } from '../../hooks/queries/useUserQueries';
import { isArray } from 'lodash';

const { Title, Text } = Typography;

const UsersTable = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [filters, setFilters] = useState(USER_TABLE_CONFIG.defaultFilters);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: USER_TABLE_CONFIG.pageSize,
    total: 0,
  });

  const { data: usersData, isLoading } = useAllUsers();

  const tableData = isArray(usersData) ? usersData : [];

  console.log('table data', tableData, usersData);

  // Event handlers
  const handlers = {
    onUserClick: (user) => {
      console.log('View user:', user);
      // Navigate to user details
    },
    onCallUser: (user) => {
      console.log('Call user:', user.phoneNumber);
    },
    onMessageUser: (user) => {
      console.log('Message user:', user.email);
    },
  };

  const columns = createUserTableColumns(handlers);

  const rowSelection = {
    selectedRowKeys,
    onChange: setSelectedRowKeys,
  };

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <Title level={3} className="!mb-1 !text-[#1976D2] flex items-center gap-3">
            <FiUsers size={28} />
            Users Management
          </Title>
          <Text className="text-gray-600">Manage customer accounts, verification status, and user engagement</Text>
        </div>
        <Space>
          <Button icon={<BiExport />} className="flex items-center">
            Export Users
          </Button>
        </Space>
      </div>

      {/* Filters */}
      <Card className="mb-4" style={{ borderRadius: '8px' }}>
        <TableFilters filters={filters} onFiltersChange={setFilters} />
      </Card>

      {/* Table */}
      <Card style={{ borderRadius: '12px', border: '1px solid #e0e0e0' }} styles={{ body: { padding: 0 } }}>
        <Table
          columns={columns}
          dataSource={tableData}
          rowKey="_id"
          loading={isLoading}
          pagination={{
            ...pagination,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} users`,
          }}
          rowSelection={rowSelection}
          onChange={setPagination}
          scroll={{ x: 1200 }}
          className="servicehub-users-table"
          rowClassName="hover:bg-blue-50 transition-colors duration-200"
        />
      </Card>
    </div>
  );
};

export default UsersTable;
