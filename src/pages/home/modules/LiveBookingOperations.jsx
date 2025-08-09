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

const { Text } = Typography;

const LiveBookingOperations = () => {
  const serviceConfig = {
    cleaning: {
      icon: <MdOutlineCleaningServices className="text-blue-600" />,
      name: 'House Cleaning',
      color: '#1976D2',
    },
    plumbing: {
      icon: <MdOutlinePlumbing className="text-green-600" />,
      name: 'Plumbing',
      color: '#388E3C',
    },
    electrical: {
      icon: <MdOutlineElectricalServices className="text-yellow-600" />,
      name: 'Electrical',
      color: '#FBC02D',
    },
    ac_repair: {
      icon: <MdOutlineAcUnit className="text-cyan-600" />,
      name: 'AC Repair',
      color: '#00ACC1',
    },
    handyman: {
      icon: <MdOutlineHandyman className="text-orange-600" />,
      name: 'Handyman',
      color: '#F57C00',
    },
  };

  // Booking status configuration
  const statusConfig = {
    pending: { color: '#faad14', icon: <MdOutlinePendingActions />, text: 'Pending Assignment' },
    assigned: { color: '#1890ff', icon: <MdOutlineSchedule />, text: 'Assigned' },
    in_progress: { color: '#722ed1', icon: <FiActivity />, text: 'In Progress' },
    completed: { color: '#52c41a', icon: <MdOutlineCheckCircle />, text: 'Completed' },
    cancelled: { color: '#ff4d4f', icon: <MdOutlineCancel />, text: 'Cancelled' },
  };

  const priorityConfig = {
    high: { color: '#ff4d4f', text: 'High' },
    medium: { color: '#faad14', text: 'Medium' },
    low: { color: '#52c41a', text: 'Low' },
  };

  const liveBookingsData = [
    {
      key: '1',
      bookingId: 'HK-2024-08-001',
      serviceType: 'cleaning',
      customerName: 'Priya Sharma',
      customerLocation: 'Koramangala, Bangalore',
      vendorName: 'Rajesh Kumar',
      vendorRating: 4.8,
      scheduledTime: '2024-08-09 15:30',
      amount: '₹899',
      status: 'in_progress',
      priority: 'high',
      estimatedDuration: '2 hours',
    },
    {
      key: '2',
      bookingId: 'HK-2024-08-002',
      serviceType: 'plumbing',
      customerName: 'Amit Patel',
      customerLocation: 'Whitefield, Bangalore',
      vendorName: 'Suresh Singh',
      vendorRating: 4.6,
      scheduledTime: '2024-08-09 14:00',
      amount: '₹1,299',
      status: 'assigned',
      priority: 'medium',
      estimatedDuration: '1.5 hours',
    },
    {
      key: '3',
      bookingId: 'HK-2024-08-003',
      serviceType: 'electrical',
      customerName: 'Sneha Reddy',
      customerLocation: 'HSR Layout, Bangalore',
      vendorName: 'Vikram Mehta',
      vendorRating: 4.9,
      scheduledTime: '2024-08-09 16:45',
      amount: '₹1,599',
      status: 'completed',
      priority: 'low',
      estimatedDuration: '1 hour',
    },
    {
      key: '4',
      bookingId: 'HK-2024-08-004',
      serviceType: 'ac_repair',
      customerName: 'Ravi Gupta',
      customerLocation: 'Indiranagar, Bangalore',
      vendorName: 'Arjun Nair',
      vendorRating: 4.7,
      scheduledTime: '2024-08-09 11:30',
      amount: '₹2,199',
      status: 'cancelled',
      priority: 'high',
      estimatedDuration: '2.5 hours',
    },
    {
      key: '5',
      bookingId: 'HK-2024-08-005',
      serviceType: 'handyman',
      customerName: 'Deepika Joshi',
      customerLocation: 'Jayanagar, Bangalore',
      vendorName: 'Manoj Yadav',
      vendorRating: 4.5,
      scheduledTime: '2024-08-09 10:15',
      amount: '₹749',
      status: 'pending',
      priority: 'medium',
      estimatedDuration: '1 hour',
    },
  ];
  // Enhanced table columns for Homekrew bookings
  const columns = [
    {
      title: 'Booking Details',
      key: 'booking',
      width: 200,
      render: (_, record) => (
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            {serviceConfig[record.serviceType].icon}
            <Text className="text-[#1976D2] font-medium cursor-pointer hover:underline text-sm">
              {record.bookingId}
            </Text>
          </div>
          <Text className="text-gray-600 text-xs">{serviceConfig[record.serviceType].name}</Text>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <BiTime size={12} />
            <span>{record.estimatedDuration}</span>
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
      title: 'Scheduled Time',
      dataIndex: 'scheduledTime',
      key: 'time',
      width: 130,
      render: (scheduledTime) => (
        <div className="flex flex-col">
          <Text className="text-[#252C58] font-medium text-sm">{scheduledTime.split(' ')[1]}</Text>
          <Text className="text-gray-500 text-xs">{scheduledTime.split(' ')[0]}</Text>
        </div>
      ),
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      width: 100,
      render: (amount) => <Text className="text-[#252C58] font-semibold">{amount}</Text>,
    },
    {
      title: 'Priority',
      dataIndex: 'priority',
      key: 'priority',
      width: 80,
      render: (priority) => (
        <Tag color={priorityConfig[priority].color} className="border-0 font-medium text-xs">
          {priorityConfig[priority].text}
        </Tag>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 130,
      render: (status) => (
        <Badge
          status="processing"
          color={statusConfig[status].color}
          text={<span className="text-[#252C58] font-medium text-xs ml-1">{statusConfig[status].text}</span>}
        />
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
        <div className="flex items-center  gap-4 w-full">
          <span>Live Booking Operations</span>
          <div className="flex items-center gap-2">
            <Badge count={liveBookingsData.length} color="#1976D2" size="small">
              <Button icon={<FiActivity className="animate-pulse" />} />
            </Badge>
          </div>
        </div>
      }
      extra={
        <Space>
          <Button type="primary" icon={<BiCloudDownload />} className="flex items-center">
            All Bookings
          </Button>
        </Space>
      }
      className="h-full hover:shadow-lg transition-shadow duration-300"
      styles={{
        body: { padding: '0' },
        header: { padding: '16px', borderBottom: '1px solid #f0f0f0' },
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
        size="small"
        pagination={false}
        scroll={{ x: 1000 }}
        className="homekrew-booking-table"
        rowClassName={(record) =>
          `hover:bg-blue-50 transition-colors duration-200 ${record.status === 'in_progress' ? 'bg-purple-50' : ''}`
        }
      />

      {/* Booking Summary Footer */}
      <div className="px-4 py-3 bg-gradient-to-r from-blue-50 to-purple-50 border-t border-gray-200">
        <Row gutter={[16, 8]} align="middle">
          <Col span={12}>
            <Text className="text-sm text-gray-600">Showing {liveBookingsData.length} active bookings</Text>
          </Col>
          <Col span={12} className="text-right">
            <Space>
              <Button type="link" size="small" className="text-[#1976D2]">
                Emergency Queue (2)
              </Button>
              <Button type="link" size="small" className="text-[#1976D2]">
                View All Operations →
              </Button>
            </Space>
          </Col>
        </Row>
      </div>
    </Card>
  );
};

export default LiveBookingOperations;
