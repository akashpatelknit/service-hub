import React from 'react';
import PropTypes from 'prop-types';
import { getTone } from './tones';

// Stat tile: icon chip + big number on top, bold label below, then a small
// tone-colored tag + muted uppercase caption on the bottom row. The card itself
// is tinted with a soft gradient of its own tone so a row of these reads at a
// glance, the way a dashboard's summary strip should.
const StatCard = ({ icon, label, value, tone = 'brand', tag, caption, loading = false }) => {
  const t = getTone(tone);

  return (
    <div
      className={`rounded-[20px] border border-line dark:border-line-dark p-5 shadow-card-light dark:shadow-card-dark transition-theme hover:shadow-dropdown-light dark:hover:shadow-dropdown-dark ${t.cardGradient}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-theme ${t.chipBg}`}>
          {React.isValidElement(icon)
            ? React.cloneElement(icon, { className: `text-xl ${t.chipText} ${icon.props.className || ''}` })
            : null}
        </div>
        <span className="text-3xl font-bold tabular-nums text-ink-primary dark:text-ink-primary-dark">
          {loading ? '—' : value}
        </span>
      </div>

      <div className="mt-4 text-base font-semibold text-ink-primary dark:text-ink-primary-dark">{label}</div>

      {(tag || caption) && (
        <div className="mt-2 flex items-center gap-2">
          {tag && (
            <span className={`inline-flex items-center rounded-pill px-2.5 py-0.5 text-xs font-semibold transition-theme ${t.badgeBg} ${t.badgeText}`}>
              {tag}
            </span>
          )}
          {caption && (
            <span className="text-xs font-medium uppercase tracking-wide text-ink-muted dark:text-ink-muted-dark">{caption}</span>
          )}
        </div>
      )}
    </div>
  );
};

StatCard.propTypes = {
  icon: PropTypes.node.isRequired,
  label: PropTypes.node.isRequired,
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  tone: PropTypes.oneOf(['brand', 'success', 'danger', 'warning', 'info', 'purple', 'neutral']),
  tag: PropTypes.node,
  caption: PropTypes.node,
  loading: PropTypes.bool,
};

export default StatCard;
