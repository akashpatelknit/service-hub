import PropTypes from 'prop-types';

// App-wide list-page header: optional breadcrumb trail, title, subtitle, and a
// right-aligned actions slot (primary/secondary buttons).
const PageHeader = ({ breadcrumb, title, subtitle, actions }) => (
  <div className="mb-6">
    {breadcrumb && breadcrumb.length > 0 && (
      <nav className="mb-2 flex items-center gap-1.5 text-xs text-ink-muted dark:text-ink-muted-dark">
        {breadcrumb.map((crumb, i) => (
          <span key={i} className="flex items-center gap-1.5">
            {i > 0 && <span className="text-ink-muted dark:text-ink-muted-dark">›</span>}
            <span className={i === breadcrumb.length - 1 ? 'text-ink-secondary dark:text-ink-secondary-dark' : ''}>{crumb}</span>
          </span>
        ))}
      </nav>
    )}
    <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h1 className="text-[26px] font-bold leading-tight tracking-tight text-ink-primary dark:text-ink-primary-dark">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-ink-secondary dark:text-ink-secondary-dark">{subtitle}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  </div>
);

PageHeader.propTypes = {
  breadcrumb: PropTypes.arrayOf(PropTypes.node),
  title: PropTypes.node.isRequired,
  subtitle: PropTypes.node,
  actions: PropTypes.node,
};

export default PageHeader;
