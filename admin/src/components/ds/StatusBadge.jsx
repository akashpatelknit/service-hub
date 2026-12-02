import PropTypes from 'prop-types';
import { getTone } from './tones';

// Single badge component reused across every admin list page — Active/Inactive,
// Pending/Approved/Rejected, and informational pills all route through the same
// tone system so color always means the same thing, in both themes.
const StatusBadge = ({ tone = 'neutral', label, icon = null }) => {
  const t = getTone(tone);
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-1 text-xs font-medium leading-none transition-theme ${t.badgeBg} ${t.badgeText} ${t.badgeBorder}`}
    >
      {icon ? <span className="flex items-center text-[13px]">{icon}</span> : <span className={`h-1.5 w-1.5 rounded-full ${t.dot}`} />}
      {label}
    </span>
  );
};

StatusBadge.propTypes = {
  tone: PropTypes.oneOf(['brand', 'success', 'danger', 'warning', 'info', 'purple', 'neutral']),
  label: PropTypes.node.isRequired,
  icon: PropTypes.node,
};

export default StatusBadge;
