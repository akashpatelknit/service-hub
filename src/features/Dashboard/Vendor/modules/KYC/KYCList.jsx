import { useMemo, useState } from 'react';
import { Input, Select, Row, Col, Space, Button } from 'antd';
import { ReloadOutlined, SearchOutlined } from '@ant-design/icons';

import { useAllKycs } from '@/hooks/queries/useKycQueries';
import { useKycListColumns } from '@/hooks/kyc/useKycListColumns';
import { KYC_STATUSES, KYC_STATUS_LABELS } from '@/constants/kycStatus';
import PageHeader from '@/components/common/PageHeader';
import KYCStats from '@/components/stats/KYCStats';
import DataTable from '@/components/table/DataTable';

const { Search } = Input;
const { Option } = Select;

const VendorKYCList = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const { data, isLoading, refetch } = useAllKycs(statusFilter === 'all' ? {} : { status: statusFilter });
  const { columns } = useKycListColumns();

  const kycs = data?.items || [];

  const filteredKycs = useMemo(
    () =>
      kycs.filter((kyc) => {
        if (!search) return true;
        const vendor = kyc.vendor || {};
        const haystack = `${vendor.firstName || ''} ${vendor.lastName || ''} ${vendor.email || ''} ${vendor.phoneNumber || ''}`.toLowerCase();
        return haystack.includes(search.toLowerCase());
      }),
    [kycs, search]
  );

  const stats = {
    total: data?.total ?? kycs.length,
    pendingVerification: kycs.filter((kyc) => kyc.status === 'pending_verification').length,
    verified: kycs.filter((kyc) => kyc.status === 'verified').length,
    rejected: kycs.filter((kyc) => kyc.status === 'rejected').length,
  };

  return (
    <div className="w-full space-y-4 min-h-screen">
      <PageHeader
        title="KYC Management"
        subtitle="Review and approve vendor KYC submissions"
        actions={
          <Space>
            <Button icon={<ReloadOutlined />} onClick={refetch} loading={isLoading}>
              Refresh
            </Button>
          </Space>
        }
      />

      <KYCStats stats={stats} loading={isLoading} />

      <Row gutter={[12, 12]} align="middle">
        <Col xs={24} sm={12} md={10} lg={8}>
          <Search
            placeholder="Search vendors by name, email, or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            prefix={<SearchOutlined />}
            allowClear
          />
        </Col>
        <Col xs={12} sm={8} md={6} lg={5}>
          <Select placeholder="Status" style={{ width: '100%' }} value={statusFilter} onChange={setStatusFilter}>
            <Option value="all">All Status</Option>
            {KYC_STATUSES.map((status) => (
              <Option key={status} value={status}>
                {KYC_STATUS_LABELS[status]}
              </Option>
            ))}
          </Select>
        </Col>
      </Row>

      <DataTable
        columns={columns}
        tableData={filteredKycs}
        loading={isLoading}
        size="middle"
        pagination={{
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} KYC applications`,
          pageSize: 10,
          pageSizeOptions: ['10', '20', '50', '100'],
        }}
      />
    </div>
  );
};

export default VendorKYCList;
