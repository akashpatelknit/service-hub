import PropTypes from 'prop-types';
import { Card } from 'antd';

// Promoted from order-management (its first user) once a second detail page
// (Vendor) needed the same "plain info card" recipe — see DataTable.jsx's <Card>
// wrapper, which this reuses exactly, for why the styling matches.
const InfoCard = ({ title, actions, children, className = '' }) => (
  <Card
    className={`!rounded-card !border-line dark:!border-line-dark !bg-surface dark:!bg-surface-dark !shadow-card-light dark:!shadow-card-dark transition-theme ${className}`}
  >
    {(title || actions) && (
      <div className="mb-4 flex items-center justify-between gap-2">
        {title && <h3 className="text-sm font-semibold uppercase tracking-wide text-ink-muted dark:text-ink-muted-dark">{title}</h3>}
        {actions}
      </div>
    )}
    {children}
  </Card>
);

InfoCard.propTypes = {
  title: PropTypes.node,
  actions: PropTypes.node,
  children: PropTypes.node,
  className: PropTypes.string,
};

export default InfoCard;
