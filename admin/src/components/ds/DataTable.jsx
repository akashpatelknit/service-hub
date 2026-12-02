import { useState } from 'react';
import PropTypes from 'prop-types';
import { Card, Table, Dropdown, Modal, Skeleton, Input, Select, Pagination } from 'antd';
import { SearchOutlined, MoreOutlined, FilterOutlined, EditOutlined, StopOutlined, DownOutlined } from '@ant-design/icons';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import Button from './Button';
import EmptyState from './EmptyState';
import './data-table.css';

// Auto-appends a fixed-right actions column built from a per-row action list, so
// "Edit"/"Deactivate"/etc. can never scroll out of view under the horizontal scroll.
// Actions marked `primary` render as a small visible button; everything else
// collapses into the "⋮" dropdown (Deactivate/delete rendered in danger red).
const buildActionsColumn = (resolveActions) => ({
  key: '__actions',
  title: '',
  fixed: 'right',
  width: 64,
  render: (_, record) => {
    const resolved = resolveActions(record).filter(Boolean);
    const primary = resolved.filter((a) => a.primary);
    const menuActions = resolved.filter((a) => !a.primary);

    const items = menuActions.map((a) => ({
      key: a.key ?? a.label,
      label: a.label,
      icon: a.icon,
      danger: a.danger,
      onClick: () => {
        if (a.confirm) {
          Modal.confirm({
            title: a.confirm.title ?? `${a.label}?`,
            content: a.confirm.description,
            okText: a.label,
            okType: a.danger ? 'danger' : 'primary',
            onOk: a.onClick,
          });
        } else {
          a.onClick();
        }
      },
    }));

    return (
      <div className="flex items-center justify-end gap-1">
        {primary.map((a) => (
          <Button key={a.key ?? a.label} variant="icon" icon={a.icon} onClick={a.onClick} title={a.label} />
        ))}
        {items.length > 0 && (
          <Dropdown menu={{ items }} trigger={['click']} placement="bottomRight">
            <Button variant="icon" icon={<MoreOutlined className="rotate-90" />} />
          </Dropdown>
        )}
      </div>
    );
  },
});

// A column is "hideable" (demoted to the mobile disclosure) when it carries antd's
// `responsive` marker — reused as pure metadata here, never passed through to antd's
// own (differently-thresholded) responsive engine. The actions column is always
// essential, regardless of its own markers. `mobileHidden` drops a column from the
// mobile row entirely (e.g. a thumbnail column that can't render as inline text).
const isActionsColumn = (column) => column.key === '__actions';
const isHideableColumn = (column) => !isActionsColumn(column) && Array.isArray(column.responsive) && column.responsive.length > 0;

const sanitizeColumn = ({ responsive, mobileLabel, mobileHidden, ...rest }) => rest;

const getColumnValue = (column, record) => {
  const raw = column.dataIndex !== undefined ? record[column.dataIndex] : undefined;
  return column.render ? column.render(raw, record) : raw;
};

const HideableFieldsList = ({ columns, record }) => (
  <div className="flex flex-wrap gap-x-8 gap-y-3">
    {columns.map((column) => (
      <div key={column.key ?? column.dataIndex}>
        <div className="text-xs font-medium uppercase tracking-wide text-ink-muted dark:text-ink-muted-dark">
          {column.mobileLabel ?? column.title}
        </div>
        <div className="text-sm text-ink-primary dark:text-ink-primary-dark">{getColumnValue(column, record)}</div>
      </div>
    ))}
  </div>
);

HideableFieldsList.propTypes = {
  columns: PropTypes.array.isRequired,
  record: PropTypes.object.isRequired,
};

// Built-in mobile row, used whenever a table doesn't pass its own `mobileCard`
// override. A dense single line per record (title + inline fields + actions),
// derived from the same `columns` config every desktop table already uses — no
// separate per-page mobile component needed. Fields the desktop table demotes via
// `responsive` collapse behind a "Show details" disclosure instead of a horizontal
// scroll or a second component.
const CompactMobileRow = ({ record, essentialColumns, hideableColumns, actionsColumn }) => {
  const [expanded, setExpanded] = useState(false);
  const displayColumns = essentialColumns.filter((c) => !c.mobileHidden);
  const [titleColumn, ...inlineColumns] = displayColumns;

  return (
    <div>
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">{titleColumn ? getColumnValue(titleColumn, record) : null}</div>
        {inlineColumns.map((column) => (
          <div key={column.key ?? column.dataIndex} className="shrink-0 text-sm text-ink-secondary dark:text-ink-secondary-dark">
            {getColumnValue(column, record)}
          </div>
        ))}
        {actionsColumn && <div className="shrink-0">{actionsColumn.render(undefined, record)}</div>}
      </div>

      {hideableColumns.length > 0 && (
        <div className="mt-1">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="flex min-h-[44px] items-center gap-1 text-xs font-medium text-secondary dark:text-secondary-dark"
          >
            {expanded ? 'Hide details' : 'Show details'}
            <DownOutlined className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} style={{ fontSize: 10 }} />
          </button>
          {expanded && (
            <div className="mt-1 rounded-md bg-surface-sunken p-3 dark:bg-surface-dark-sunken">
              <HideableFieldsList columns={hideableColumns} record={record} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

CompactMobileRow.propTypes = {
  record: PropTypes.object.isRequired,
  essentialColumns: PropTypes.array.isRequired,
  hideableColumns: PropTypes.array.isRequired,
  actionsColumn: PropTypes.object,
};

const DataTable = ({
  columns,
  data = [],
  loading = false,
  rowKey = '_id',

  selectedRowKeys,
  onSelectedRowKeysChange,

  searchPlaceholder = 'Search...',
  searchValue,
  onSearch,
  filters = [],
  primaryAction,
  secondaryAction,
  toolbarExtra,

  actions,
  onEdit,
  onDeactivate,

  emptyTitle = 'No records yet',
  emptyDescription,
  emptyState,

  pagination,
  onPaginationChange,
  pageSizeOptions = [10, 12, 20, 50],

  mobileCard,
  rowClassName,
}) => {
  const { isMobile } = useBreakpoint();
  const [internalSelectedKeys, setInternalSelectedKeys] = useState([]);
  const selection = selectedRowKeys ?? internalSelectedKeys;
  const setSelection = onSelectedRowKeysChange ?? setInternalSelectedKeys;

  const resolveActions =
    actions ??
    ((record) =>
      [
        onEdit && { key: 'edit', label: 'Edit', icon: <EditOutlined />, onClick: () => onEdit(record) },
        onDeactivate && {
          key: 'deactivate',
          label: 'Deactivate',
          icon: <StopOutlined />,
          danger: true,
          confirm: { title: 'Deactivate this item?' },
          onClick: () => onDeactivate(record),
        },
      ].filter(Boolean));

  const hasRowActions = Boolean(actions || onEdit || onDeactivate);
  // The actions column either comes from the generic `actions`/`onEdit`/`onDeactivate`
  // resolver above, or — for tables with per-row-conditional actions (e.g. Vendor
  // Requests) — is already authored directly into `columns` as `key: '__actions'`.
  const allColumns = hasRowActions ? [...columns, buildActionsColumn(resolveActions)] : columns;
  const actionsColumn = allColumns.find(isActionsColumn);
  const dataColumns = allColumns.filter((c) => !isActionsColumn(c));
  const essentialColumns = dataColumns.filter((c) => !isHideableColumn(c));
  const hideableColumns = dataColumns.filter(isHideableColumn);

  const isEmpty = !loading && data.length === 0;
  const showToolbar = Boolean(onSearch || filters.length > 0 || primaryAction || secondaryAction || toolbarExtra);

  const limit = pagination?.limit || 10;
  const currentPage = pagination?.currentPage || 1;
  const total = pagination?.total ?? data.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const rangeStart = total === 0 ? 0 : (currentPage - 1) * limit + 1;
  const rangeEnd = Math.min(currentPage * limit, total);

  // Tablet renders the same columns as desktop (only mobile demotes/hides fields) —
  // narrower tablet widths fall back on the table's existing horizontal scroll.
  const tableColumns = allColumns.map(sanitizeColumn);

  return (
    <Card className="!rounded-card !border-line dark:!border-line-dark !bg-surface dark:!bg-surface-dark !shadow-card-light dark:!shadow-card-dark transition-theme" styles={{ body: { padding: 0 } }}>
      {showToolbar && (
        <div className="flex flex-col gap-3 border-b border-line dark:border-line-dark bg-surface-sunken dark:bg-surface-dark-sunken px-4 py-3 transition-theme">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {onSearch ? (
              <Input
                allowClear
                size="middle"
                prefix={<SearchOutlined className="text-ink-muted dark:text-ink-muted-dark" />}
                placeholder={searchPlaceholder}
                value={searchValue}
                onChange={(e) => onSearch(e.target.value || undefined)}
                className="w-full sm:w-64"
              />
            ) : (
              <span />
            )}
            <div className="flex flex-wrap items-center gap-2">
              {filters.map((f) => (
                <Select
                  key={f.key}
                  allowClear
                  size="middle"
                  suffixIcon={<FilterOutlined className="text-ink-muted dark:text-ink-muted-dark" />}
                  placeholder={f.placeholder}
                  value={f.value}
                  onChange={f.onChange}
                  options={f.options}
                  showSearch={f.showSearch}
                  optionFilterProp={f.showSearch ? 'label' : undefined}
                  disabled={f.disabled}
                  className={f.className || 'w-full sm:w-40'}
                />
              ))}
              {secondaryAction && (
                <Button variant="secondary" icon={secondaryAction.icon} onClick={secondaryAction.onClick} className="w-full sm:w-auto">
                  {secondaryAction.label}
                </Button>
              )}
              {primaryAction && (
                <Button variant="primary" icon={primaryAction.icon} onClick={primaryAction.onClick} className="w-full sm:w-auto">
                  {primaryAction.label}
                </Button>
              )}
            </div>
          </div>
          {toolbarExtra}
        </div>
      )}

      {loading ? (
        <div className="p-6">
          <Skeleton active paragraph={{ rows: 6 }} />
        </div>
      ) : isEmpty ? (
        emptyState ?? (
          <EmptyState
            title={emptyTitle}
            description={emptyDescription}
            actionLabel={primaryAction?.label}
            onAction={primaryAction?.onClick}
          />
        )
      ) : isMobile ? (
        <div className="divide-y divide-line dark:divide-line-dark">
          {data.map((record) => (
            <div key={record[rowKey]} className="px-4 py-3">
              {mobileCard ? (
                mobileCard(record)
              ) : (
                <CompactMobileRow
                  record={record}
                  essentialColumns={essentialColumns}
                  hideableColumns={hideableColumns}
                  actionsColumn={actionsColumn}
                />
              )}
            </div>
          ))}
        </div>
      ) : (
        <Table
          className="ds-table"
          columns={tableColumns}
          dataSource={data}
          rowKey={rowKey}
          pagination={false}
          rowSelection={{
            selectedRowKeys: selection,
            onChange: setSelection,
          }}
          scroll={{ x: 'max-content' }}
          size="middle"
          rowClassName={(record) => rowClassName?.(record) ?? (record.isDeleted ? 'row-deleted' : '')}
        />
      )}

      {!loading && !isEmpty && pagination && (
        <div className="flex flex-col items-center justify-between gap-3 border-t border-line dark:border-line-dark px-4 py-3 sm:flex-row transition-theme">
          {isMobile ? (
            <div className="flex w-full flex-col items-center gap-2">
              <span className="text-sm tabular-nums text-ink-muted dark:text-ink-muted-dark">
                {rangeStart}-{rangeEnd} of {total}
              </span>
              <div className="flex w-full items-center justify-between gap-3">
                <Button
                  variant="secondary"
                  disabled={currentPage <= 1}
                  onClick={() => onPaginationChange?.({ page: currentPage - 1, limit })}
                >
                  Prev
                </Button>
                <span className="text-sm text-ink-secondary dark:text-ink-secondary-dark">
                  Page {currentPage} of {totalPages}
                </span>
                <Button
                  variant="secondary"
                  disabled={currentPage >= totalPages}
                  onClick={() => onPaginationChange?.({ page: currentPage + 1, limit })}
                >
                  Next
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 text-sm text-ink-secondary dark:text-ink-secondary-dark">
                <span>Show</span>
                <Select
                  size="small"
                  value={limit}
                  onChange={(value) => onPaginationChange?.({ page: 1, limit: value })}
                  options={pageSizeOptions.map((n) => ({ label: n, value: n }))}
                  className="w-16"
                />
                <span>per page</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm tabular-nums text-ink-muted dark:text-ink-muted-dark">
                  {rangeStart}-{rangeEnd} of {total}
                </span>
                <Pagination
                  current={currentPage}
                  total={total}
                  pageSize={limit}
                  showSizeChanger={false}
                  onChange={(page) => onPaginationChange?.({ page, limit })}
                />
              </div>
            </>
          )}
        </div>
      )}
    </Card>
  );
};

DataTable.propTypes = {
  columns: PropTypes.array.isRequired,
  data: PropTypes.array,
  loading: PropTypes.bool,
  rowKey: PropTypes.string,
  selectedRowKeys: PropTypes.array,
  onSelectedRowKeysChange: PropTypes.func,
  searchPlaceholder: PropTypes.string,
  searchValue: PropTypes.string,
  onSearch: PropTypes.func,
  filters: PropTypes.array,
  primaryAction: PropTypes.shape({ label: PropTypes.node, icon: PropTypes.node, onClick: PropTypes.func }),
  secondaryAction: PropTypes.shape({ label: PropTypes.node, icon: PropTypes.node, onClick: PropTypes.func }),
  toolbarExtra: PropTypes.node,
  actions: PropTypes.func,
  onEdit: PropTypes.func,
  onDeactivate: PropTypes.func,
  emptyTitle: PropTypes.string,
  emptyDescription: PropTypes.string,
  emptyState: PropTypes.node,
  pagination: PropTypes.shape({ currentPage: PropTypes.number, total: PropTypes.number, limit: PropTypes.number }),
  onPaginationChange: PropTypes.func,
  pageSizeOptions: PropTypes.arrayOf(PropTypes.number),
  mobileCard: PropTypes.func,
  rowClassName: PropTypes.func,
};

export default DataTable;
