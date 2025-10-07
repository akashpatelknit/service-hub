import { useState } from 'react';
import { Button, Space, Typography, Tag, Tooltip, Dropdown, Menu, message, Badge } from 'antd';
import {
  EyeOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  MoreOutlined,
  InfoCircleOutlined,
  ClockCircleOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import useModalHandler from '@/hooks/useModal';
import { useMutate } from '@/hooks/useMutate';
import { ENDPOINTS } from '@/apis/endpoints';
import DeleteWithConfirmation from '@/components/DeleteWithConfirmation';
import { useNavigate } from 'react-router-dom';

const { Text } = Typography;

const useWithdrawalContainer = (refetch) => {
  const [isOpen, toggleModal] = useModalHandler();
  const navigate = useNavigate();
  const [selectedRequest, setSelectedRequest] = useState(null);

  const { mutate: updateStatus } = useMutate('PATCH', {
    invalidateKeys: 'withdrawals',
    onSuccess: () => {
      message.success('Withdrawal request updated successfully');
      refetch?.();
    },
    onError: (error) => {
      message.error(error.message || 'Failed to update withdrawal');
    },
  });

  const getStatusColor = (status) => {
    const colors = {
      pending: 'orange',
      approved: 'green',
      rejected: 'red',
      processing: 'blue',
    };
    return colors[status] || 'default';
  };

  const columns = [
    {
      title: 'Vendor',
      key: 'vendor',
      width: 220,
      fixed: 'left',
      render: (_, record) => (
        <div className="flex flex-col">
          <Text className="font-medium text-[#1976D2]">
            {record.vendor?.firstName} {record.vendor?.lastName}
          </Text>
          <Text className="text-xs text-gray-500">{record.vendor?.email}</Text>
          <Text className="text-xs text-gray-400">{record.vendor?.phoneNumber}</Text>
        </div>
      ),
    },
    {
      title: 'Bank Details',
      key: 'bank',
      width: 260,
      render: (_, record) => (
        <div className="space-y-1">
          <Text className="font-medium">{record.bank?.accountHolderName}</Text>
          <div className="text-xs text-gray-600">
            {record.bank?.bankName} ({record.bank?.ifscCode})
          </div>
          <div className="text-xs text-gray-500">A/C: {record.bank?.accountNumber}</div>
        </div>
      ),
    },
    {
      title: 'Amount',
      key: 'amount',
      width: 100,
      render: (_, record) => (
        <div>
          <Text className="font-semibold text-green-600">₹{record.amount?.toLocaleString('en-IN')}</Text>
          {record.processingFee > 0 && (
            <Text className="text-xs text-gray-500 block">
              Fee: ₹{record.processingFee} | Net: ₹{record.netAmount}
            </Text>
          )}
        </div>
      ),
    },
    {
      title: 'Status',
      key: 'status',
      width: 120,
      render: (_, record) => <Tag color={getStatusColor(record.status)}>{record.status.toUpperCase()}</Tag>,
    },
    {
      title: 'Requested At',
      key: 'requestedAt',
      width: 160,
      render: (_, record) => (
        <Text className="text-xs text-gray-600">{new Date(record.requestedAt).toLocaleString()}</Text>
      ),
    },
    {
      title: 'Approved/Reviewed By',
      key: 'approvedBy',
      width: 180,
      render: (_, record) => (
        <>
          {record.approvedBy || record.reviewedBy ? (
            <div className="flex flex-col">
              <Text className="text-sm text-gray-700">{record.approvedBy ? 'Approved' : 'Reviewed'} By</Text>
              <Text className="text-xs text-gray-500">{record.approvedBy || record.reviewedBy}</Text>
            </div>
          ) : (
            <Text className="text-xs text-gray-400">—</Text>
          )}
        </>
      ),
    },
    {
      title: 'Quick Actions',
      key: 'quickActions',
      width: 150,
      render: (_, record) => (
        <Space size="small">
          {/* <Tooltip title="View Details">
            <Button
              icon={<EyeOutlined />}
              size="small"
              type="text"
              onClick={() => {
                setSelectedRequest(record);
                toggleModal();
              }}
            />
          </Tooltip> */}
          {record.status === 'pending' && (
            <>
              <Tooltip title="Approve">
                <Button
                  icon={<CheckCircleOutlined />}
                  size="small"
                  type="text"
                  className="text-green-600"
                  onClick={() =>
                    updateStatus({
                      endpoint: ENDPOINTS.WITHDRAWALS.APPROVE(record._id),
                    })
                  }
                />
              </Tooltip>
              <Tooltip title="Reject">
                <Button
                  icon={<CloseCircleOutlined />}
                  size="small"
                  type="text"
                  className="text-red-500"
                  onClick={() =>
                    updateStatus({
                      endpoint: ENDPOINTS.WITHDRAWALS.REJECT(record._id),
                    })
                  }
                />
              </Tooltip>
            </>
          )}
          <DeleteWithConfirmation
            title="withdrawal request"
            onConfirm={() =>
              updateStatus({
                endpoint: ENDPOINTS.WITHDRAWALS.BY_ID(record._id),
                method: 'DELETE',
              })
            }
            size="small"
          />
        </Space>
      ),
    },
    // {
    //   title: 'More',
    //   key: 'more',
    //   fixed: 'right',
    //   width: 80,
    //   render: (_, record) => (
    //     <Dropdown
    //       overlay={
    //         <Menu>
    //           <Menu.Item key="refresh" icon={<ReloadOutlined />} onClick={() => refetch?.()}>
    //             Refresh Data
    //           </Menu.Item>
    //           <Menu.Item
    //             key="mark-processing"
    //             icon={<ClockCircleOutlined />}
    //             onClick={() =>
    //               updateStatus({
    //                 endpoint: ENDPOINTS.WITHDRAWALS.BY_ID(record._id),
    //                 data: { status: 'processing' },
    //               })
    //             }
    //           >
    //             Mark as Processing
    //           </Menu.Item>
    //         </Menu>
    //       }
    //       trigger={['click']}
    //       placement="bottomRight"
    //     >
    //       <Button size="small" type="text" icon={<MoreOutlined />} />
    //     </Dropdown>
    //   ),
    // },
  ];

  return {
    isOpen,
    toggleModal,
    columns,
    selectedRequest,
    setSelectedRequest,
  };
};

export default useWithdrawalContainer;
