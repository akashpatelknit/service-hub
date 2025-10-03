import { Card, Table, Space, Button, Badge, Row, Col, Tooltip, Dropdown, Typography, Menu, Tag } from 'antd';
import { BiCloudDownload, BiDotsVerticalRounded, BiTime, BiPhone, BiMessage, BiMapPin } from 'react-icons/bi';
import {
  MdOutlineHandyman,
  MdOutlineCleaningServices,
  MdOutlineElectricalServices,
  MdOutlinePlumbing,
  MdOutlineAcUnit,
  MdOutlinePendingActions,
  MdOutlineCheckCircle,
  MdOutlineCancel,
  MdOutlineSchedule,
} from 'react-icons/md';
import { FiStar, FiActivity } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useDataFetch } from '@/hooks/useData';
import { ENDPOINTS } from '@/apis/endpoints';
import dayjs from 'dayjs';
import { IndianRupee } from 'lucide-react';

const { Text } = Typography;

const LiveBookingOperations = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useDataFetch(ENDPOINTS.BOOKINGS.ACTIVE_BOOKINGS);

  const statusConfig = {
    pending: { color: '#faad14', icon: <MdOutlinePendingActions />, text: 'Pending Assignment' },
    vendor_assigned: { color: '#1890ff', icon: <MdOutlineSchedule />, text: 'Assigned' },
    in_progress: { color: '#722ed1', icon: <FiActivity />, text: 'In Progress' },
    completed: { color: '#52c41a', icon: <MdOutlineCheckCircle />, text: 'Completed' },
    cancelled: { color: '#ff4d4f', icon: <MdOutlineCancel />, text: 'Cancelled' },
  };

  const liveBookingsData = data || [];

  const columns = [
    {
      title: 'Booking Details',
      key: 'booking',
      width: 220,
      render: (_, record) => (
        <div className="flex flex-col gap-1">
          <Text className="text-[#1976D2] font-medium text-sm">{record?.serviceType}</Text>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <BiTime size={12} />
            <span>{record.slot}</span>
          </div>
        </div>
      ),
    },
    {
      title: 'Customer Info',
      key: 'customer',
      width: 180,
      render: (_, record) => (
        <div className="flex flex-col gap-1">
          <Text className="text-[#252C58] font-medium text-sm">{record.customerName}</Text>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <BiMapPin size={12} />
            <span className="truncate">{record.customerLocation}</span>
          </div>
        </div>
      ),
    },
    {
      title: 'Service Provider',
      key: 'vendor',
      width: 150,
      render: (_, record) => (
        <div className="flex flex-col gap-1">
          <Text className="text-[#252C58] font-medium text-sm">{record.vendorName}</Text>
          <div className="flex items-center gap-1">
            <FiStar className="text-yellow-500" size={12} />
            <Text className="text-xs text-gray-600">{record.vendorRating}</Text>
          </div>
        </div>
      ),
    },
    {
      title: 'Time',
      dataIndex: 'scheduledTime',
      key: 'time',
      width: 130,
      render: (scheduledTime) => <div className="flex flex-col">{dayjs(scheduledTime).format('DD/MM/YYYY')}</div>,
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      width: 100,
      render: (amount) => <Text className="text-[#252C58] font-semibold">₹ {amount}</Text>,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 130,
      render: (status) => (
        <div className="flex items-center gap-2">
          <Badge status="processing" color={statusConfig[status]?.color} />
          <span className="text-[#252C58] font-medium text-xs ml-1 capitalize">{status}</span>
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 80,
      render: (_, record) => (
        <Space>
          <Tooltip title="Call Customer">
            <Button
              type="text"
              size="small"
              icon={<BiPhone />}
              className="flex items-center justify-center text-green-600"
            />
          </Tooltip>
          <Tooltip title="Message">
            <Button
              type="text"
              size="small"
              icon={<BiMessage />}
              className="flex items-center justify-center text-blue-600"
            />
          </Tooltip>
          <Dropdown
            overlay={
              <Menu>
                <Menu.Item key="view">View Details</Menu.Item>
                <Menu.Item key="reassign">Reassign Vendor</Menu.Item>
                <Menu.Item key="cancel">Cancel Booking</Menu.Item>
              </Menu>
            }
            trigger={['click']}
          >
            <Button
              type="text"
              size="small"
              icon={<BiDotsVerticalRounded />}
              className="flex items-center justify-center"
            />
          </Dropdown>
        </Space>
      ),
    },
  ];

  return (
    <Card
      title={
        <div className="flex items-center  gap-4 w-full p-0">
          Active Booking <Tag>{liveBookingsData.length}</Tag>
        </div>
      }
      extra={
        <Space>
          <Button type="primary" onClick={() => navigate('/bookings')} className="flex items-center">
            All Bookings
          </Button>
        </Space>
      }
      className="h-full hover:shadow-lg transition-shadow duration-300"
      styles={{
        header: { padding: '16px', borderBottom: '1px solid #f0f0f0' },
        body: { padding: 0 },
      }}
      style={{
        borderRadius: '12px',
        border: '1px solid #e0e0e0',
        overflow: 'hidden',
      }}
    >
      <Table
        columns={columns}
        dataSource={liveBookingsData}
        pagination={false}
        scroll={{ x: 1000 }}
        bordered={true}
        loading={isLoading}
        rowClassName={(record) =>
          `hover:bg-blue-50 transition-colors duration-200 ${record.status === 'in_progress' ? 'bg-purple-50' : ''}`
        }
      />
    </Card>
  );
};

export default LiveBookingOperations;
