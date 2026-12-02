import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/table/DataTable';
import useWithdrawalContainer from '@/hooks/useWithdrawalContainer';
import { useDataFetch } from '@/hooks/useData';
import { Button } from 'antd';
import { ReloadOutlined, FilterOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { ENDPOINTS } from '@/apis/endpoints';
import WithdrawalStats from '@/components/stats/WithdrawalStats';

const WithdrawalContainer = () => {
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  const { data, isLoading, refetch } = useDataFetch(ENDPOINTS.WITHDRAWALS.INDEX, {
    invalidateKey: 'withdrawals',
    params: filters,
  });

  const { columns } = useWithdrawalContainer(refetch);

  const tableData = data?.withdrawals || [];
  const pagination = data?.pagination;

  const handlePaginationChange = ({ page, limit }) => {
    setFilters((prev) => ({
      ...prev,
      page,
      limit,
    }));
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Withdrawals"
        subtitle="Manage vendor withdrawal requests"
        actions={
          <div className="space-x-2">
            <Button icon={<FilterOutlined />}>Filter</Button>
            <Button icon={<ReloadOutlined />} onClick={() => refetch()}>
              Refresh
            </Button>
          </div>
        }
      />

      <WithdrawalStats stats={data?.stats} />

      <DataTable
        tableData={tableData}
        columns={columns}
        loading={isLoading}
        pagination={pagination}
        onPaginationChange={handlePaginationChange}
      />

      {/* <Drawer
        title="Withdrawal Details"
        open={isOpen}
        onClose={() => {
          setSelectedRequest(null);
          toggleModal();
        }}
        width={600}
      >
        {selectedRequest ? (
          <Descriptions bordered column={1} size="small">
            <Descriptions.Item label="Vendor">
              {selectedRequest.vendor?.firstName} {selectedRequest.vendor?.lastName} <br />
              <span className="text-gray-500 text-xs">{selectedRequest.vendor?.email}</span>
              <br />
              <span className="text-gray-500 text-xs">{selectedRequest.vendor?.phoneNumber}</span>
            </Descriptions.Item>

            <Descriptions.Item label="Amount">
              ₹{selectedRequest.amount} ({selectedRequest.currency})
            </Descriptions.Item>

            <Descriptions.Item label="Processing Fee">₹{selectedRequest.processingFee || 0}</Descriptions.Item>

            <Descriptions.Item label="Net Amount">
              ₹{selectedRequest.netAmount || selectedRequest.amount}
            </Descriptions.Item>

            <Descriptions.Item label="Status">
              <Tag
                color={
                  selectedRequest.status === 'approved'
                    ? 'green'
                    : selectedRequest.status === 'rejected'
                      ? 'red'
                      : selectedRequest.status === 'pending'
                        ? 'orange'
                        : 'blue'
                }
              >
                {selectedRequest.status?.toUpperCase()}
              </Tag>
            </Descriptions.Item>

            <Descriptions.Item label="Bank Details">
              {selectedRequest.bank?.accountHolderName} <br />
              {selectedRequest.bank?.bankName} ({selectedRequest.bank?.ifscCode}) <br />
              A/C: {selectedRequest.bank?.accountNumber}
            </Descriptions.Item>

            <Descriptions.Item label="Requested At">
              {new Date(selectedRequest.requestedAt).toLocaleString()}
            </Descriptions.Item>

            {selectedRequest.approvedAt && (
              <Descriptions.Item label="Approved At">
                {new Date(selectedRequest.approvedAt).toLocaleString()}
              </Descriptions.Item>
            )}

            {selectedRequest.reviewedAt && (
              <Descriptions.Item label="Reviewed At">
                {new Date(selectedRequest.reviewedAt).toLocaleString()}
              </Descriptions.Item>
            )}

            {selectedRequest.approvedBy && (
              <Descriptions.Item label="Approved By">{selectedRequest.approvedBy}</Descriptions.Item>
            )}

            {selectedRequest.reviewedBy && (
              <Descriptions.Item label="Reviewed By">{selectedRequest.reviewedBy}</Descriptions.Item>
            )}

            <Descriptions.Item label="Wallet Balance">
              ₹{selectedRequest.wallet?.balance} ({selectedRequest.wallet?.currency})
            </Descriptions.Item>

            <Descriptions.Item label="Priority">{selectedRequest.priority}</Descriptions.Item>
          </Descriptions>
        ) : (
          <p className="text-gray-500 text-sm">No withdrawal selected</p>
        )}
      </Drawer> */}
    </div>
  );
};

export default WithdrawalContainer;
