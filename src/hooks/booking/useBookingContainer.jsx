import { useState, useMemo } from 'react';
import { Button, Tag, Avatar, Dropdown, Menu, notification } from 'antd';
import {
  SearchOutlined,
  EyeOutlined,
  EditOutlined,
  MoreOutlined,
  CalendarOutlined,
  UserOutlined,
  ShopOutlined,
  DollarOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  CloseCircleOutlined,
  PhoneOutlined,
  MessageOutlined,
  FileTextOutlined,
  HistoryOutlined,
  PrinterOutlined,
  MailOutlined,
  StarOutlined,
  CopyOutlined,
  ExportOutlined,
  SyncOutlined,
  PlayCircleOutlined,
  PauseCircleOutlined,
  BellOutlined,
  WarningOutlined,
} from '@ant-design/icons';
import useModalHandler from '@/hooks/useModal';
import { useMutate } from '@/hooks/useMutate';
import { useNavigate } from 'react-router-dom';
import DeleteWithConfirmation from '@/components/DeleteWithConfirmation';
import dayjs from 'dayjs';

const useBookingContainer = () => {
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

  const { mutate } = useMutate('PATCH', {
    invalidateKeys: 'bookings',
  });

  const { mutate: deleteBooking } = useMutate('DELETE', {
    invalidateKeys: 'bookings',
  });

  // Status configurations
  const statusConfig = {
    pending: {
      color: 'orange',
      icon: <ClockCircleOutlined />,
      label: 'Pending',
      priority: 1,
      description: 'Awaiting confirmation',
    },
    confirmed: {
      color: 'blue',
      icon: <CheckCircleOutlined />,
      label: 'Confirmed',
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
    canceled: {
      color: 'error',
      icon: <CloseCircleOutlined />,
      label: 'Cancelled',
      priority: 5,
      description: 'Booking cancelled',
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

  const priorityConfig = {
    low: { color: 'green', label: 'Low' },
    medium: { color: 'orange', label: 'Medium' },
    high: { color: 'red', label: 'High' },
    urgent: { color: 'purple', label: 'Urgent' },
  };

  // Helper functions
  const formatDate = (date) => {
    if (!date) return 'N/A';
    return dayjs(date).format('MMM DD, YYYY');
  };

  const formatDateTime = (date) => {
    if (!date) return 'N/A';
    return dayjs(date).format('MMM DD, YYYY HH:mm');
  };

  const getBookingAge = (createdAt) => {
    if (!createdAt) return 'Unknown';
    return dayjs().diff(dayjs(createdAt), 'days');
  };

  const isOverdue = (date, status) => {
    if (!date || status === 'completed' || status === 'cancelled' || status === 'canceled') return false;
    return dayjs(date).isBefore(dayjs(), 'day');
  };

  const getUrgencyLevel = (booking) => {
    const bookingDate = dayjs(booking.date);
    const now = dayjs();
    const hoursUntil = bookingDate.diff(now, 'hours');

    if (hoursUntil < 2 && booking.status === 'confirmed') return 'urgent';
    if (hoursUntil < 12 && booking.status === 'confirmed') return 'high';
    if (hoursUntil < 24 && booking.status === 'pending') return 'high';
    return booking.priority || 'medium';
  };

  const calculateRevenue = (bookings) => {
    return bookings
      .filter((booking) => booking.paymentStatus === 'paid')
      .reduce((sum, booking) => sum + (booking.price || 0), 0);
  };

  // Action handlers
  const handleViewDetails = (booking) => {
    navigate(`/bookings/${booking._id}`);
  };

  const handleEditBooking = (booking) => {
    setSelectedBooking(booking);
    toggleModal();
  };

  const handleContactUser = (booking) => {
    if (booking.user?.phoneNumber) {
      window.open(`tel:${booking.user.phoneNumber}`, '_self');
    } else {
      notification.error({
        message: 'No Phone Number',
        description: 'User phone number is not available.',
      });
    }
  };

  const handleContactVendor = (booking) => {
    if (booking.vendor?.phoneNumber) {
      window.open(`tel:${booking.vendor.phoneNumber}`, '_self');
    } else {
      notification.error({
        message: 'No Phone Number',
        description: 'Vendor phone number is not available.',
      });
    }
  };

  const handleEmailUser = (booking) => {
    if (booking.user?.email) {
      window.open(
        `mailto:${booking.user.email}?subject=Regarding Booking ${booking.bookingId || booking._id}`,
        '_self'
      );
    } else {
      notification.error({
        message: 'No Email',
        description: 'User email is not available.',
      });
    }
  };

  const handleEmailVendor = (booking) => {
    if (booking.vendor?.email) {
      window.open(
        `mailto:${booking.vendor.email}?subject=Regarding Booking ${booking.bookingId || booking._id}`,
        '_self'
      );
    } else {
      notification.error({
        message: 'No Email',
        description: 'Vendor email is not available.',
      });
    }
  };

  const handleUpdateStatus = async (booking, newStatus) => {
    try {
      await mutate({
        endpoint: `/bookings/${booking._id}/status`,
        data: { status: newStatus },
      });
      notification.success({
        message: 'Status Updated',
        description: `Booking status updated to ${newStatus}`,
      });
    } catch (error) {
      notification.error({
        message: 'Update Failed',
        description: 'Failed to update booking status.',
      });
    }
  };

  const handleUpdatePaymentStatus = async (booking, newPaymentStatus) => {
    try {
      await mutate({
        endpoint: `/bookings/${booking._id}/payment-status`,
        data: { paymentStatus: newPaymentStatus },
      });
      notification.success({
        message: 'Payment Status Updated',
        description: `Payment status updated to ${newPaymentStatus}`,
      });
    } catch (error) {
      notification.error({
        message: 'Update Failed',
        description: 'Failed to update payment status.',
      });
    }
  };

  const handleReschedule = (booking) => {
    navigate(`/bookings/${booking._id}/reschedule`);
  };

  const handleAssignVendor = (booking) => {
    navigate(`/bookings/${booking._id}/assign-vendor`);
  };

  const handleDuplicate = (booking) => {
    const duplicateData = {
      ...booking,
      _id: undefined,
      bookingId: undefined,
      status: 'pending',
      paymentStatus: 'unpaid',
      date: dayjs().add(1, 'day').toISOString(),
    };
    navigate('/bookings/create', { state: { duplicateData } });
  };

  const handlePrintReceipt = (booking) => {
    window.open(`/bookings/${booking._id}/receipt`, '_blank');
  };

  const handleGenerateInvoice = (booking) => {
    window.open(`/bookings/${booking._id}/invoice`, '_blank');
  };

  const handleSendReminder = async (booking) => {
    try {
      await mutate({
        endpoint: `/bookings/${booking._id}/send-reminder`,
        data: {},
      });
      notification.success({
        message: 'Reminder Sent',
        description: 'Reminder notification sent successfully.',
      });
    } catch (error) {
      notification.error({
        message: 'Failed to Send Reminder',
        description: 'Could not send reminder notification.',
      });
    }
  };

  const handleViewHistory = (booking) => {
    navigate(`/bookings/${booking._id}/history`);
  };

  const handleAddNotes = (booking) => {
    navigate(`/bookings/${booking._id}/notes`);
  };

  const handleRefund = (booking) => {
    navigate(`/bookings/${booking._id}/refund`);
  };

  // Get action menu items
  const getActionMenuItems = (record) => {
    const menuItems = [
      {
        key: 'view',
        icon: <EyeOutlined />,
        label: 'View Details',
        onClick: () => handleViewDetails(record),
      },
      {
        key: 'edit',
        icon: <EditOutlined />,
        label: 'Edit Booking',
        onClick: () => handleEditBooking(record),
      },
      {
        type: 'divider',
      },
      {
        key: 'contact-user',
        icon: <PhoneOutlined />,
        label: 'Call User',
        onClick: () => handleContactUser(record),
        disabled: !record.user?.phoneNumber,
      },
      {
        key: 'email-user',
        icon: <MailOutlined />,
        label: 'Email User',
        onClick: () => handleEmailUser(record),
        disabled: !record.user?.email,
      },
    ];

    // Add vendor contact options if vendor exists
    if (record.vendor) {
      menuItems.push(
        {
          key: 'contact-vendor',
          icon: <ShopOutlined />,
          label: 'Call Vendor',
          onClick: () => handleContactVendor(record),
          disabled: !record.vendor?.phoneNumber,
        },
        {
          key: 'email-vendor',
          icon: <MailOutlined />,
          label: 'Email Vendor',
          onClick: () => handleEmailVendor(record),
          disabled: !record.vendor?.email,
        }
      );
    } else {
      menuItems.push({
        key: 'assign-vendor',
        icon: <UserOutlined />,
        label: 'Assign Vendor',
        onClick: () => handleAssignVendor(record),
      });
    }

    menuItems.push(
      {
        type: 'divider',
      },
      {
        key: 'reschedule',
        icon: <CalendarOutlined />,
        label: 'Reschedule',
        onClick: () => handleReschedule(record),
        disabled: record.status === 'completed' || record.status === 'cancelled',
      },
      {
        key: 'send-reminder',
        icon: <BellOutlined />,
        label: 'Send Reminder',
        onClick: () => handleSendReminder(record),
        disabled: record.status === 'completed' || record.status === 'cancelled',
      }
    );

    // Status update submenu
    const statusSubmenu = {
      key: 'update-status',
      icon: <SyncOutlined />,
      label: 'Update Status',
      children: Object.keys(statusConfig)
        .filter((status) => status !== record.status)
        .map((status) => ({
          key: `status-${status}`,
          label: statusConfig[status].label,
          icon: statusConfig[status].icon,
          onClick: () => handleUpdateStatus(record, status),
        })),
    };

    // Payment status update submenu
    const paymentSubmenu = {
      key: 'update-payment',
      icon: <DollarOutlined />,
      label: 'Update Payment',
      children: Object.keys(paymentStatusConfig)
        .filter((status) => status !== record.paymentStatus)
        .map((status) => ({
          key: `payment-${status}`,
          label: paymentStatusConfig[status].label,
          icon: paymentStatusConfig[status].icon,
          onClick: () => handleUpdatePaymentStatus(record, status),
        })),
    };

    menuItems.push(statusSubmenu, paymentSubmenu);

    menuItems.push(
      {
        type: 'divider',
      },
      {
        key: 'print-receipt',
        icon: <PrinterOutlined />,
        label: 'Print Receipt',
        onClick: () => handlePrintReceipt(record),
        disabled: record.paymentStatus !== 'paid',
      },
      {
        key: 'generate-invoice',
        icon: <FileTextOutlined />,
        label: 'Generate Invoice',
        onClick: () => handleGenerateInvoice(record),
      },
      {
        key: 'duplicate',
        icon: <CopyOutlined />,
        label: 'Duplicate Booking',
        onClick: () => handleDuplicate(record),
      },
      {
        type: 'divider',
      },
      {
        key: 'view-history',
        icon: <HistoryOutlined />,
        label: 'View History',
        onClick: () => handleViewHistory(record),
      },
      {
        key: 'add-notes',
        icon: <FileTextOutlined />,
        label: 'Add Notes',
        onClick: () => handleAddNotes(record),
      }
    );

    // Add refund option for paid bookings
    if (record.paymentStatus === 'paid' && record.status !== 'completed') {
      menuItems.push({
        key: 'refund',
        icon: <HistoryOutlined />,
        label: 'Process Refund',
        onClick: () => handleRefund(record),
        danger: true,
      });
    }

    return menuItems;
  };

  // Table columns
  const columns = [
    {
      title: 'ID',
      dataIndex: 'bookingId',
      key: 'bookingId',
      width: 120,
      render: (id, record) => <div className="font-medium text-blue-600">{id || `BK${record._id?.slice(-3)}`}</div>,
      sorter: (a, b) => (a.bookingId || '').localeCompare(b.bookingId || ''),
    },
    {
      title: 'Customer',
      dataIndex: 'user',
      key: 'user',
      width: 200,
      render: (user) => (
        <div className="flex items-center gap-3">
          <Avatar size={32} icon={<UserOutlined />} className="bg-blue-500" />
          <div>
            <div className="font-medium text-gray-900">
              {user?.firstName} {user?.lastName}
            </div>
            <div className="text-xs text-gray-500 flex items-center gap-1">
              <PhoneOutlined className="text-xs" />
              {user?.phoneNumber}
            </div>
          </div>
        </div>
      ),
      sorter: (a, b) => (a.user?.firstName || '').localeCompare(b.user?.firstName || ''),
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
              <Avatar size={32} icon={<ShopOutlined />} className="bg-gray-400" />
              <span className="text-sm">Not Assigned</span>
            </div>
          ) : (
            <>
              <Avatar size={32} icon={<ShopOutlined />} className="bg-green-500" />
              <div>
                <div className="font-medium text-gray-900">
                  {vendor?.firstName} {vendor?.lastName}
                </div>
                <div className="text-xs text-gray-500 flex items-center gap-1">
                  <PhoneOutlined className="text-xs" />
                  {vendor?.phoneNumber}
                </div>
              </div>
            </>
          )}
        </div>
      ),
      sorter: (a, b) => (a.vendor?.firstName || '').localeCompare(b.vendor?.firstName || ''),
    },
    {
      title: 'Service',
      dataIndex: ['service', 'name'],
      key: 'service',
      width: 150,
      render: (serviceName) => <div className="font-medium text-gray-800">{serviceName}</div>,
      sorter: (a, b) => (a.service?.name || '').localeCompare(b.service?.name || ''),
    },
    {
      title: 'Schedule',
      key: 'schedule',
      width: 180,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex items-center gap-1 text-sm font-medium">
            <CalendarOutlined className="text-blue-500" />
            {new Date(record.date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-600">
            <ClockCircleOutlined />
            {record.timeSlot}
          </div>
        </div>
      ),
      sorter: (a, b) => new Date(a.date) - new Date(b.date),
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      width: 120,
      render: (price) => (
        <div className="font-semibold text-green-600 flex items-center gap-1">
          <DollarOutlined />₹{price?.toFixed(2)}
        </div>
      ),
      sorter: (a, b) => (a.price || 0) - (b.price || 0),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 130,
      render: (status) => {
        const config = statusConfig[status] || statusConfig.pending;
        return (
          <Tag color={config.color} icon={config.icon} className="font-medium">
            {config.label}
          </Tag>
        );
      },
      filters: Object.keys(statusConfig).map((key) => ({
        text: statusConfig[key].label,
        value: key,
      })),
      onFilter: (value, record) => record.status === value,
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
      filters: Object.keys(paymentStatusConfig).map((key) => ({
        text: paymentStatusConfig[key].label,
        value: key,
      })),
      onFilter: (value, record) => record.paymentStatus === value,
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 80,
      fixed: 'right',
      render: (_, record) => (
        <Dropdown menu={{ items: getActionMenuItems(record) }} trigger={['click']} placement="bottomRight">
          <Button type="text" icon={<MoreOutlined />} className="flex items-center justify-center" />
        </Dropdown>
      ),
    },
  ];


  // Advanced filtering logic
  const getFilteredData = (data) => {
    let filtered = data;

    // Search filter
    if (search) {
      const searchTerm = search.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item?.user?.firstName?.toLowerCase().includes(searchTerm) ||
          item?.user?.lastName?.toLowerCase().includes(searchTerm) ||
          item?.user?.email?.toLowerCase().includes(searchTerm) ||
          item?.user?.phoneNumber?.toLowerCase().includes(searchTerm) ||
          item?.vendor?.firstName?.toLowerCase().includes(searchTerm) ||
          item?.vendor?.lastName?.toLowerCase().includes(searchTerm) ||
          item?.vendor?.email?.toLowerCase().includes(searchTerm) ||
          item?.vendor?.phoneNumber?.toLowerCase().includes(searchTerm) ||
          item?.service?.name?.toLowerCase().includes(searchTerm) ||
          item?.bookingId?.toLowerCase().includes(searchTerm)
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter((item) => item.status === statusFilter);
    }

    // Payment filter
    if (paymentFilter !== 'all') {
      filtered = filtered.filter((item) => item.paymentStatus === paymentFilter);
    }

    // Service filter
    if (serviceFilter !== 'all') {
      filtered = filtered.filter((item) => item.service?.name === serviceFilter);
    }

    // Vendor filter
    if (vendorFilter !== 'all') {
      if (vendorFilter === 'assigned') {
        filtered = filtered.filter((item) => !!item.vendor);
      } else if (vendorFilter === 'not_assigned') {
        filtered = filtered.filter((item) => !item.vendor);
      }
    }

    // Price range filter
    if (priceRange[0] !== null || priceRange[1] !== null) {
      filtered = filtered.filter((item) => {
        const price = item.price || 0;
        const min = priceRange[0] || 0;
        const max = priceRange[1] || Infinity;
        return price >= min && price <= max;
      });
    }

    // Date range filter
    if (dateRange && dateRange[0] && dateRange[1]) {
      filtered = filtered.filter((item) => {
        const bookingDate = dayjs(item.date);
        return bookingDate.isAfter(dateRange[0]) && bookingDate.isBefore(dateRange[1].add(1, 'day'));
      });
    }

    return filtered;
  };

  // Statistics calculation
  const getStats = (filteredData) => {
    const total = filteredData.length;
    const completed = filteredData.filter((item) => item.status === 'completed').length;
    const ongoing = filteredData.filter((item) => item.status === 'ongoing').length;
    const pending = filteredData.filter((item) => item.status === 'pending').length;
    const cancelled = filteredData.filter((item) => item.status === 'cancelled' || item.status === 'canceled').length;
    const totalRevenue = calculateRevenue(filteredData);
    const avgBookingValue = total > 0 ? totalRevenue / total : 0;
    const unassignedVendors = filteredData.filter((item) => !item.vendor).length;
    const overdueBookings = filteredData.filter((item) => isOverdue(item.date, item.status)).length;

    return {
      total,
      completed,
      ongoing,
      pending,
      cancelled,
      totalRevenue,
      avgBookingValue,
      unassignedVendors,
      overdueBookings,
    };
  };

  const clearFilters = () => {
    setSearch('');
    setStatusFilter('all');
    setPaymentFilter('all');
    setServiceFilter('all');
    setVendorFilter('all');
    setPriceRange([null, null]);
    setDateRange(null);
  };

  const getUniqueServices = (data) => {
    return [...new Set(data.map((item) => item.service?.name))].filter(Boolean);
  };

  const getUniqueVendors = (data) => {
    return [
      ...new Set(
        data.filter((item) => item.vendor).map((item) => `${item.vendor?.firstName} ${item.vendor?.lastName}`)
      ),
    ].filter(Boolean);
  };

  const exportBookings = (filteredData, format = 'csv') => {
    // Implementation for exporting bookings data
    console.log('Exporting bookings:', format, filteredData.length);
    notification.success({
      message: 'Export Started',
      description: `Exporting ${filteredData.length} bookings as ${format.toUpperCase()}`,
    });
  };

  const bulkUpdateStatus = async (bookingIds, newStatus) => {
    try {
      await mutate({
        endpoint: `/bookings/bulk-update-status`,
        data: { bookingIds, status: newStatus },
      });
      notification.success({
        message: 'Bulk Update Successful',
        description: `Updated ${bookingIds.length} bookings to ${newStatus}`,
      });
    } catch (error) {
      notification.error({
        message: 'Bulk Update Failed',
        description: 'Failed to update booking statuses.',
      });
    }
  };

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

    // Configurations
    statusConfig,
    paymentStatusConfig,
    priorityConfig,

    // Data processing functions
    getFilteredData,
    getStats,
    getUniqueServices,
    getUniqueVendors,
    clearFilters,

    // Helper functions
    formatDate,
    formatDateTime,
    getBookingAge,
    isOverdue,
    getUrgencyLevel,
    calculateRevenue,

    // Action handlers
    handleViewDetails,
    handleEditBooking,
    handleContactUser,
    handleContactVendor,
    handleEmailUser,
    handleEmailVendor,
    handleUpdateStatus,
    handleUpdatePaymentStatus,
    handleReschedule,
    handleAssignVendor,
    handleDuplicate,
    handlePrintReceipt,
    handleGenerateInvoice,
    handleSendReminder,
    handleViewHistory,
    handleAddNotes,
    handleRefund,

    // Bulk operations
    exportBookings,
    bulkUpdateStatus,

    // Menu configuration
    getActionMenuItems,
  };
};

export default useBookingContainer;
