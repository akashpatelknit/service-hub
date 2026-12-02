import PropTypes from 'prop-types';

// Same label/value styling DataTable's mobile disclosure (HideableFieldsList) already
// uses for its hideable-column rows — reused here rather than invented fresh.
const Field = ({ label, value }) => (
  <div>
    <div className="text-xs font-medium uppercase tracking-wide text-ink-muted dark:text-ink-muted-dark">{label}</div>
    <div className="mt-0.5 text-sm text-ink-primary dark:text-ink-primary-dark">{value ?? '—'}</div>
  </div>
);

Field.propTypes = {
  label: PropTypes.node.isRequired,
  value: PropTypes.node,
};

export default Field;
