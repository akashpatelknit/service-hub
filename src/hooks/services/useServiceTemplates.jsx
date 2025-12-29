import useModalHandler from '@/hooks/useModal';
import { Switch, Avatar, Button, message, Space, Tag, Tooltip, Typography, Dropdown, Menu, Badge } from 'antd';
import {
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
  SettingOutlined,
  MoreOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  StarOutlined,
} from '@ant-design/icons';
import { useState } from 'react';
import { useMutate } from '@/hooks/useMutate';
import { useNavigate } from 'react-router-dom';
import CategoryTagList from '@/components/CategoryTagList';
import { ENDPOINTS } from '@/apis/endpoints';

const { Text } = Typography;

const useServiceTemplateContainer = (refetch) => {
  const navigate = useNavigate();
  const [isOpen, toggleModal] = useModalHandler();
  const [isAddOnOpen, toggleAddOn] = useModalHandler();
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const { mutate: updateStatus } = useMutate('PUT', {
    invalidateKeys: ['service-templates'],
    onSuccess: () => {
      message.success('Status updated successfully');
      refetch();
    },
    onError: (error) => {
      message.error(error.message || 'Failed to updated status');
    },
  });

  const { mutate: deleteService } = useMutate('DELETE', {
    invalidateKeys: ['service-templates'],
    onSuccess: () => {
      message.success('Service deleted successfully');
      refetch();
    },
    onError: (error) => {
      message.error(error.message || 'Failed to deleted Service');
    },
  });

  const columns = [
    {
      title: 'Service Details',
      key: 'details',
      width: 280,
      fixed: 'left',
      render: (_, record) => (
        <div className="py-2">
          <div className="flex items-start gap-3">
            <div className="relative">
              <Avatar size={45} icon={<SettingOutlined />} src={record?.image} shape="square" />
              {record.isFeatured && (
                <Badge status="success" className="absolute -top-1 -right-1" title="Featured Category" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <Text
                  className="text-[#1976D2] font-semibold cursor-pointer hover:underline block mb-1"
                  onClick={() => navigate(`/services-template/${record._id}`)}
                >
                  {record.title}
                </Text>
                {record.isFeatured && (
                  <Tag color="gold" className="text-xs">
                    Featured
                  </Tag>
                )}
              </div>
              <div className="mb-2">
                <CategoryTagList record={record} />
              </div>
              {/* {record.tags && record.tags.length > 0 && (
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
              )} */}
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
          <div className="text-lg font-bold text-green-600">
            ₹{record.pricingGuidelines?.basePrice?.toLocaleString() || 0}
          </div>
          <Text className="text-xs text-gray-500">Base Price</Text>
        </div>
      ),
      sorter: (a, b) => (a.pricingGuidelines?.basePrice || 0) - (b.pricingGuidelines?.basePrice || 0),
    },
    // {
    //   title: 'Duration',
    //   key: 'duration',
    //   width: 140,
    //   render: (_, record) => {
    //     const duration = record.estimatedDuration;
    //     const hasValidDuration = duration?.min && duration?.max;

    //     return (
    //       <div className="text-left">
    //         <ClockCircleOutlined className="text-blue-500 mb-1" style={{ fontSize: '18px' }} />
    //         <div className="text-sm font-semibold text-gray-700">
    //           {hasValidDuration ? `${duration.min}-${duration.max}` : '--'}
    //         </div>
    //         <Text className="text-xs text-gray-500">{hasValidDuration ? duration.unit : 'Not set'}</Text>
    //       </div>
    //     );
    //   },
    // },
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
          onChange={(checked) => {
            record.isActive = checked;
            updateStatus({
              endpoint: ENDPOINTS.SERVICE_TEMPLATES.UPDATE_TEMPLATE(record._id),
              data: { isActive: checked },
            });
          }}
          checkedChildren="ON"
          unCheckedChildren="OFF"
        />
      ),
    },
    {
      title: 'Addons',
      key: 'status',
      width: 120,
      render: (_, record) => (
        <div className="text-center">
          <Tag className="text-sm">{record.serviceAddOns?.length || 0} Addons</Tag>
        </div>
      ),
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
        <div>
          {record.isDeleted ? (
            <Button
              type="default"
              style={{ color: '#52c41a', borderColor: '#52c41a' }}
              onClick={() => {
                updateStatus({
                  endpoint: ENDPOINTS.SERVICE_TEMPLATES.UPDATE_TEMPLATE(record._id),
                  data: { isDeleted: false },
                });
              }}
            >
              Restore
            </Button>
          ) : (
            <Space size="small">
              <Tooltip title="View Details">
                <Button
                  size="small"
                  type="text"
                  icon={<EyeOutlined />}
                  onClick={() => navigate(`/services-template/${record._id}`)}
                />
              </Tooltip>
              <Tooltip title="Edit">
                <Button
                  size="small"
                  type="text"
                  icon={<EditOutlined />}
                  onClick={() => {
                    setSelectedTemplate(record);
                    toggleModal();
                  }}
                />
              </Tooltip>
              <Dropdown
                overlay={
                  <Menu>
                    <Menu.Item key="duplicate" icon={<PlusOutlined />}>
                      Duplicate
                    </Menu.Item>
                    <Menu.Item
                      key="analytics"
                      icon={<SettingOutlined />}
                      onClick={() => {
                        setSelectedTemplate(record);
                        toggleAddOn();
                      }}
                    >
                      AddOns
                    </Menu.Item>
                    <Menu.Item
                      key="analytics"
                      icon={<StarOutlined />}
                      onClick={() => {
                        updateStatus({
                          endpoint: ENDPOINTS.SERVICE_TEMPLATES.UPDATE_TEMPLATE(record._id),
                          data: { isFeatured: !record.isFeatured },
                        });
                      }}
                    >
                      {record.isFeatured ? 'Unmark' : 'Mark'} as Featured
                    </Menu.Item>
                    <Menu.Divider />
                    <Menu.Item
                      key="delete"
                      danger
                      icon={<CloseCircleOutlined />}
                      onClick={() => {
                        deleteService({
                          endpoint: ENDPOINTS.SERVICE_TEMPLATES.DELETE_TEMPLATE(record._id),
                        });
                      }}
                    >
                      Delete
                    </Menu.Item>
                  </Menu>
                }
                trigger={['click']}
              >
                <Button size="small" type="text" icon={<MoreOutlined />} />
              </Dropdown>
            </Space>
          )}
        </div>
      ),
    },
  ];

  return {
    isOpen,
    toggleModal,
    isAddOnOpen,
    toggleAddOn,
    columns,
    selectedTemplate,
    setSelectedTemplate,
  };
};

export default useServiceTemplateContainer;
