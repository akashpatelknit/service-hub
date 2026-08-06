import PropTypes from 'prop-types';
import { Card } from 'antd';

// Local to order-management for now, not promoted into ds/ — DataTable and StatCard
// each hardcode their own card recipe inline rather than sharing one, so there's no
// existing packaged "plain info card" to import. This reuses that exact same recipe
// (see DataTable.jsx's <Card> wrapper) so this — the first ds-styled detail page in
// the app — stays visually consistent. Worth promoting into ds/ once a second detail
// page needs it.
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
