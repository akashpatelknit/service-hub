import { FileText, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { StatCard } from '@/components/ds';

const KYCStats = ({ stats, loading = false }) => {
  if (!stats) return null;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        icon={<FileText />}
        label="Total Applications"
        value={stats.total}
        tone="brand"
        tag="Overview"
        caption="All applications"
        loading={loading}
      />
      <StatCard
        icon={<Clock />}
        label="Awaiting Review"
        value={stats.pendingVerification}
        tone="warning"
        tag="Pending"
        caption="Submitted, needs a decision"
        loading={loading}
      />
      <StatCard
        icon={<CheckCircle2 />}
        label="Verified"
        value={stats.verified}
        tone="success"
        tag="Verified"
        caption="Approved vendors"
        loading={loading}
      />
      <StatCard
        icon={<XCircle />}
        label="Rejected"
        value={stats.rejected}
        tone="danger"
        tag="Rejected"
        caption="Declined applications"
        loading={loading}
      />
    </div>
  );
};

export default KYCStats;
