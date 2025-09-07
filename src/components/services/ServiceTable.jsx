import {
  Button,
  Card,
  Flex,
  Input,
  message,
  Space,
  Switch,
  Table,
  Tag,
  Typography,
  Avatar,
  Badge,
  Tooltip,
  Select,
  Row,
  Col,
  Statistic,
  Dropdown,
  Menu,
  Rate,
  Progress,
} from 'antd';
import { useState } from 'react';
import { TiPlusOutline } from 'react-icons/ti';
import { useNavigate } from 'react-router-dom';
import { capitalize } from 'lodash';
import dayjs from 'dayjs';

import DateRange from '../DateRange';
import DeleteWithConfirmation from '../DeleteWithConfirmation';

import {
  EyeOutlined,
  SearchOutlined,
  EditOutlined,
  UserOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ClockCircleOutlined,
  SettingOutlined,
  FilterOutlined,
  ExportOutlined,
  CalendarOutlined,
  PhoneOutlined,
  MailOutlined,
  BookOutlined,
  MoreOutlined,
} from '@ant-design/icons';

import { useDeleteVendorService } from '../../hooks/mutations/useServiceMutations';
import { useUpdateServiceRequest } from '@/hooks/mutations/useServiceTemplateMutations';

const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;

const ServiceTable = ({
  tableData = [],
  dateRange,
  setDateRange,
  loading,
  isAddServiceAcess = true,
  title = 'Service List',
  type,
}) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [approvalFilter, setApprovalFilter] = useState('all');
  const { mutateAsync: deleteService } = useDeleteVendorService();
  const { mutateAsync: updateServiceStatus, isPending: isUpdating } = useUpdateServiceRequest();

  // Filter services based on search and filters
  const filteredData = tableData.filter((service) => {
    const matchesSearch =
      search === '' ||
      service.title?.toLowerCase().includes(search.toLowerCase()) ||
      service.vendor?.firstName?.toLowerCase().includes(search.toLowerCase()) ||
      service.vendor?.lastName?.toLowerCase().includes(search.toLowerCase()) ||
      service.vendor?.email?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'active' && service.isActive) ||
      (statusFilter === 'inactive' && !service.isActive) ||
      (statusFilter === 'blocked' && service.isBlocked) ||
      (statusFilter === 'available' && service.availability?.isAvailable);

    const matchesApproval = approvalFilter === 'all' || service.status === approvalFilter;

    return matchesSearch && matchesStatus && matchesApproval;
  });

  // Calculate statistics
  const stats = {
    total: tableData.length,
    active: tableData.filter((service) => service.isActive).length,
    approved: tableData.filter((service) => service.status === 'approved').length,
    pending: tableData.filter((service) => service.status === 'pending').length,
    blocked: tableData.filter((service) => service.isBlocked).length,
    available: tableData.filter((service) => service.availability?.isAvailable).length,
  };

  const getStatusColor = (status) => {
    const colors = {
      approved: 'green',
      pending: 'orange',
      rejected: 'red',
      suspended: 'purple',
    };
    return colors[status] || 'default';
  };

  const getStatusIcon = (status) => {
    const icons = {
      approved: <CheckCircleOutlined className="text-green-600" />,
      pending: <ClockCircleOutlined className="text-orange-600" />,
      rejected: <CloseCircleOutlined className="text-red-600" />,
      suspended: <ClockCircleOutlined className="text-purple-600" />,
    };
    return icons[status] || <ClockCircleOutlined />;
  };

  console.log('type:', type);

  const columns = [
    {
      title: 'Service Information',
      key: 'service',
      width: 300,
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar size={48} shape="square" className="border-2 border-gray-200" icon={<SettingOutlined />}>
              {record.title?.[0]}
            </Avatar>
            {record.isFeatured && (
              <Badge status="success" className="absolute -top-1 -right-1" title="Featured Service" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Text
                className="text-[#1976D2] font-semibold cursor-pointer hover:underline truncate"
                onClick={() => navigate(`/services/${record._id}`)}
              >
                {record.title}
              </Text>
              {record.isFeatured && (
                <Tag color="gold" size="small">
                  Featured
                </Tag>
              )}
            </div>
            <Text className="text-gray-600 text-sm block truncate">Category: {record.category || 'Not specified'}</Text>
            <div className="flex items-center gap-2 mt-1">
              <Text className="text-xs text-gray-500">ID: {record._id.slice(-8)}</Text>
              <Text className="text-xs text-gray-500">Priority: {record.priority || 0}</Text>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Vendor Details',
      key: 'vendor',
      width: 200,
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <Avatar size={40} className="border-2 border-gray-200" icon={<UserOutlined />}>
            {record.vendor?.firstName?.[0]}
            {record.vendor?.lastName?.[0]}
          </Avatar>
          <div className="flex-1 min-w-0">
            <Text className="font-medium block truncate">
              {record.vendor?.firstName} {record.vendor?.lastName}
            </Text>
            <div className="flex items-center gap-1">
              <MailOutlined className="text-gray-500" size={12} />
              <Text className="text-gray-600 text-sm truncate">{record.vendor?.email}</Text>
            </div>
            {record.vendor?.phoneNumber && (
              <div className="flex items-center gap-1">
                <PhoneOutlined className="text-gray-500" size={12} />
                <Text className="text-xs text-gray-500">{record.vendor.phoneNumber}</Text>
              </div>
            )}
          </div>
        </div>
      ),
    },
    {
      title: 'Status & Approval',
      key: 'status',
      width: 180,
      render: (_, record) => (
        <div className="space-y-2">
          <div className="flex items-center gap-1">
            {getStatusIcon(record.status)}
            <Tag color={getStatusColor(record.status)}>{capitalize(record.status)}</Tag>
          </div>

          {record.approval?.isApproved && (
            <div className="text-xs text-gray-600">
              <CheckCircleOutlined className="text-green-600 mr-1" />
              Approved: {dayjs(record.approval.approvedAt).format('DD MMM')}
            </div>
          )}

          {record.approval?.adminNotes && (
            <Tooltip title={record.approval.adminNotes}>
              <Text className="text-xs text-gray-500 truncate block">Notes: {record.approval.adminNotes}</Text>
            </Tooltip>
          )}

          {record.approval?.rejectionReason && (
            <Text className="text-xs text-red-600 truncate block">Reason: {record.approval.rejectionReason}</Text>
          )}
        </div>
      ),
    },
    {
      title: 'Availability & Stats',
      key: 'availability',
      width: 200,
      render: (_, record) => (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Tag color={record.availability?.isAvailable ? 'green' : 'red'} size="small">
              {record.availability?.isAvailable ? 'Available' : 'Unavailable'}
            </Tag>
          </div>

          {record.availability?.workingHours && (
            <div className="text-xs text-gray-600">
              <CalendarOutlined className="mr-1" />
              Working days: {Object.values(record.availability.workingHours).filter((day) => day.isAvailable).length}/7
            </div>
          )}

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <BookOutlined className="text-blue-500" size={12} />
              <Text className="text-sm">{record.bookingStats?.totalBookings || 0} bookings</Text>
            </div>

            {record.bookingStats?.completedBookings > 0 && (
              <div className="flex items-center gap-2">
                <Text className="text-xs text-green-600">{record.bookingStats.completedBookings} completed</Text>
              </div>
            )}

            {record.bookingStats?.averageResponseTime > 0 && (
              <div className="flex items-center gap-2">
                <Text className="text-xs text-orange-600">
                  Avg response: {record.bookingStats.averageResponseTime}min
                </Text>
              </div>
            )}
          </div>
        </div>
      ),
    },
    type === 'approved' && {
      title: 'Service Controls',
      key: 'controls',
      width: 150,
      render: (_, record) => (
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <Text className="text-xs">Active</Text>
            <Switch
              size="small"
              checked={record.isActive}
              disabled={isUpdating}
              // loading={isUpdating}
              onChange={(checked) =>
                updateServiceStatus({ data: { isActive: checked, vendorId: record.vendor?._id }, id: record._id }).then(
                  () => message.success('Status updated successfully')
                )
              }
            />
          </div>

          <div className="flex justify-between items-center">
            <Text className="text-xs">Blocked</Text>
            <Switch
              size="small"
              checked={record.isBlocked}
              disabled={isUpdating}
              // loading={isUpdating}
              onChange={(checked) =>
                updateServiceStatus({
                  data: { isBlocked: checked, vendorId: record.vendor?._id },
                  id: record._id,
                }).then(() => message.success('Status updated successfully'))
              }
            />
          </div>

          <div className="flex justify-between items-center">
            <Text className="text-xs">Featured</Text>
            <Switch
              size="small"
              checked={record.isFeatured}
              disabled={isUpdating}
              // loading={isUpdating}
              onChange={(checked) =>
                updateServiceStatus({
                  data: { isFeatured: checked, vendorId: record.vendor?._id },
                  id: record._id,
                }).then(() => message.success('Status updated successfully'))
              }
            />
          </div>
        </div>
      ),
    },
    {
      title: 'Timeline',
      key: 'timeline',
      width: 120,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex items-center gap-1">
            <CalendarOutlined className="text-gray-500" size={12} />
            <Text className="text-sm">{dayjs(record.createdAt).format('DD MMM')}</Text>
          </div>
          <Text className="text-xs text-gray-500 block">{dayjs(record.createdAt).fromNow()}</Text>

          {record.updatedAt !== record.createdAt && (
            <Text className="text-xs text-gray-500 block">Updated: {dayjs(record.updatedAt).format('DD MMM')}</Text>
          )}
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 120,
      render: (_, record) => (
        <Space direction="vertical" size="small" className="w-full">
          <Space size="small">
            <Tooltip title="View Details">
              <Button
                size="small"
                onClick={() => navigate(`/services/${record._id}`)}
                icon={<EyeOutlined />}
                className="text-blue-600"
              />
            </Tooltip>
            <Tooltip title="Edit Service">
              <Button
                size="small"
                onClick={() => navigate(`/service/edit/${record._id}`)}
                icon={<EditOutlined />}
                className="text-green-600"
              />
            </Tooltip>
            {type === 'pending' && (
              <Dropdown
                overlay={
                  <Menu>
                    {type === 'pending' && (
                      <>
                        <Menu.Item
                          key="approve"
                          className="text-green-600"
                          onClick={async () =>
                            await updateServiceStatus({
                              id: record._id,
                              data: {
                                status: 'approved',
                                vendorId: record.vendor?._id,
                              },
                            })
                          }
                        >
                          Approve Service
                        </Menu.Item>
                        <Menu.Item
                          key="approve"
                          className="text-green-600"
                          onClick={async () =>
                            await updateServiceStatus({
                              id: record._id,
                              data: {
                                status: 'rejected',
                                vendorId: record.vendor?._id,
                              },
                            })
                          }
                        >
                          Reject Service
                        </Menu.Item>
                      </>
                    )}
                    {type === 'approved' && (
                      <>
                        <Menu.Item key="feature">{record.isFeatured ? 'Remove Feature' : 'Make Featured'}</Menu.Item>
                        <Menu.Item key="bookings">View Bookings</Menu.Item>
                        <Menu.Item key="reviews">Manage Reviews</Menu.Item>
                        <Menu.Divider />
                        <Menu.Item key="block" className="text-orange-600">
                          {record.isBlocked ? 'Unblock' : 'Block'} Service
                        </Menu.Item>
                      </>
                    )}
                  </Menu>
                }
                trigger={['click']}
              >
                <Button size="small" type="text" className="text-gray-600">
                  <MoreOutlined />
                </Button>
              </Dropdown>
            )}

            <DeleteWithConfirmation
              title="service"
              onConfirm={() => deleteService(record._id).then(() => message.success('Service deleted successfully'))}
            />
          </Space>
        </Space>
      ),
    },
  ].filter(Boolean);

  return (
    <div className="w-full space-y-6">
      {/* Statistics Cards */}
      {/* <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Total Services"
              value={stats.total}
              prefix={<SettingOutlined className="text-blue-600" />}
              valueStyle={{ color: '#1976D2' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Active"
              value={stats.active}
              prefix={<CheckCircleOutlined className="text-green-600" />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Approved"
              value={stats.approved}
              prefix={<CheckCircleOutlined className="text-green-600" />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Pending"
              value={stats.pending}
              prefix={<ClockCircleOutlined className="text-orange-600" />}
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Available"
              value={stats.available}
              prefix={<CalendarOutlined className="text-blue-600" />}
              valueStyle={{ color: '#1976D2' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Blocked"
              value={stats.blocked}
              prefix={<CloseCircleOutlined className="text-red-600" />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
      </Row> */}

      {/* Filters and Search */}
      <Card className="mb-4" style={{ borderRadius: '8px' }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={8} lg={6}>
            <Search
              placeholder="Search services..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              prefix={<SearchOutlined />}
              allowClear
            />
          </Col>
          <Col xs={12} sm={6} md={4} lg={3}>
            <Select placeholder="Status" style={{ width: '100%' }} value={statusFilter} onChange={setStatusFilter}>
              <Option value="all">All Status</Option>
              <Option value="active">Active</Option>
              <Option value="inactive">Inactive</Option>
              <Option value="blocked">Blocked</Option>
              <Option value="available">Available</Option>
            </Select>
          </Col>
          <Col xs={12} sm={6} md={4} lg={3}>
            <Select
              placeholder="Approval"
              style={{ width: '100%' }}
              value={approvalFilter}
              onChange={setApprovalFilter}
            >
              <Option value="all">All Approval</Option>
              <Option value="approved">Approved</Option>
              <Option value="pending">Pending</Option>
              <Option value="rejected">Rejected</Option>
            </Select>
          </Col>
          <Col xs={24} sm={12} md={8} lg={6}>
            {dateRange && setDateRange && <DateRange dateRange={dateRange} setDateRange={setDateRange} />}
          </Col>
          <Col xs={24} sm={12} md={4} lg={3}>
            <Button icon={<FilterOutlined />} style={{ width: '100%' }} className="flex items-center justify-center">
              Advanced
            </Button>
          </Col>
        </Row>
      </Card>

      {/* Services Table */}
      <Card
        title={
          <div className="flex items-center justify-between">
            <span className="text-[#1976D2] text-[16px] font-semibold">{title}</span>
            <Space>
              <Badge count={filteredData.length} showZero color="#1976D2" />
              <Button icon={<ExportOutlined />} size="small">
                Export
              </Button>
              {isAddServiceAcess && (
                <Button
                  type="primary"
                  icon={<TiPlusOutline />}
                  onClick={() => navigate('/service/add')}
                  className="flex items-center"
                >
                  Add Service
                </Button>
              )}
            </Space>
          </div>
        }
        className="hover:shadow-lg transition-shadow duration-300"
        style={{
          borderRadius: '12px',
          border: '1px solid #e0e0e0',
          overflow: 'hidden',
        }}
        styles={{
          body: { padding: 0 },
          header: { padding: '16px', borderBottom: '1px solid #f0f0f0' },
        }}
      >
        <Table
          columns={columns}
          dataSource={filteredData}
          rowKey="_id"
          loading={loading}
          size="middle"
          pagination={
            filteredData.length > 10
              ? {
                  showSizeChanger: true,
                  showQuickJumper: true,
                  showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} services`,
                  pageSize: 10,
                  pageSizeOptions: ['10', '20', '50', '100'],
                }
              : false
          }
          scroll={{ x: 1600 }}
          bordered={true}
          className="homekrew-service-table"
          rowClassName={(record) =>
            `hover:bg-blue-50 transition-colors duration-200 ${
              record.isBlocked
                ? 'bg-red-50'
                : record.status === 'approved'
                  ? 'bg-green-50'
                  : record.status === 'pending'
                    ? 'bg-orange-50'
                    : ''
            }`
          }
        />
      </Card>
    </div>
  );
};

export default ServiceTable;
