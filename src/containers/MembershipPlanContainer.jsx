import PageHeader from '@/components/common/PageHeader';
import MembershipPlanForm from '@/components/forms/MembershipPlanForm';
import DataTable from '@/components/table/DataTable';
import useMembershipPlanContainer from '@/hooks/membership/useMembershipPlanContainer';
import { useDataFetch } from '@/hooks/useData';
import { Button, Drawer, Space } from 'antd';
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';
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
          <Space>
            <Button icon={<ReloadOutlined />} onClick={refetch} loading={isLoading}>
              Refresh
            </Button>
            <Button type="primary" onClick={toggleModal} icon={<PlusOutlined />}>
              {selectedPlan ? 'Edit Plan' : 'Add Plan'}
            </Button>
          </Space>
        }
      />

      <DataTable tableData={tableData} columns={columns} loading={isLoading} isScroll={false} />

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
          initialValues={selectedPlan}
          mode={selectedPlan ? 'edit' : 'create'}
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
