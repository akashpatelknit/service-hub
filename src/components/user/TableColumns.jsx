import React from 'react';
import UserAvatar from './UserAvatar';
import UserContact from './UserContact';
import VerificationStatus from './VerificationStatus';
import ActivityStatus from './ActivityStatus';
import UserActions from './UserActions';
import MembershipInfo from './MembershipInfo';

export const createUserTableColumns = (handlers) => [
  {
    title: 'User Information',
    key: 'userInfo',
    width: 280,
    render: (_, record) => <UserAvatar user={record} onUserClick={handlers.onUserClick} />,
  },
  {
    title: 'Contact & Location',
    key: 'contact',
    width: 200,
    render: (_, record) => <UserContact user={record} />,
  },
  {
    title: 'Verification Status',
    key: 'verification',
    width: 150,
    render: (_, record) => <VerificationStatus user={record} />,
  },
  {
    title: 'Activity & Engagement',
    key: 'activity',
    width: 180,
    render: (_, record) => <ActivityStatus user={record} />,
  },
  {
    title: 'Membership',
    key: 'membership',
    width: 120,
    render: (_, record) => <MembershipInfo user={record} />,
  },
  {
    title: 'Actions',
    key: 'actions',
    width: 120,
    render: (_, record) => (
      <UserActions
        user={record}
        onUserClick={handlers.onUserClick}
        onCallUser={handlers.onCallUser}
        onMessageUser={handlers.onMessageUser}
      />
    ),
  },
];

export const usersData = [
  {
    _id: '1',
    firebaseUID: 'firebase_uid_1',
    firstName: 'Priya',
    lastName: 'Sharma',
    userName: 'priya.sharma',
    email: 'priya.sharma@gmail.com',
    phoneNumber: '+91 98765 43210',
    dob: '1992-05-15',
    avatar: 'https://i.pravatar.cc/40?img=1',
    roles: ['user', 'premium'],
    isVerified: true,
    isEmailVerified: true,
    isMobileVerified: true,
    referralCode: 'PRIYA2024',
    referralReward: 500,
    totalBookings: 12,
    totalSpent: 15450,
    lastActive: '2024-08-09T14:30:00Z',
    joinedDate: '2024-01-15T10:00:00Z',
    membershipType: 'Premium',
    addresses: [
      {
        area: 'Koramangala',
        city: 'Bangalore',
        isDefault: true,
      },
    ],
    fcmTokens: [{ platform: 'android', isActive: true, lastUsed: '2024-08-09T14:25:00Z' }],
  },
  {
    _id: '2',
    firebaseUID: 'firebase_uid_2',
    firstName: 'Amit',
    lastName: 'Patel',
    userName: 'amit.patel',
    email: 'amit.patel@yahoo.com',
    phoneNumber: '+91 87654 32109',
    dob: '1988-11-22',
    avatar: 'https://i.pravatar.cc/40?img=2',
    roles: ['user'],
    isVerified: false,
    isEmailVerified: true,
    isMobileVerified: false,
    referralCode: 'AMIT2024',
    referralReward: 250,
    totalBookings: 5,
    totalSpent: 7800,
    lastActive: '2024-08-08T16:45:00Z',
    joinedDate: '2024-03-10T14:20:00Z',
    membershipType: 'Basic',
    addresses: [
      {
        area: 'Whitefield',
        city: 'Bangalore',
        isDefault: true,
      },
    ],
    fcmTokens: [{ platform: 'ios', isActive: false, lastUsed: '2024-08-07T10:15:00Z' }],
  },
];
