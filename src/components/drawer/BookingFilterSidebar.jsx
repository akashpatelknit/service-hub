import { Drawer, Select, Input, DatePicker, InputNumber, Switch, Button, Badge } from 'antd';
import { FilterOutlined, ClearOutlined } from '@ant-design/icons';
import { statusOptions, paymentStatusOptions, priceRangeOptions } from '@/components/drawer/helper/booking';
import { useDataFetch } from '@/hooks/useData';
import { ENDPOINTS } from '@/apis/endpoints';

const { RangePicker } = DatePicker;
const { Option } = Select;

const BookingFilterSidebar = ({ isVisible, setIsVisible, filters, setFilters, activeFilters, setActiveFilters }) => {
  const { data: vendorOptions, isLoading: vendorOptionLoading } = useDataFetch(ENDPOINTS.OPTIONS.VENDORS);
  const { data: userOptions, isLoading: userOptionLoading } = useDataFetch(ENDPOINTS.OPTIONS.USERS);
  const { data: serviceOptions, isLoading: serviceLoading } = useDataFetch(ENDPOINTS.OPTIONS.SERVICES);
  const { data: categoryOptions, isLoading: categoryLoading } = useDataFetch(ENDPOINTS.OPTIONS.CATEGORIES);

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
                options={vendorOptions}
              />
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
                loading={serviceLoading}
                onChange={(value) => updateFilter('serviceId', value)}
                options={serviceOptions}
              />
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
                loading={categoryLoading}
                options={categoryOptions}
              />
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

        <FilterSection>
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
