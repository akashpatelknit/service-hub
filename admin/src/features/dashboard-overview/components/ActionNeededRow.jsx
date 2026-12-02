import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { ClipboardList, ShieldAlert, CreditCard, ChevronRight } from 'lucide-react';
import { StatCard } from '@/components/ds';
import { getTone } from '@/components/ds/tones';

// Linked pages manage their filters as local component state, not URL params, so
// these route to the plain list pages rather than a query string that would be
// silently ignored — the admin still lands on the right page and applies the filter
// themselves (Bookings/KYC/Payments already have status filters in their own toolbar).
const ITEMS = [
  {
    key: 'unassignedBookings',
    label: 'Unassigned Bookings',
    icon: <ClipboardList />,
    tone: 'warning',
    path: '/bookings',
  },
  {
    key: 'pendingVendorVerifications',
    label: 'Pending Vendor Verification',
    icon: <ShieldAlert />,
    tone: 'warning',
    path: '/kyc',
  },
  {
    key: 'pendingPayments',
    label: 'Failed / Pending Payments',
    icon: <CreditCard />,
    tone: 'danger',
    path: '/payments',
  },
];

// Wraps <StatCard> (never a bespoke tile) so the action-needed row shares every
// visual — radius, spacing, tone system — with the neutral stat cards above it;
// only the tone (amber/red) and click-through affordance set it apart.
const ActionCard = ({ item, count, loading }) => {
  const navigate = useNavigate();
  const t = getTone(item.tone);

  return (
    <button type="button" onClick={() => navigate(item.path)} className="block w-full text-left">
      <StatCard
        icon={item.icon}
        label={item.label}
        value={loading ? '—' : count}
        tone={item.tone}
        loading={loading}
        caption={
          <span className={`inline-flex items-center gap-0.5 ${t.chipText}`}>
            View all <ChevronRight size={12} />
          </span>
        }
      />
    </button>
  );
};

ActionCard.propTypes = {
  item: PropTypes.object.isRequired,
  count: PropTypes.number,
  loading: PropTypes.bool,
};

const ActionNeededRow = ({ actionNeeded, loading }) => (
  <div>
    <h2 className="mb-3 text-base font-semibold text-ink-primary dark:text-ink-primary-dark">Needs Attention</h2>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {ITEMS.map((item) => (
        <ActionCard key={item.key} item={item} count={actionNeeded?.[item.key]} loading={loading} />
      ))}
    </div>
  </div>
);

ActionNeededRow.propTypes = {
  actionNeeded: PropTypes.object,
  loading: PropTypes.bool,
};

export default ActionNeededRow;
