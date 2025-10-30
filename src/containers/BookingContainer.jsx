import { ENDPOINTS } from '@/apis/endpoints';
import BookingFilterSidebar from '@/components/drawer/BookingFilterSidebar';
import DataTable from '@/components/table/DataTable';
import useBookingContainer from '@/hooks/booking/useBookingContainer';
import { useDataFetch } from '@/hooks/useData';
import { Badge, Button, Input, Space } from 'antd';
import { useState, useCallback, useMemo, useEffect } from 'react';

import { FilterOutlined, SearchOutlined, ClearOutlined, PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import PageHeader from '@/components/common/PageHeader';
import ServicePerformanceCard from '@/components/ServicePerformanceCard';

const BookingContainer = ({ bookingType }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilters, setActiveFilters] = useState(0);
  const [filters, setFilters] = useState({
    status: bookingType,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');

  const { columns } = useBookingContainer();

  useEffect(() => {
    setFilters({
      ...filters,
      status: bookingType,
    });
  }, [bookingType]);

  console.log('bookingType', bookingType, filters);

  // Include pagination parameters in the API call
  const { data, loading, refetch } = useDataFetch(ENDPOINTS.BOOKINGS.INDEX, {
    params: {
      ...filters,
      page: currentPage,
      limit: pageSize,
    },
    invalidateKey: bookingType,
  });

  const allBookings = data?.bookings || [];
  const originalPagination = data?.pagination;

  // Frontend search filtering
  const filteredBookings = useMemo(() => {
    if (!searchQuery.trim()) {
      return allBookings;
    }

    const query = searchQuery.toLowerCase().trim();

    return allBookings.filter((booking) => {
      const customerName = booking.customer?.name?.toLowerCase() || '';
      const vendorName = booking.vendor?.name?.toLowerCase() || '';
      const customerEmail = booking.customer?.email?.toLowerCase() || '';
      const vendorEmail = booking.vendor?.email?.toLowerCase() || '';
      const customerPhone = booking.customer?.phone?.toLowerCase() || '';
      const vendorPhone = booking.vendor?.phone?.toLowerCase() || '';

      return (
        customerName.includes(query) ||
        vendorName.includes(query) ||
        customerEmail.includes(query) ||
        vendorEmail.includes(query) ||
        customerPhone.includes(query) ||
        vendorPhone.includes(query)
      );
    });
  }, [allBookings, searchQuery]);

  // Create modified pagination for filtered results
  const modifiedPagination = useMemo(() => {
    if (!searchQuery.trim()) {
      return originalPagination;
    }

    // For filtered results, we need to handle pagination differently
    const totalFiltered = filteredBookings.length;
    const totalPages = Math.ceil(totalFiltered / pageSize);

    return {
      currentPage: 1, // Always start from page 1 for search results
      totalPages,
      totalBookings: totalFiltered,
      limit: pageSize,
      hasNextPage: totalPages > 1,
      hasPrevPage: false,
    };
  }, [filteredBookings.length, pageSize, searchQuery, originalPagination]);

  // Get paginated data for current page (only for search results)
  const paginatedData = useMemo(() => {
    if (!searchQuery.trim()) {
      return filteredBookings; // Return server-paginated data as is
    }

    // For search results, handle pagination on frontend
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return filteredBookings.slice(startIndex, endIndex);
  }, [filteredBookings, currentPage, pageSize, searchQuery]);

  // Handle pagination changes
  const handlePaginationChange = useCallback(
    ({ page, pageSize: newPageSize }) => {
      setCurrentPage(page);
      if (newPageSize !== pageSize) {
        setPageSize(newPageSize);
        setCurrentPage(1); // Reset to first page when changing page size
      }
    },
    [pageSize]
  );

  // Reset pagination when filters change
  const handleFiltersChange = useCallback((newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1); // Reset to first page when filters change
  }, []);

  // Handle search input changes
  const handleSearchChange = useCallback((e) => {
    const value = e.target.value;
    setSearchQuery(value);
    setCurrentPage(1); // Reset to first page when search changes
  }, []);

  // Clear search
  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
    setCurrentPage(1);
  }, []);

  return (
    <div className="space-y-4">
      <PageHeader
        title="Bookings Management"
        subtitle="Manage service bookings, pricing, and availability"
        actions={
          <Space>
            <Button icon={<ReloadOutlined />} onClick={refetch} loading={loading}>
              Refresh
            </Button>
          </Space>
        }
      />

      {/* <ServicePerformanceCard /> */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1 max-w-md">
          <Input
            placeholder="Search by vendor or customer name, email, phone..."
            value={searchQuery}
            onChange={handleSearchChange}
            prefix={<SearchOutlined />}
            suffix={
              searchQuery ? (
                <Button
                  type="text"
                  size="small"
                  icon={<ClearOutlined />}
                  onClick={handleClearSearch}
                  style={{ padding: '0 4px' }}
                />
              ) : null
            }
            allowClear
          />
        </div>
        <Badge count={activeFilters}>
          <Button onClick={() => setIsVisible(true)} icon={<FilterOutlined />}>
            Filter
          </Button>
        </Badge>
      </div>

      {searchQuery && (
        <div className="text-sm text-gray-600">
          Showing {filteredBookings.length} result{filteredBookings.length !== 1 ? 's' : ''} for "{searchQuery}"
        </div>
      )}

      <BookingFilterSidebar
        isVisible={isVisible}
        setIsVisible={setIsVisible}
        filters={filters}
        setFilters={handleFiltersChange}
        activeFilters={activeFilters}
        setActiveFilters={setActiveFilters}
      />

      <DataTable
        columns={columns}
        tableData={paginatedData}
        loading={loading}
        pagination={originalPagination}
        onPaginationChange={handlePaginationChange}
      />
    </div>
  );
};

export default BookingContainer;
