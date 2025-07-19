import { Button, Card, Flex, Space, Table, Tag } from 'antd';
import React, { useEffect, useState } from 'react';
import { TiPlusOutline } from 'react-icons/ti';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';
// import { deleteService, fetchServices, updateServiceStatus } from '../apis';
import { CornerRightDown } from 'lucide-react';
import { capitalize } from 'lodash';
import DeleteWithConfirmation from '../DeleteWithConfirmation';
import DateRange from '../DateRange';
import { useServiceStore } from '../../features/services/store';
import { formatAddress } from '../../utils/helpers/formateAddress';

const RequestedServiceTable = ({ tableData = [] }) => {
  const navigate = useNavigate();
  // const { services, setServices } = useServiceStore();
  const [dateRange, setDateRange] = useState([
    dayjs(new Date().setHours(0, 0, 0)),
    dayjs(new Date().setHours(23, 59, 59)),
  ]);
  const [loading, setLoading] = useState(false);

  const handleFetchServices = () => {
    setLoading(true);
    // fetchServices('pending', setServices, dateRange[0], dateRange[1]).finally(() => setLoading(false));
  };

  useEffect(() => {
    // handleFetchServices();
  }, [dateRange]);

  // const handleUpdateService = async (data) => {
  //   setLoading(true);
  //   updateServiceStatus(data)
  //     .then(() => {
  //       handleFetchServices();
  //     })
  //     .finally(() => setLoading(false));
  // };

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
      render: (record) => (
        <Flex vertical gap={3}>
          <Flex>
            <Tag color="blue" className="w-fit">
              {record.serviceTemplate?.category?.name}
            </Tag>
            <CornerRightDown size={18} />
          </Flex>
          <Flex>
            <Tag color="green" className="w-fit">
              {record.serviceTemplate?.subCategory?.name}
            </Tag>
            <CornerRightDown size={18} />
          </Flex>
          {record.serviceTemplate?.childCategory?.name && (
            <Tag color="purple" className="w-fit">
              {record.serviceTemplate?.childCategory?.name}
            </Tag>
          )}
        </Flex>
      ),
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
          <Button size="small" onClick={() => navigate(`/service/view/${record._id}`)}>
            View
          </Button>
          <Button type="primary" size="small" onClick={() => navigate(`/service/edit/${record._id}`)}>
            Edit
          </Button>
          <Button
            type="primary"
            size="small"
            onClick={() =>
              handleUpdateService({
                serviceId: record._id,
                vendorId: record?.vendor?._id,
                status: 'approved',
              })
            }
          >
            Approve
          </Button>
          <DeleteWithConfirmation
            title="vendor service"
            onConfirm={() => deleteService(record.vendor?._id, record._id).then(() => handleFetchServices())}
          />
        </Space>
      ),
      width: '10%',
    },
  ];

  const services = tableData; // This should be replaced with the actual services data from the store or API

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
