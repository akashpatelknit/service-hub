import PageHeader from '@/components/common/PageHeader';
import SettingsForm from '@/components/forms/SettingsForms';

const Setting = () => {
  return (
    <div>
      <PageHeader
        title="Platform Settings"
        subtitle="Configure system-wide settings including commissions, payments, notifications, and policies"
      />
      <SettingsForm />
    </div>
  );
};

export default Setting;
