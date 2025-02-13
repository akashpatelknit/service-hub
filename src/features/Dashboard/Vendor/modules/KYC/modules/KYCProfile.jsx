import { Avatar, Button, Card, Flex, message, Table } from 'antd';
import TextArea from 'antd/es/input/TextArea';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import StatusTag from '../../../../../../components/StatusTag';
import dayjs from 'dayjs';

import Address from '../../../../../../components/common/Address';
import { useVendorStore } from '../../../store';
import { fetchKycsById, updateKyc, updateKycStatus } from '../../../apis';
import ProfileHeader from '../../../../../../components/profile/ProfileHeader';

const KYCProfile = () => {
  const params = useParams();
  const navigate = useNavigate();
  const [reason, setReason] = useState('');
  const { kycProfile, setKycProfile } = useVendorStore();

  useEffect(() => {
    fetchKycsById(params?.id, setKycProfile);
  }, [params?.id]);

  const handleApprove = () => {
    updateKycStatus(params?.id, {
      kycStatus: 'approved',
    }).then((res) => {
      message.success('KYC approved');
      fetchKycsById(params?.id, setKycProfile);
    });
  };

  const handleReject = () => {
    updateKycStatus(params?.id, {
      kycStatus: 'rejected',
      reason,
    }).then((res) => {
      message.success('Kyc rejected');
      fetchKycsById(params?.id, setKycProfile);
      setReason('');
    });
  };

  return (
    <Flex vertical gap={16}>
      <ProfileHeader profile={kycProfile} />
      <Card style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}>
        <Flex gap={50} style={{ width: '100%' }}>
          <div style={{ flex: 1 }}>
            <img
              src={kycProfile?.documentImage}
              style={{
                width: '100%',
                height: 300,
                borderRadius: 10,
                objectFit: 'cover',
              }}
            />
          </div>
          <Flex vertical justify="flex-start" style={{ flex: 1 }}>
            <Flex vertical gap={8}>
              <span style={{ fontWeight: 500, fontSize: 16 }}>Reason for Rejection</span>
              <TextArea
                rows={6}
                placeholder="Enter the reason for rejection here..."
                onChange={(e) => setReason(e.target.value)}
              />
            </Flex>
            <Flex style={{ width: '100%', marginTop: 30 }} gap={16}>
              <Button type="primary" size="large" style={{ width: '100%' }} onClick={handleApprove}>
                Approve
              </Button>
              <Button type="primary" danger size="large" style={{ width: '100%' }} onClick={handleReject}>
                Reject
              </Button>
            </Flex>
          </Flex>
        </Flex>
      </Card>
    </Flex>
  );
};

export default KYCProfile;
