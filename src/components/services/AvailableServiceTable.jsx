import {
  Avatar,
  Badge,
  Button,
  Card,
  Input,
  message,
  Row,
  Space,
  Switch,
  Tag,
  Tooltip,
  Typography,
  Dropdown,
  Menu,
} from 'antd';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import DateRange from '../DateRange';

import {
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
  SearchOutlined,
  SettingOutlined,
  MoreOutlined,
  ClockCircleOutlined,
  DollarOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  StarOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import CategoryTagList from '../CategoryTagList';
import { useUpdateServiceTemplate } from '../../hooks/mutations/useServiceTemplateMutations';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';
import DataTable from '@/components/table/DataTable';

const { Text } = Typography;

const EnhancedServiceTable = ({
  tableData = [],
  dateRange,
  setDateRange,
  loading,
  isAddServiceAcess = true,
  title = 'Available Services',
  subcategoryId,
  categoryId,
}) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const { mutateAsync: updateService, isPending: isUpdating } = useUpdateServiceTemplate();

  // Calculate statistics
  const stats = {
    total: tableData.length,
    active: tableData.filter((t) => t.isActive).length,
    inactive: tableData.filter((t) => !t.isActive).length,
    avgPrice:
      tableData.length > 0
        ? Math.round(tableData.reduce((sum, t) => sum + (t.pricingGuidelines?.basePrice || 0), 0) / tableData.length)
        : 0,
  };

  const columns = [
    {
      title: 'Service Details',
      key: 'details',
      width: 280,
      fixed: 'left',
      render: (_, record) => (
        <div className="py-2">
          <div className="flex items-start gap-3">
            <Avatar
              size={45}
              icon={<SettingOutlined />}
              src={record?.imageUrl}
              style={{ backgroundColor: '#1890ff', flexShrink: 0 }}
              shape="square"
            />
            <div className="flex-1 min-w-0">
              <Text
                className="text-[#1976D2] font-semibold cursor-pointer hover:underline block mb-1"
                onClick={() => navigate(`/services/available/${record._id}`)}
              >
                {record.title}
              </Text>
              <div className="mb-2">
                <CategoryTagList record={record} />
              </div>
              {record.tags && record.tags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {record.tags.slice(0, 2).map((tag, i) => (
                    <Tag key={i} color="purple" size="small">
                      {tag}
                    </Tag>
                  ))}
                  {record.tags.length > 2 && (
                    <Tooltip title={record.tags.slice(2).join(', ')}>
                      <Tag size="small" color="default">
                        +{record.tags.length - 2}
                      </Tag>
                    </Tooltip>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Pricing',
      key: 'pricing',
      width: 120,
      render: (_, record) => (
        <div>
          <DollarOutlined className="text-green-500 mb-1" style={{ fontSize: '18px' }} />
          <div className="text-lg font-bold text-green-600">
            ₹{record.pricingGuidelines?.basePrice?.toLocaleString() || 0}
          </div>
          <Text className="text-xs text-gray-500">Base Price</Text>
        </div>
      ),
      sorter: (a, b) => (a.pricingGuidelines?.basePrice || 0) - (b.pricingGuidelines?.basePrice || 0),
    },
    {
      title: 'Duration',
      key: 'duration',
      width: 140,
      render: (_, record) => {
        const duration = record.estimatedDuration;
        const hasValidDuration = duration?.min && duration?.max;

        return (
          <div className="text-left">
            <ClockCircleOutlined className="text-blue-500 mb-1" style={{ fontSize: '18px' }} />
            <div className="text-sm font-semibold text-gray-700">
              {hasValidDuration ? `${duration.min}-${duration.max}` : '--'}
            </div>
            <Text className="text-xs text-gray-500">{hasValidDuration ? duration.unit : 'Not set'}</Text>
          </div>
        );
      },
    },
    {
      title: 'Supported Brands',
      key: 'brands',
      width: 200,
      render: (_, record) => (
        <div className="py-2">
          {record.supportedBrands?.length > 0 ? (
            <>
              <div className="flex items-center gap-1 mb-2">
                <StarOutlined className="text-orange-500 text-xs" />
                <Text className="text-xs text-gray-600">
                  {record.supportedBrands.length} brand{record.supportedBrands.length > 1 ? 's' : ''}
                </Text>
              </div>
              <div className="flex flex-wrap gap-1">
                {record.supportedBrands.slice(0, 3).map((brand, index) => (
                  <Tag
                    key={index}
                    color={brand.isActive ? 'green' : 'red'}
                    size="small"
                    icon={brand.isActive ? <CheckCircleOutlined /> : <CloseCircleOutlined />}
                  >
                    {brand.name}
                  </Tag>
                ))}
                {record.supportedBrands.length > 3 && (
                  <Tooltip
                    title={
                      <div className="space-y-1">
                        {record.supportedBrands.slice(3).map((b, i) => (
                          <div key={i}>{b.name}</div>
                        ))}
                      </div>
                    }
                  >
                    <Tag size="small" color="default" className="cursor-help">
                      +{record.supportedBrands.length - 3} more
                    </Tag>
                  </Tooltip>
                )}
              </div>
            </>
          ) : (
            <div className="text-left py-2">
              <Text className="text-gray-400 text-sm">No brands specified</Text>
            </div>
          )}
        </div>
      ),
    },
    {
      title: 'Status',
      key: 'status',
      width: 120,
      render: (_, record) => (
        <Switch
          checked={record.isActive}
          disabled={isUpdating}
          onChange={(checked) =>
            updateService({ serviceData: { isActive: checked }, id: record._id }).then(() =>
              message.success('Status updated successfully')
            )
          }
          checkedChildren="ON"
          unCheckedChildren="OFF"
        />
      ),
      filters: [
        { text: 'Active', value: true },
        { text: 'Inactive', value: false },
      ],
      onFilter: (value, record) => record.isActive === value,
    },
    {
      title: 'Created',
      key: 'createdAt',
      width: 120,
      render: (_, record) => (
        <div>
          <div className="text-sm font-medium text-gray-700">
            {new Date(record.createdAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </div>
          <Text className="text-xs text-gray-500">
            {new Date(record.createdAt).toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Text>
        </div>
      ),
      sorter: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 120,
      fixed: 'right',
      align: 'center',
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="View Details">
            <Button
              size="small"
              type="text"
              icon={<EyeOutlined />}
              onClick={() => navigate(`/services/available/${record._id}`)}
            />
          </Tooltip>
          <Tooltip title="Edit">
            <Button
              size="small"
              type="text"
              icon={<EditOutlined />}
              onClick={() => navigate(`/service-template/edit?id=${record._id}`)}
            />
          </Tooltip>
          <Dropdown
            overlay={
              <Menu>
                <Menu.Item key="duplicate" icon={<PlusOutlined />}>
                  Duplicate
                </Menu.Item>
                <Menu.Item key="analytics" icon={<SettingOutlined />}>
                  AddOns
                </Menu.Item>
                <Menu.Divider />
                <Menu.Item key="delete" danger icon={<CloseCircleOutlined />}>
                  Delete
                </Menu.Item>
              </Menu>
            }
            trigger={['click']}
          >
            <Button size="small" type="text" icon={<MoreOutlined />} />
          </Dropdown>
        </Space>
      ),
    },
  ];

  const filteredData = tableData.filter((item) =>
    search ? item.title?.toLowerCase().includes(search.toLowerCase()) : true
  );

  return (
    <div className="space-y-4 min-h-screen">
      {/* Header Section */}
      <PageHeader
        title="Service Templates"
        subtitle="Manage service templates, pricing, and availability"
        actions={
          <Space>
            <Button icon={<ReloadOutlined />} loading={loading}>
              Refresh
            </Button>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/service-template/add')}>
              Add Template
            </Button>
          </Space>
        }
      />
      {/* Statistics Cards */}

      {/* Main Table Card */}
      <Card
        className="shadow-md border-0"
        title={
          <div className="flex items-center gap-2">
            <SettingOutlined className="text-blue-600" />
            <span className="font-semibold text-lg">{title}</span>
            <Badge count={filteredData.length} style={{ backgroundColor: '#1890ff' }} overflowCount={9999} />
          </div>
        }
        extra={
          <Space size="middle">
            <Input
              placeholder="Search templates..."
              onChange={(e) => setSearch(e.target.value)}
              prefix={<SearchOutlined className="text-gray-400" />}
              allowClear
            />
            <DateRange dateRange={dateRange} setDateRange={setDateRange} />
          </Space>
        }
        styles={{
          body: { padding: 0 },
          header: {
            padding: '16px 24px',
            borderBottom: '2px solid #f0f0f0',
          },
        }}
      >
        <DataTable
          columns={columns}
          tableData={filteredData}
          loading={loading}
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} templates`,
            pageSizeOptions: ['10', '20', '50', '100'],
            defaultPageSize: 5,
          }}
        />
      </Card>
    </div>
  );
};

export default EnhancedServiceTable;
