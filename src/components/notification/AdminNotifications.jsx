import { useEffect, useState } from 'react';
import socket from '@/socket/socket';
import { notification } from 'antd';
import { useAuth } from '@/context/AuthContext';
import NotificationDrawer from '@/components/drawer/NotificationDrawer';
import { useDataFetch } from '@/hooks/useData';
import { ENDPOINTS } from '@/apis/endpoints';

const notificationTemplates = {
  booking: (data) => ({
    message: 'New Booking Received',
    description: `${data.customerName} booked ${data.service}.`,
    type: 'info',
  }),
  productOrder: (data) => ({
    message: 'New Product Order',
    description: `${data.customerName} (${data.userType}) placed an order for ${data.productName}.`,
    type: 'success',
  }),
  kyc: (data) => ({
    message: 'KYC Verification',
    description: `${data.userName} submitted KYC documents.`,
    type: 'warning',
  }),
  payment: (data) => ({
    message: 'Payment Received',
    description: `${data.userName} paid ₹${data.amount} for ${data.orderId}.`,
    type: 'success',
  }),
  general: (data) => ({
    message: 'Notification',
    description: data.message || 'You have a new notification.',
    type: 'info',
  }),
};

const AdminNotifications = () => {
  const { user } = useAuth();
  const [api, contextHolder] = notification.useNotification();
  const [notifications, setNotifications] = useState([]);
  const [page, setPage] = useState(1);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const { data, isLoading, refetch } = useDataFetch(ENDPOINTS.NOTIFICATION.INDEX, {
    limit: 20,
    page,
    type: selectedFilter === 'all' ? undefined : selectedFilter,
    search: searchQuery || undefined,
  });

  // Show AntD notification with progress bar and pauseOnHover
  const showNotification = (type, data) => {
    const template = notificationTemplates[type] || notificationTemplates.general;
    api.open({
      message: template(data).message,
      description: template(data).description,
      showProgress: true, // progress bar
      pauseOnHover: true, // pause progress on hover
      placement: 'topRight', // notification position
      duration: 4.5, // seconds
      type: template(data).type,
    });
  };

  useEffect(() => {
    if (!user?._id) return;

    // Register admin for socket events
    socket.emit('registerAdmin', user._id);

    // Event listeners
    socket.on('newBooking', (data) => {
      setNotifications((prev) => [data, ...prev]);
      showNotification('booking', data);
    });

    socket.on('newProductOrder', (data) => {
      refetch();
      console.log('data', data);
      setNotifications((prev) => [data, ...prev]);
      showNotification('productOrder', data);
    });

    socket.on('kycSubmitted', (data) => {
      setNotifications((prev) => [data, ...prev]);
      showNotification('kyc', data);
    });

    socket.on('paymentReceived', (data) => {
      setNotifications((prev) => [data, ...prev]);
      showNotification('payment', data);
    });

    socket.on('generalNotification', (data) => {
      setNotifications((prev) => [data, ...prev]);
      showNotification('general', data);
    });

    return () => {
      socket.off('newBooking');
      socket.off('newProductOrder');
      socket.off('kycSubmitted');
      socket.off('paymentReceived');
      socket.off('generalNotification');
    };
  }, [user?._id]);

  return (
    <div>
      {contextHolder}
      <NotificationDrawer
        data={data}
        page={page}
        setPage={setPage}
        selectedFilter={selectedFilter}
        setSelectedFilter={setSelectedFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        isLoading={isLoading}
      />
    </div>
  );
};

export default AdminNotifications;
