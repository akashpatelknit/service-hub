import PageHeader from '@/components/common/PageHeader';
import MembershipForm from '@/components/forms/MembershipForm';
import DataTable from '@/components/table/DataTable';
import useMembershipContainer from '@/hooks/membership/useMembershipContainer';
import { useDataFetch } from '@/hooks/useData';
import { Button, Drawer, Space } from 'antd';

import { ReloadOutlined } from '@ant-design/icons';

import { ENDPOINTS } from '@/apis/endpoints';

const MembershipContainer = ({ type }) => {
  const { columns, isOpen, toggleModal, selectedMembership, setSelectedMembership } = useMembershipContainer();

  const { data, isLoading, refetch } = useDataFetch(ENDPOINTS.MEMBERSHIP.INDEX, {
    invalidateKey: 'membership',
    params: {
      memberType: type === 'user' ? 'User' : 'Vendor',
    },
  });

  const tableData = data || [];

  return (
    <div className="space-y-4">
      <PageHeader
        title="Memberships"
        subtitle="Manage membership plans for Users and Vendors"
        actions={
          <Space>
            <Button icon={<ReloadOutlined />} onClick={refetch} loading={isLoading}>
              Refresh
            </Button>
            <Button type="primary" onClick={toggleModal}>
              Add Membership
            </Button>
          </Space>
        }
      />
      {/* <MembershipStats /> */}
      <DataTable tableData={tableData} columns={columns} loading={isLoading} />

      <Drawer
        title={selectedMembership ? 'Edit Membership' : 'Create New Membership'}
        closable={{ 'aria-label': 'Close Button' }}
        open={isOpen}
        onClose={() => {
          setSelectedMembership(null);
          toggleModal();
        }}
        width={650}
      >
        <MembershipForm
          membershipDetails={selectedMembership}
          onClose={() => {
            toggleModal();
            setSelectedMembership(null);
          }}
          onSubmit={() => {
            refetch();
            toggleModal();
            setSelectedMembership(null);
          }}
        />
      </Drawer>
    </div>
  );
};

export default MembershipContainer;
