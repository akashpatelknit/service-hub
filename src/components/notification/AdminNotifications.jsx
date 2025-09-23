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

  // Membership Templates
  membership: (data) => ({
    message: 'New Membership Purchase',
    description: `${data.customerName} (${data.userType}) purchased ${data.plan?.name || 'membership plan'}.`,
    type: 'info',
  }),
  membershipPayment: (data) => ({
    message: 'Membership Payment Success',
    description: `${data.membership?.memberType} user completed membership payment of ₹${data.amount}.`,
    type: 'success',
  }),

  // Wallet Templates
  walletTopup: (data) => ({
    message: 'New Wallet Top-up',
    description: `${data.customerName} (${data.userType}) initiated wallet top-up of ₹${data.amount}.`,
    type: 'info',
  }),
  walletPayment: (data) => ({
    message: 'Wallet Top-up Successful',
    description: `₹${data.amount} added to ${data.user?.name}'s (${data.user?.type}) wallet successfully.`,
    type: 'success',
  }),

  // Optional Wallet Alert Templates
  walletAlert: (data) => ({
    message: 'Low Wallet Balance Alert',
    description: `${data.user?.name} (${data.user?.type})'s wallet balance is low: ₹${data.balance}.`,
    type: 'warning',
  }),
  walletSuspended: (data) => ({
    message: 'Wallet Suspended',
    description: `${data.user?.name} (${data.user?.type})'s wallet has been suspended due to ${data.reason || 'policy violation'}.`,
    type: 'error',
  }),
  walletFrozen: (data) => ({
    message: 'Wallet Frozen',
    description: `${data.user?.name} (${data.user?.type})'s wallet has been frozen. Amount: ₹${data.frozenAmount}.`,
    type: 'warning',
  }),

  // Additional Membership Templates
  membershipExpiring: (data) => ({
    message: 'Membership Expiring Soon',
    description: `${data.memberName}'s ${data.planName} membership expires in ${data.daysLeft} days.`,
    type: 'warning',
  }),
  membershipExpired: (data) => ({
    message: 'Membership Expired',
    description: `${data.memberName}'s ${data.planName} membership has expired.`,
    type: 'error',
  }),
  membershipRenewed: (data) => ({
    message: 'Membership Renewed',
    description: `${data.memberName} renewed ${data.planName} membership for ₹${data.amount}.`,
    type: 'success',
  }),

  // Transaction Related Templates
  transactionFailed: (data) => ({
    message: 'Transaction Failed',
    description: `${data.userName}'s ${data.transactionType} of ₹${data.amount} failed. Reason: ${data.reason}.`,
    type: 'error',
  }),
  refundProcessed: (data) => ({
    message: 'Refund Processed',
    description: `Refund of ₹${data.amount} processed for ${data.userName}. Reference: ${data.refId}.`,
    type: 'success',
  }),

  // System Alerts
  systemAlert: (data) => ({
    message: 'System Alert',
    description: data.description || data.message || 'System requires attention.',
    type: 'error',
  }),
  maintenanceAlert: (data) => ({
    message: 'Maintenance Schedule',
    description: `System maintenance scheduled for ${data.scheduledTime}. Duration: ${data.duration}.`,
    type: 'warning',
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
      refetch();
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
      refetch();
      setNotifications((prev) => [data, ...prev]);
      showNotification('kyc', data);
    });

    socket.on('paymentReceived', (data) => {
      refetch();
      setNotifications((prev) => [data, ...prev]);
      showNotification('payment', data);
    });

    socket.on('generalNotification', (data) => {
      refetch();
      setNotifications((prev) => [data, ...prev]);
      showNotification('general', data);
    });

    // New Membership Events
    socket.on('newMembershipPurchase', (data) => {
      refetch();
      console.log('New membership purchase:', data);
      setNotifications((prev) => [data, ...prev]);
      showNotification('membership', data);
    });

    socket.on('membershipPaymentSuccess', (data) => {
      refetch();
      console.log('Membership payment successful:', data);
      setNotifications((prev) => [data, ...prev]);
      showNotification('membershipPayment', data);
    });

    // New Wallet Events
    socket.on('newWalletTopup', (data) => {
      refetch();
      console.log('New wallet top-up initiated:', data);
      setNotifications((prev) => [data, ...prev]);
      showNotification('walletTopup', data);
    });

    socket.on('walletTopupPaymentSuccess', (data) => {
      refetch();
      console.log('Wallet top-up payment successful:', data);
      setNotifications((prev) => [data, ...prev]);
      showNotification('walletPayment', data);
    });

    // Wallet-related events (optional - for comprehensive wallet management)
    socket.on('walletBalanceLow', (data) => {
      console.log('Wallet balance low:', data);
      setNotifications((prev) => [data, ...prev]);
      showNotification('walletAlert', data);
    });

    socket.on('walletSuspended', (data) => {
      console.log('Wallet suspended:', data);
      setNotifications((prev) => [data, ...prev]);
      showNotification('walletSuspended', data);
    });

    return () => {
      // Clean up all event listeners
      socket.off('newBooking');
      socket.off('newProductOrder');
      socket.off('kycSubmitted');
      socket.off('paymentReceived');
      socket.off('generalNotification');

      // Clean up new membership events
      socket.off('newMembershipPurchase');
      socket.off('membershipPaymentSuccess');

      // Clean up new wallet events
      socket.off('newWalletTopup');
      socket.off('walletTopupPaymentSuccess');
      socket.off('walletBalanceLow');
      socket.off('walletSuspended');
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
