import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import socket from '@/socket/socket';
import { connectAdminSocket, disconnectAdminSocket } from '@/socket/adminSocket';
import { notification } from 'antd';
import { useAuthStore } from '@/features/auth';
import { useLiveNotificationStore } from '@/store/useLiveNotificationStore';
import NotificationDrawer from '@/components/drawer/NotificationDrawer';
import { useDataFetch } from '@/hooks/useData';
import { ENDPOINTS } from '@/apis/endpoints';

const notificationTemplates = {
  // Live admin-room events (booking:new / kyc:submitted / payment:*), pushed over
  // the authenticated /admin namespace — see src/socket/adminSocket.js.
  bookingNew: (data) => ({
    message: 'New Booking Received',
    description: `${data.customerName} booked ${data.serviceNames?.join(', ')} — ₹${data.amount}.`,
    type: 'info',
  }),
  kycSubmittedLive: (data) => ({
    message: 'KYC Submitted',
    description: `${data.vendorName} submitted KYC documents for review.`,
    type: 'info',
  }),
  paymentPaid: (data) => ({
    message: 'Payment Received',
    description: `₹${data.amount} paid (${data.purposeType}).`,
    type: 'success',
  }),
  paymentFailed: (data) => ({
    message: 'Payment Failed',
    description: `₹${data.amount} payment failed (${data.purposeType}).`,
    type: 'warning',
  }),
  paymentRefunded: (data) => ({
    message: 'Payment Refunded',
    description: `₹${data.amount} refunded (${data.purposeType}).`,
    type: 'info',
  }),

  productOrder: (data) => ({
    message: 'New Product Order',
    description: `${data.customerName} (${data.userType}) placed an order for ${data.productName}.`,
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
  const { admin, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const [api, contextHolder] = notification.useNotification();
  const {
    notifications: liveNotifications,
    unreadCount: liveUnreadCount,
    isConnected: isLiveConnected,
    addNotification,
    markAsRead: markLiveAsRead,
    markAllAsRead: markAllLiveAsRead,
    setConnected,
    reset: resetLiveNotifications,
  } = useLiveNotificationStore();
  const [page, setPage] = useState(1);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const { data, isLoading, refetch } = useDataFetch(ENDPOINTS.NOTIFICATION.INDEX, {
    limit: 20,
    page,
    type: selectedFilter === 'all' ? undefined : selectedFilter,
    search: searchQuery || undefined,
  });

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
    if (!admin?._id) return;

    socket.emit('registerAdmin', admin._id);

    socket.on('newProductOrder', (data) => {
      refetch();
      showNotification('productOrder', data);
    });

    socket.on('generalNotification', (data) => {
      refetch();
      showNotification('general', data);
    });

    // New Membership Events
    socket.on('newMembershipPurchase', (data) => {
      refetch();
      showNotification('membership', data);
    });

    socket.on('membershipPaymentSuccess', (data) => {
      refetch();
      showNotification('membershipPayment', data);
    });

    // New Wallet Events
    socket.on('newWalletTopup', (data) => {
      refetch();
      showNotification('walletTopup', data);
    });

    socket.on('walletTopupPaymentSuccess', (data) => {
      refetch();
      showNotification('walletPayment', data);
    });

    // Wallet-related events (optional - for comprehensive wallet management)
    socket.on('walletBalanceLow', (data) => {
      showNotification('walletAlert', data);
    });

    socket.on('walletSuspended', (data) => {
      showNotification('walletSuspended', data);
    });

    return () => {
      socket.off('newProductOrder');
      socket.off('generalNotification');
      socket.off('newMembershipPurchase');
      socket.off('membershipPaymentSuccess');
      socket.off('newWalletTopup');
      socket.off('walletTopupPaymentSuccess');
      socket.off('walletBalanceLow');
      socket.off('walletSuspended');
    };
  }, [admin?._id]);

  // Dedicated, JWT-authenticated /admin namespace feed for bookings/KYC/payment
  // events — separate from the legacy socket above. Connects once logged in,
  // disconnects cleanly on logout.
  useEffect(() => {
    if (!isAuthenticated) {
      disconnectAdminSocket();
      resetLiveNotifications();
      return;
    }

    const adminSocket = connectAdminSocket();

    const pushLive = (type, icon, link, template, data) => {
      addNotification({
        id: `${type}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
        type: icon,
        title: template(data).message,
        description: template(data).description,
        link,
        createdAt: new Date().toISOString(),
        isRead: false,
      });
      showNotification(type, data);
    };

    const onConnect = () => setConnected(true);
    const onDisconnect = () => setConnected(false);
    const onConnectError = () => setConnected(false);

    adminSocket.on('connect', onConnect);
    adminSocket.on('disconnect', onDisconnect);
    adminSocket.on('connect_error', onConnectError);

    adminSocket.on('booking:new', (data) => {
      pushLive('bookingNew', 'booking', `/bookings/${data.orderId}`, notificationTemplates.bookingNew, data);
    });

    adminSocket.on('kyc:submitted', (data) => {
      pushLive('kycSubmittedLive', 'kyc', `/vendor/${data.vendorId}`, notificationTemplates.kycSubmittedLive, data);
    });

    adminSocket.on('payment:paid', (data) => {
      pushLive('paymentPaid', 'payment', `/payments/${data.paymentId}`, notificationTemplates.paymentPaid, data);
    });

    adminSocket.on('payment:failed', (data) => {
      addNotification({
        id: `paymentFailed-${Date.now()}-${Math.random().toString(36).slice(2)}`,
        type: 'payment',
        title: notificationTemplates.paymentFailed(data).message,
        description: notificationTemplates.paymentFailed(data).description,
        link: `/payments/${data.paymentId}`,
        createdAt: new Date().toISOString(),
        isRead: false,
      });
      api.open({
        message: notificationTemplates.paymentFailed(data).message,
        description: notificationTemplates.paymentFailed(data).description,
        showProgress: true,
        placement: 'topRight',
        duration: 0, // actionable — stays until dismissed
        type: notificationTemplates.paymentFailed(data).type,
      });
    });

    adminSocket.on('payment:refunded', (data) => {
      pushLive('paymentRefunded', 'payment', `/payments/${data.paymentId}`, notificationTemplates.paymentRefunded, data);
    });

    return () => {
      adminSocket.off('connect', onConnect);
      adminSocket.off('disconnect', onDisconnect);
      adminSocket.off('connect_error', onConnectError);
      adminSocket.off('booking:new');
      adminSocket.off('kyc:submitted');
      adminSocket.off('payment:paid');
      adminSocket.off('payment:failed');
      adminSocket.off('payment:refunded');
    };
  }, [isAuthenticated]);

  const handleLiveItemClick = (item) => {
    markLiveAsRead(item.id);
    if (item.link) navigate(item.link);
  };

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
        liveNotifications={liveNotifications}
        liveUnreadCount={liveUnreadCount}
        isLiveConnected={isLiveConnected}
        onLiveItemClick={handleLiveItemClick}
        onMarkAllLiveAsRead={markAllLiveAsRead}
      />
    </div>
  );
};

export default AdminNotifications;
