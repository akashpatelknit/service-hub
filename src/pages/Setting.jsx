import PageHeader from '@/components/common/PageHeader';
import SettingsForm from '@/components/forms/SettingsForms';
import HelmetSeo from '@/components/HelmetSeo';

const Setting = () => {
  return (
    <div>
      <HelmetSeo
        title="Platform Settings"
        description="Configure system-wide settings including commissions, payments, notifications, and policies"
      />
      <PageHeader
        title="Platform Settings"
        subtitle="Configure system-wide settings including commissions, payments, notifications, and policies"
      />
      <SettingsForm />
    </div>
  );
};

export default Setting;
