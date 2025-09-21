import PageHeader from '@/components/common/PageHeader';
import MembershipPlanForm from '@/components/forms/MembershipPlanForm';
import DataTable from '@/components/table/DataTable';
import useMembershipPlanContainer from '@/hooks/membership/useMembershipPlanContainer';
import { useDataFetch } from '@/hooks/useData';
import { Button, Drawer } from 'antd';
import { FilterOutlined } from '@ant-design/icons';
import { ENDPOINTS } from '@/apis/endpoints';

const MembershipPlanContainer = () => {
  const { columns, isOpen, toggleModal, selectedPlan, setSelectedPlan } = useMembershipPlanContainer();

  const { data, isLoading, refetch } = useDataFetch(ENDPOINTS.MEMBERSHIP.PLANS, {
    invalidateKey: 'membership-plans',
  });

  const tableData = data || [];

  return (
    <div className="space-y-4">
      <PageHeader
        title="Membership Plans"
        subtitle="Create, edit, and manage membership plans for Users and Vendors"
        actions={
          <div className="space-x-2">
            <Button type="primary" onClick={toggleModal}>
              {selectedPlan ? 'Edit Membership Plan' : 'Add Membership Plan'}
            </Button>
            <Button icon={<FilterOutlined />}>Filter Plans</Button>
          </div>
        }
      />

      <DataTable tableData={tableData} columns={columns} loading={isLoading} />

      <Drawer
        title={selectedPlan ? 'Edit Membership Plan' : 'Create New Membership Plan'}
        closable={{ 'aria-label': 'Close Drawer' }}
        open={isOpen}
        onClose={() => {
          setSelectedPlan(null);
          toggleModal();
        }}
        width={650}
      >
        <MembershipPlanForm
          membershipDetails={selectedPlan}
          onClose={() => {
            toggleModal();
            setSelectedPlan(null);
          }}
          onSubmit={() => {
            refetch();
            toggleModal();
            setSelectedPlan(null);
          }}
        />
      </Drawer>
    </div>
  );
};

export default MembershipPlanContainer;
