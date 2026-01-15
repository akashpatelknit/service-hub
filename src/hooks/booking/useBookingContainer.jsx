import { useState } from 'react';
import { Tag, Avatar, Button, Space } from 'antd';
import {
  CalendarOutlined,
  UserOutlined,
  ShopOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  CloseCircleOutlined,
  PhoneOutlined,
  HistoryOutlined,
  WarningOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import useModalHandler from '@/hooks/useModal';
import { useMutate } from '@/hooks/useMutate';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import { MdCancel } from 'react-icons/md';
import { ENDPOINTS } from '@/apis/endpoints';

const useBookingContainer = (refetch) => {
  const navigate = useNavigate();
  const [isOpen, toggleModal] = useModalHandler();
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [vendorFilter, setVendorFilter] = useState('all');
  const [priceRange, setPriceRange] = useState([null, null]);
  const [dateRange, setDateRange] = useState(null);

  const { mutate: cancleBooking } = useMutate('PUT', {
    invalidateKeys: 'bookings',
    onSuccess: () => {
      message.success('Booking cancelled successfully');
      refetch();
    },
  });

  const statusConfig = {
    pending: {
      color: 'orange',
      icon: <ClockCircleOutlined />,
      label: 'Pending',
      priority: 1,
      description: 'Awaiting confirmation',
    },
    vendor_assigned: {
      color: 'blue',
      icon: <CheckCircleOutlined />,
      label: 'Assigned',
      priority: 2,
      description: 'Booking confirmed',
    },
    ongoing: {
      color: 'processing',
      icon: <ExclamationCircleOutlined />,
      label: 'Ongoing',
      priority: 3,
      description: 'Service in progress',
    },
    completed: {
      color: 'success',
      icon: <CheckCircleOutlined />,
      label: 'Completed',
      priority: 4,
      description: 'Service completed',
    },
    cancelled: {
      color: 'error',
      icon: <CloseCircleOutlined />,
      label: 'Cancelled',
      priority: 5,
      description: 'Booking cancelled',
    },
    cancelled_by_admin: {
      color: 'red',
      icon: <CloseCircleOutlined />,
      label: 'Cancelled',
      priority: 5,
      description: 'Booking cancelled by admin',
    },
    expired: {
      color: 'gray',
      icon: <CloseCircleOutlined />,
      label: 'Expired',
      priority: 5,
      description: 'Booking expired',
    },
  };

  const paymentStatusConfig = {
    unpaid: {
      color: 'error',
      label: 'Unpaid',
      icon: <WarningOutlined />,
      description: 'Payment pending',
    },
    paid: {
      color: 'success',
      label: 'Paid',
      icon: <CheckCircleOutlined />,
      description: 'Payment completed',
    },
    refunded: {
      color: 'processing',
      label: 'Refunded',
      icon: <HistoryOutlined />,
      description: 'Payment refunded',
    },
    failed: {
      color: 'error',
      label: 'Failed',
      icon: <CloseCircleOutlined />,
      description: 'Payment failed',
    },
    pending: {
      color: 'warning',
      label: 'Pending',
      icon: <ClockCircleOutlined />,
      description: 'Payment processing',
    },
  };

  const columns = [
    {
      title: 'Booking ID',
      dataIndex: 'bookingId',
      width: 150,
      fixed: 'left',
    },
    {
      title: 'Customer',
      dataIndex: 'customer',
      key: 'customer',
      width: 200,
      fixed: 'left',
      render: (customer) => (
        <div className="flex items-center gap-3">
          <Avatar size={32} icon={<UserOutlined />} className="bg-blue-500" src={customer?.avatar} />
          <div>
            <div className="font-medium text-gray-900">{customer?.name}</div>
            <div className="text-xs text-gray-500 flex items-center gap-1">
              <PhoneOutlined className="text-xs" />
              {customer?.phone}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Vendor',
      dataIndex: 'vendor',
      key: 'vendor',
      width: 200,
      render: (vendor) => (
        <div className="flex items-center gap-3">
          {!vendor ? (
            <div className="flex items-center gap-2 text-gray-500">
              <Avatar size={32} icon={<ShopOutlined />} className="bg-gray-400" src={vendor?.selfieImage} />
              <span className="text-sm">Not Assigned</span>
            </div>
          ) : (
            <>
              <Avatar src={vendor?.selfieImage} size={32} icon={<ShopOutlined />} className="bg-green-500" />
              <div>
                <div className="font-medium text-gray-900">{vendor?.name}</div>
                <div className="text-xs text-gray-500 flex items-center gap-1">
                  <PhoneOutlined className="text-xs" />
                  {vendor?.phone}
                </div>
              </div>
            </>
          )}
        </div>
      ),
    },
    {
      title: 'Service',
      dataIndex: 'service',
      key: 'service',
      width: 150,
      render: (service) => <div className="font-medium text-gray-800">{service?.title}</div>,
    },
    {
      title: 'Schedule',
      key: 'timing',
      dataIndex: 'timing',
      width: 180,
      render: (timing) => (
        <div className="space-y-1">
          <div className="flex items-center gap-1 text-sm font-medium">
            <CalendarOutlined className="text-blue-500" />
            {dayjs(timing?.scheduledDate).format('DD/MM/YYYY')}
          </div>
          <div className="flex items-center gap-1 text-xs">
            <ClockCircleOutlined />
            {timing?.slot}
          </div>
        </div>
      ),
    },
    {
      title: 'Price',
      dataIndex: 'pricing',
      key: 'pricing',
      width: 120,
      render: (_, record) => (
        <div className="font-semibold text-green-600 flex items-center gap-1">
          ₹{record?.pricing?.totalAmount?.toFixed(2)}
        </div>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 130,
      render: (status) => {
        const config = statusConfig[status?.current] || statusConfig.pending;
        return (
          <Tag color={config.color} icon={config.icon} className="font-medium">
            {config.label}
          </Tag>
        );
      },
    },
    {
      title: 'Payment',
      dataIndex: 'paymentStatus',
      key: 'paymentStatus',
      width: 120,
      render: (paymentStatus) => {
        const config = paymentStatusConfig[paymentStatus] || paymentStatusConfig.pending;
        return (
          <Tag color={config.color} className="font-medium">
            {config.label}
          </Tag>
        );
      },
    },
    // {
    //   title: 'Address',
    //   key: 'location',
    //   dataIndex: 'location',
    //   width: 200,
    //   render: (location) => `${location?.address}`,
    // },
    {
      title: 'Actions',
      key: 'actions',
      width: 110,
      fixed: 'right',
      render: (_, record) => (
        <Space>
          <Button
            icon={<EyeOutlined />}
            size="small"
            onClick={() => {
              setSelectedBooking(record);
              toggleModal();
            }}
          />
          <Button
            icon={<MdCancel />}
            className="text-red-600"
            size="small"
            disabled={
              record.status.current === 'cancelled' ||
              record.status.current === 'cancelled_by_admin' ||
              record.status.current === 'completed'
            }
            onClick={() => {
              cancleBooking({
                endpoint: ENDPOINTS.BOOKINGS.CANCEL_BOOKING(record.id),
                data: {},
              });
              refetch();
            }}
          />
        </Space>
      ),
    },
  ];

  return {
    // Modal state
    isOpen,
    toggleModal,
    selectedBooking,
    setSelectedBooking,

    // Filter state
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    paymentFilter,
    setPaymentFilter,
    serviceFilter,
    setServiceFilter,
    vendorFilter,
    setVendorFilter,
    priceRange,
    setPriceRange,
    dateRange,
    setDateRange,

    // Table configuration
    columns,
  };
};

export default useBookingContainer;
