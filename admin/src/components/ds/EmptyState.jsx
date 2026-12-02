import PropTypes from 'prop-types';
import { InboxOutlined, PlusOutlined } from '@ant-design/icons';

// First-run / near-empty state treated as an onboarding moment: tinted icon,
// headline, one line of supporting copy, and an optional primary CTA.
const EmptyState = ({ icon = <InboxOutlined />, title, description, actionLabel, onAction }) => (
  <div className="flex flex-col items-center justify-center gap-4 px-6 py-16 text-center">
    <div className="flex h-16 w-16 items-center justify-center rounded-card bg-primary-subtle dark:bg-primary-dark-subtle">
      <span className="text-2xl text-primary dark:text-primary-dark">{icon}</span>
    </div>
    <div className="max-w-sm space-y-1">
      <h3 className="text-base font-semibold text-ink-primary dark:text-ink-primary-dark">{title}</h3>
      {description && <p className="text-sm text-ink-secondary dark:text-ink-secondary-dark">{description}</p>}
    </div>
    {actionLabel && onAction && (
      <button
        type="button"
        onClick={onAction}
        className="inline-flex h-9 items-center gap-1.5 rounded-btn bg-primary dark:bg-primary-dark px-4 text-sm font-medium text-white transition-colors hover:bg-primary-hover dark:hover:bg-primary-dark-hover"
      >
        <PlusOutlined className="text-xs" />
        {actionLabel}
      </button>
    )}
  </div>
);

EmptyState.propTypes = {
  icon: PropTypes.node,
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  actionLabel: PropTypes.string,
  onAction: PropTypes.func,
};

export default EmptyState;
