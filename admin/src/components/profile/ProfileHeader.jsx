import { Avatar, Card, Flex, Image } from 'antd';
import dayjs from 'dayjs';
import React from 'react';
import { getName } from '../../utils/helpers/getName';
import Address from '../common/Address';
import StatusTag from '../StatusTag';

const ProfileHeader = ({ profile, loading }) => {
  return (
    <Card style={{ borderColor: '#d9d9d9' }} loading={loading}>
      <Flex gap={50}>
        <div style={{ height: 150, width: 150 }}>
          <Avatar src={profile?.selfieImage} style={{ height: 150, width: 150 }} shape="square" />
        </div>
        <div style={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
          <Flex vertical gap={8}>
            <span style={{ fontWeight: 500 }}>Full Name</span>
            <span>{profile?.name}</span>
          </Flex>
          <Flex vertical gap={8}>
            <span style={{ fontWeight: 500 }}>Email</span>
            <span>{profile?.email}</span>
          </Flex>
          <Flex vertical gap={8}>
            <span style={{ fontWeight: 500 }}>Phone</span>
            <span>{profile?.phoneNumber}</span>
          </Flex>
          <Flex vertical gap={8}>
            <span style={{ fontWeight: 500 }}>Address</span>
            <Address address={profile?.address} />
          </Flex>
          <Flex vertical gap={8}>
            <span style={{ fontWeight: 500 }}>Date of joining</span>
            <div>{dayjs(profile?.createdAt).format('DD-MM-YYYY')}</div>
          </Flex>
          <Flex vertical gap={8}>
            <span style={{ fontWeight: 500 }}>Account Status</span>
            <StatusTag status={profile?.verification?.isVerified ? 'verified' : 'unverified'} />
          </Flex>
          <Flex vertical gap={8}>
            <span style={{ fontWeight: 500 }}>Kyc Status</span>
            <StatusTag status={profile?.verification?.kycStatus ? 'verified' : 'unverified'} />
          </Flex>
          <Flex vertical gap={8}>
            <span style={{ fontWeight: 500 }}>Document</span>
            <Image src={profile?.documentImage} width={73} />
          </Flex>
        </div>
      </Flex>
    </Card>
  );
};

export default ProfileHeader;
