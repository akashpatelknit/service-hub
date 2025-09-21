import PageHeader from '@/components/common/PageHeader';
import MembershipForm from '@/components/forms/MembershipForm';
// import MembershipStats from '@/components/membership/MembershipStats';
import DataTable from '@/components/table/DataTable';
import useMembershipContainer from '@/hooks/membership/useMembershipContainer';
import { useDataFetch } from '@/hooks/useData';
import { Button, Drawer } from 'antd';

import { FilterOutlined } from '@ant-design/icons';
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
          <div className="space-x-2">
            <Button type="primary" onClick={toggleModal}>
              Add Membership
            </Button>
            <Button icon={<FilterOutlined />}>Filter</Button>
          </div>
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
        width={820}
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
