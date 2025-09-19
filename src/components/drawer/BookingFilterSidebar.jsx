import { Drawer, Select, Input, DatePicker, InputNumber, Switch, Button, Badge, Card, Collapse, Space } from 'antd';
import { FilterOutlined, ClearOutlined, SearchOutlined } from '@ant-design/icons';
import { statusOptions, paymentStatusOptions, priceRangeOptions } from '@/components/drawer/helper/booking';
import { useDataFetch } from '@/hooks/useData';
import { ENDPOINTS } from '@/apis/endpoints';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;
const { Option } = Select;

const BookingFilterSidebar = ({ isVisible, setIsVisible, filters, setFilters, activeFilters, setActiveFilters }) => {
  const { data: vendorOptions, isLoading: vendorOptionLoading } = useDataFetch(ENDPOINTS.OPTIONS.VENDORS);
  const { data: userOptions, isLoading: userOptionLoading } = useDataFetch(ENDPOINTS.OPTIONS.USERS);

  const mockData = {
    users: [
      { id: '1', name: 'John Doe', email: 'john@example.com' },
      { id: '2', name: 'Jane Smith', email: 'jane@example.com' },
    ],
    vendors: [
      { id: '1', name: 'Vendor A' },
      { id: '2', name: 'Vendor B' },
    ],
    services: [
      { id: '1', title: 'Home Cleaning' },
      { id: '2', title: 'Plumbing' },
    ],
    categories: [
      { id: '1', name: 'Cleaning' },
      { id: '2', name: 'Repairs' },
    ],
  };

  const updateFilter = (key, value) => {
    let newFilters;

    if (key === 'dateRange') {
      if (value && value.length === 2) {
        // When both start and end dates are selected
        newFilters = {
          ...filters,
          dateFrom: value[0].startOf('day').toISOString(), // start of first day
          dateTo: value[1].endOf('day').toISOString(), // end of last day
          dateRange: value, // keep the actual range in state for the component
        };
      } else {
        // When cleared
        newFilters = {
          ...filters,
          gte: undefined,
          lte: undefined,
          dateRange: null,
        };
      }
    } else {
      newFilters = { ...filters, [key]: value };
    }

    setFilters(newFilters);

    // Count active filters
    const count = Object.values(newFilters).filter(
      (value) =>
        value !== undefined && value !== null && value !== '' && (Array.isArray(value) ? value.length > 0 : true)
    ).length;

    setActiveFilters(count);
  };

  const handleApplyFilters = () => {
    console.log('Applied filters:', filters);
    // Here you would typically call your API or update your data
  };

  const handleClearFilters = () => {
    setFilters({});
    setActiveFilters(0);
    console.log('Filters cleared');
  };

  const FilterSection = ({ title, children, className = '' }) => (
    <div className={`space-y-4 ${className}`}>{children}</div>
  );

  return (
    <Drawer
      title={
        <div className="flex items-center justify-between">
          <span className="flex items-center">
            <FilterOutlined className="mr-2" />
            Filter Bookings
          </span>
          {activeFilters > 0 && <Badge count={activeFilters} className="ml-2" />}
        </div>
      }
      placement="right"
      onClose={() => setIsVisible(false)}
      open={isVisible}
      width={600}
      footer={
        <div className="flex justify-between">
          <Button icon={<ClearOutlined />} onClick={handleClearFilters} disabled={activeFilters === 0}>
            Clear All
          </Button>
          <Button type="primary" icon={<SearchOutlined />} onClick={handleApplyFilters}>
            Apply Filters
          </Button>
        </div>
      }
    >
      <div className="h-full overflow-y-auto pb-16 space-y-4">
        <FilterSection>
          <div className="flex items-center justify-between gap-4">
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-2">Booking Status</label>
              <Select
                // mode="multiple"
                placeholder="Select status"
                allowClear
                showSearch
                optionFilterProp="children"
                className="w-full"
                value={filters.status}
                onChange={(value) => updateFilter('status', value)}
              >
                {statusOptions.map((option) => (
                  <Option key={option.value} value={option.value}>
                    {option.label}
                  </Option>
                ))}
              </Select>
            </div>

            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-2">Payment Status</label>
              <Select
                placeholder="Select payment status"
                allowClear
                className="w-full"
                value={filters.paymentStatus}
                onChange={(value) => updateFilter('paymentStatus', value)}
              >
                {paymentStatusOptions.map((option) => (
                  <Option key={option.value} value={option.value}>
                    {option.label}
                  </Option>
                ))}
              </Select>
            </div>
          </div>
          {/* <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cancelled By</label>
            <Select
              placeholder="Select who cancelled"
              allowClear
              className="w-full"
              value={filters.cancelledBy}
              onChange={(value) => updateFilter('cancelledBy', value)}
            >
              {cancelledByOptions.map((option) => (
                <Option key={option.value} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </Select>
          </div> */}
        </FilterSection>

        <FilterSection>
          <div className="grid grid-cols-2 gap-4">
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-2">Customer</label>
              <Select
                placeholder="Select customer"
                allowClear
                showSearch
                optionFilterProp="children"
                className="w-full overflow-hidden"
                value={filters.userId}
                onChange={(value) => updateFilter('userId', value)}
                loading={userOptionLoading}
                filterOption={(input, option) => option.children.toLowerCase().includes(input.toLowerCase())}
              >
                {Array.isArray(userOptions) &&
                  userOptions.map((user) => (
                    <Option key={user.id} value={user.id}>
                      {user.label} {user.email && <span>({user.email})</span>}
                    </Option>
                  ))}
              </Select>
            </div>

            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-2">Vendor</label>
              <Select
                placeholder="Select vendor"
                allowClear
                showSearch
                optionFilterProp="children"
                className="w-full"
                value={filters.vendorId}
                loading={vendorOptionLoading}
                onChange={(value) => updateFilter('vendorId', value)}
              >
                {Array.isArray(vendorOptions) &&
                  vendorOptions.map((vendor) => (
                    <Option key={vendor.id} value={vendor.id}>
                      {vendor.name} {vendor.email && <span>({vendor.email})</span>}
                    </Option>
                  ))}
              </Select>
            </div>
          </div>
        </FilterSection>

        <FilterSection>
          <div className="grid grid-cols-2 gap-4">
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-2">Service</label>
              <Select
                placeholder="Select service"
                allowClear
                showSearch
                optionFilterProp="children"
                className="w-full"
                value={filters.serviceId}
                onChange={(value) => updateFilter('serviceId', value)}
              >
                {mockData.services.map((service) => (
                  <Option key={service.id} value={service.id}>
                    {service.title}
                  </Option>
                ))}
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <Select
                placeholder="Select category"
                allowClear
                showSearch
                optionFilterProp="children"
                className="w-full"
                value={filters.categoryId}
                onChange={(value) => updateFilter('categoryId', value)}
              >
                {mockData.categories.map((category) => (
                  <Option key={category.id} value={category.id}>
                    {category.name}
                  </Option>
                ))}
              </Select>
            </div>
          </div>
        </FilterSection>

        <FilterSection>
          <div className="grid grid-cols-2 gap-4">
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
              <RangePicker
                className="w-full"
                format="YYYY-MM-DD"
                value={filters.dateRange}
                onChange={(value) => updateFilter('dateRange', value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Time Slot</label>
              <Input
                placeholder="e.g., 10:00 AM - 12:00 PM"
                allowClear
                value={filters.timeSlot}
                onChange={(e) => updateFilter('timeSlot', e.target.value)}
              />
            </div>
          </div>
        </FilterSection>

        <FilterSection>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
            <Select
              placeholder="Select price range"
              allowClear
              className="w-full"
              value={filters.priceRange}
              onChange={(value) => updateFilter('priceRange', value)}
            >
              {priceRangeOptions.map((option) => (
                <Option key={option.value} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Min Amount</label>
              <InputNumber
                placeholder="Min ₹"
                min={0}
                className="w-full"
                value={filters.minAmount}
                onChange={(value) => updateFilter('minAmount', value)}
                formatter={(value) => `₹ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                parser={(value) => value.replace(/₹\s?|(,*)/g, '')}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Max Amount</label>
              <InputNumber
                placeholder="Max ₹"
                min={0}
                className="w-full"
                value={filters.maxAmount}
                onChange={(value) => updateFilter('maxAmount', value)}
                formatter={(value) => `₹ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                parser={(value) => value.replace(/₹\s?|(,*)/g, '')}
              />
            </div>
          </div>
        </FilterSection>

        {/* <FilterSection>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
            <Input
              placeholder="Enter city"
              allowClear
              value={filters.city}
              onChange={(e) => updateFilter('city', e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
            <Input
              placeholder="Enter state"
              allowClear
              value={filters.state}
              onChange={(e) => updateFilter('state', e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
            <Input
              placeholder="Enter country"
              allowClear
              value={filters.country}
              onChange={(e) => updateFilter('country', e.target.value)}
            />
          </div>
        </FilterSection> */}

        <FilterSection>
          {/* <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Platform</label>
            <Select
              placeholder="Select platform"
              allowClear
              className="w-full"
              value={filters.platform}
              onChange={(value) => updateFilter('platform', value)}
            >
              {platformOptions.map((option) => (
                <Option key={option.value} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </Select>
          </div> */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Has Rating</label>
            <Switch
              checkedChildren="Yes"
              unCheckedChildren="No"
              checked={filters.hasRating}
              onChange={(checked) => updateFilter('hasRating', checked)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <Input.Search
              placeholder="Search in notes, coupon codes..."
              allowClear
              value={filters.search}
              onChange={(e) => updateFilter('search', e.target.value)}
            />
          </div>
        </FilterSection>

        {/* Quick Filter Summary */}
        {activeFilters > 0 && (
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="text-sm font-semibold text-blue-800 mb-2">Active Filters ({activeFilters})</h4>
            <div className="space-y-1">
              {Object.entries(filters).map(([key, value]) => {
                if (!value || (Array.isArray(value) && value.length === 0)) return null;

                let displayValue = value;
                if (Array.isArray(value)) {
                  displayValue = value.join(', ');
                } else if (typeof value === 'boolean') {
                  displayValue = value ? 'Yes' : 'No';
                }

                return (
                  <div key={key} className="text-xs text-blue-700">
                    <span className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>{' '}
                    {displayValue}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </Drawer>
  );
};

export default BookingFilterSidebar;
