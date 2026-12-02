import PropTypes from 'prop-types';
import dayjs from 'dayjs';
import { serviceOrderStatusMeta, productOrderStatusMeta, shippingStatusMeta } from '../constants/orderStatus';

// ProductOrderService also pushes shipment-tracking entries as `shipping:<status>`
// (see product-order/services/productOrder.service.js handleShipmentStatusUpdate) —
// those resolve against the shipping meta instead of the order-status meta.
const labelFor = (orderType, status) => {
  if (status?.startsWith('shipping:')) {
    return `${shippingStatusMeta(status.replace('shipping:', '')).label} (Shipping)`;
  }
  const meta = orderType === 'service' ? serviceOrderStatusMeta : productOrderStatusMeta;
  return meta(status).label;
};

const actorLabel = (entry) => {
  if (!entry.changedBy || entry.changedByModel === 'System') return 'System';
  const name = [entry.changedBy.firstName, entry.changedBy.lastName].filter(Boolean).join(' ');
  return name || entry.changedByModel;
};

const StatusHistoryTimeline = ({ entries, orderType }) => {
  if (!entries?.length) {
    return <p className="text-sm text-ink-secondary dark:text-ink-secondary-dark">No status changes recorded yet.</p>;
  }

  const ordered = [...entries].reverse();

  return (
    <ol>
      {ordered.map((entry, i) => (
        <li key={`${entry.status}-${entry.changedAt}-${i}`} className="relative flex gap-3">
          <div className="flex flex-col items-center">
            <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-primary dark:bg-primary-dark" />
            {i < ordered.length - 1 && <span className="w-px flex-1 bg-line dark:bg-line-dark" />}
          </div>
          <div className="pb-4">
            <div className="text-sm font-medium text-ink-primary dark:text-ink-primary-dark">{labelFor(orderType, entry.status)}</div>
            <div className="text-xs text-ink-muted dark:text-ink-muted-dark">
              {dayjs(entry.changedAt).format('MMM D, YYYY · h:mm A')} · {actorLabel(entry)}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
};

StatusHistoryTimeline.propTypes = {
  entries: PropTypes.array,
  orderType: PropTypes.oneOf(['service', 'product']).isRequired,
};

export default StatusHistoryTimeline;
