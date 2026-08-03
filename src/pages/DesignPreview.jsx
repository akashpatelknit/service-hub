import { useMemo, useState } from 'react';
import Header from '@/components/common/header/header';
import Sidebar from '@/components/common/sidebar/main-sidebar';
import { Button, DataTable, StatusBadge, StatCard, PageHeader } from '@/components/ds';
import { PlusOutlined, ExportOutlined, AppstoreOutlined, CheckCircleOutlined, StopOutlined, StarOutlined } from '@ant-design/icons';

// Unauthenticated scratch route (/design-preview) used only to visually verify the
// design-system tokens, toggle, Button presets, and DataTable end-to-end without
// needing to log in. Safe to delete once Step 4 (real pages) has been signed off.

const RAW_CATEGORIES = [
  { _id: '1', categoryId: 'CAT-1001', name: 'Home Cleaning', description: 'Deep cleaning, dusting & sanitization', totalProduct: 24, status: 'active' },
  { _id: '2', categoryId: 'CAT-1002', name: 'Plumbing', description: 'Leak repair, fittings & installation', totalProduct: 12, status: 'active' },
  { _id: '3', categoryId: 'CAT-1003', name: 'Electrical', description: 'Wiring, switches & appliance repair', totalProduct: 18, status: 'pending' },
  { _id: '4', categoryId: 'CAT-1004', name: 'Salon at Home', description: 'Haircut, styling & grooming', totalProduct: 31, status: 'active' },
  { _id: '5', categoryId: 'CAT-1005', name: 'Appliance Repair', description: 'AC, fridge & washing machine service', totalProduct: 9, status: 'inactive' },
  { _id: '6', categoryId: 'CAT-1006', name: 'Pest Control', description: 'General & termite treatment', totalProduct: 6, status: 'active' },
];

const STATUS_TONE = { active: 'success', inactive: 'danger', pending: 'warning' };
const STATUS_LABEL = { active: 'Active', inactive: 'Inactive', pending: 'Pending' };

const DesignPreview = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState();
  const [statusFilter, setStatusFilter] = useState();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const filtered = useMemo(
    () =>
      RAW_CATEGORIES.filter((c) => !statusFilter || c.status === statusFilter).filter(
        (c) => !search || c.name.toLowerCase().includes(search.toLowerCase())
      ),
    [search, statusFilter]
  );

  const columns = [
    { title: 'Category ID', dataIndex: 'categoryId', sorter: (a, b) => a.categoryId.localeCompare(b.categoryId) },
    {
      title: 'Category',
      dataIndex: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
      render: (name) => <span className="font-medium text-ink-primary dark:text-ink-primary-dark">{name}</span>,
    },
    {
      title: 'Description',
      dataIndex: 'description',
      sorter: (a, b) => a.description.localeCompare(b.description),
      render: (d) => <span className="text-ink-secondary dark:text-ink-secondary-dark">{d}</span>,
    },
    { title: 'Total Product', dataIndex: 'totalProduct', width: 130, sorter: (a, b) => a.totalProduct - b.totalProduct },
    {
      title: 'Status',
      dataIndex: 'status',
      width: 120,
      sorter: (a, b) => a.status.localeCompare(b.status),
      render: (status) => <StatusBadge tone={STATUS_TONE[status]} label={STATUS_LABEL[status]} />,
    },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-page dark:bg-page-dark transition-theme">
      <div className={`transition-all duration-300 ease-in-out ${collapsed ? 'w-[80px]' : 'w-[256px]'}`}>
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      </div>
      <div className="flex flex-col flex-1 min-w-0">
        <Header collapsed={collapsed} setCollapsed={setCollapsed} />
        <div className="flex-1 p-8 mt-[70px] overflow-auto transition-theme">
          <PageHeader
            breadcrumb={['Main Menu', 'Management Category']}
            title="Management Category"
            subtitle="Design system preview — Button presets and the shared DataTable, both themes."
          />

          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-muted dark:text-ink-muted-dark">
            Button presets
          </p>
          <div className="mb-8 flex flex-wrap items-center gap-3 rounded-card border border-line dark:border-line-dark bg-surface dark:bg-surface-dark p-4 transition-theme">
            <Button variant="primary" icon={<PlusOutlined />}>
              Add Category
            </Button>
            <Button variant="secondary" icon={<ExportOutlined />}>
              Export Category
            </Button>
            <Button variant="tertiary">View details</Button>
            <Button variant="tertiary" danger>
              Remove
            </Button>
            <Button variant="icon" icon={<PlusOutlined />} />
          </div>

          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={<AppstoreOutlined />}
              label="Total Categories"
              value={RAW_CATEGORIES.length}
              tone="brand"
              tag="Overview"
              caption="All categories"
            />
            <StatCard
              icon={<CheckCircleOutlined />}
              label="Active"
              value={RAW_CATEGORIES.filter((c) => c.status === 'active').length}
              tone="success"
              tag="Active"
              caption="This page"
            />
            <StatCard
              icon={<StopOutlined />}
              label="Inactive"
              value={RAW_CATEGORIES.filter((c) => c.status === 'inactive').length}
              tone="danger"
              tag="Inactive"
              caption="This page"
            />
            <StatCard
              icon={<StarOutlined />}
              label="Featured"
              value={2}
              tone="purple"
              tag="Featured"
              caption="Promoted"
            />
          </div>

          <DataTable
            columns={columns}
            data={filtered.slice((page - 1) * limit, page * limit)}
            searchPlaceholder="Search categories..."
            searchValue={search}
            onSearch={(v) => {
              setSearch(v);
              setPage(1);
            }}
            filters={[
              {
                key: 'status',
                placeholder: 'Filter by status',
                value: statusFilter,
                onChange: (v) => {
                  setStatusFilter(v);
                  setPage(1);
                },
                options: [
                  { label: 'Active', value: 'active' },
                  { label: 'Inactive', value: 'inactive' },
                  { label: 'Pending', value: 'pending' },
                ],
              },
            ]}
            primaryAction={{ label: 'Add Category', icon: <PlusOutlined />, onClick: () => {} }}
            secondaryAction={{ label: 'Export Category', icon: <ExportOutlined />, onClick: () => {} }}
            onEdit={() => {}}
            onDeactivate={() => {}}
            pagination={{ currentPage: page, total: filtered.length, limit }}
            onPaginationChange={({ page: p, limit: l }) => {
              setPage(p);
              setLimit(l);
            }}
            emptyTitle="No categories yet"
            emptyDescription="Categories are the top-level groupings vendors and customers browse the catalog by."
          />
        </div>
      </div>
    </div>
  );
};

export default DesignPreview;
