import { Button, Card, Flex, message, Space, Table, Tag } from 'antd';
import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';
import { CornerRightDown, Edit, Eye } from 'lucide-react';
import { capitalize } from 'lodash';
import DeleteWithConfirmation from '../DeleteWithConfirmation';
import DateRange from '../DateRange';
import { formatAddress } from '../../utils/helpers/formateAddress';
import { useDeleteServiceRequest, useUpdateServiceRequest } from '../../hooks/mutations/useServiceTemplateMutations';
import CategoryTagList from '../CategoryTagList';

const RequestedServiceTable = ({ tableData = [] }) => {
  const navigate = useNavigate();
  // const { services, setServices } = useServiceStore();
  const [dateRange, setDateRange] = useState([
    dayjs(new Date().setHours(0, 0, 0)),
    dayjs(new Date().setHours(23, 59, 59)),
  ]);
  const [loading, setLoading] = useState(false);
  const { mutateAsync } = useUpdateServiceRequest();
  const { mutateAsync: deleteService } = useDeleteServiceRequest();

  const handleFetchServices = () => {
    setLoading(true);
  };

  const columns = [
    {
      title: 'Vendor',
      key: 'vendor',
      dataIndex: 'vendor',
      render: (value) => (
        <Flex vertical gap={3}>
          <div>
            {value?.firstName} {value?.lastName}
          </div>
          <div>{value?.phoneNumber}</div>
          <div>{value?.email}</div>
        </Flex>
      ),
    },
    {
      title: 'Service Title',
      key: 'serviceTemplate',
      dataIndex: 'serviceTemplate',
      render: (template) => template?.title || '—',
    },
    {
      title: 'Category',
      key: 'category',
      width: 250,
      render: (record) => <CategoryTagList record={record?.serviceTemplate} />,
    },
    {
      title: 'Radius (Km)',
      dataIndex: 'serviceRadius',
      width: 120,
    },
    {
      title: 'Price (₹)',
      key: 'basePrice',
      render: (record) => `₹ ${record.pricing?.basePrice || 0}`,
      width: 120,
    },
    {
      title: 'Status',
      key: 'status',
      dataIndex: 'status',
      render: (value) => {
        const statusColorMap = {
          pending: 'orange',
          approved: 'green',
          rejected: 'red',
          suspended: 'volcano',
        };
        return <Tag color={statusColorMap[value] || 'default'}>{capitalize(value)}</Tag>;
      },
    },
    {
      title: 'Address',
      key: 'address',
      dataIndex: 'address',
      width: 250,
      render: (value) => formatAddress(value), // assume `formatAddress` handles formatting city/state etc.
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space size="small">
          <Button size="small" onClick={() => navigate(`/services/requested/${record._id}`)}>
            <Eye size={16} />
          </Button>
          {/* <Button type="primary" size="small" onClick={() => navigate(`/services/requested/${record._id}`)}>
            <Edit size={16} />
          </Button> */}
          <Button
            type="primary"
            size="small"
            onClick={async () =>
              await mutateAsync({ id: record._id, status: record.status === 'approved' ? 'suspended' : 'approved' })
            }
          >
            {record.status === 'approved' ? 'Suspend' : 'Approve'}
          </Button>
          {/* <DeleteWithConfirmation
            title="vendor service"
            onConfirm={() =>
              deleteService(record._id).then(() => message.success('Service request deleted successfully'))
            }
          /> */}
        </Space>
      ),
      width: '10%',
    },
  ];

  const services = tableData;

  console.log('RequestedServiceTable services:', services);

  return (
    <div>
      <Card
        title="Requested Service List"
        extra={
          <Space size="middle">
            <DateRange dateRange={dateRange} setDateRange={setDateRange} />
            {/* <Button type="primary" icon={<TiPlusOutline />} onClick={() => navigate('/service/add')}>
              Add Service Request
            </Button> */}
          </Space>
        }
        bodyStyle={{ padding: 0 }}
        style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}
      >
        <Table columns={columns} dataSource={services} bordered loading={loading} />
      </Card>
    </div>
  );
};

export default RequestedServiceTable;
