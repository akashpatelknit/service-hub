import React, { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { fetchAllServiceBooking } from '../apis';
import BookingTable from '../../../../components/bookings/BookingTable';
import EnhancedBookingTable from '../../../../components/bookings/BookingTableEnhanced';

const Booking = ({ bookingType = 'all' }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [dateRange, setDateRange] = useState([
    dayjs(new Date().setHours(0, 0, 0)),
    dayjs(new Date().setHours(23, 59, 59)),
  ]);

  useEffect(() => {
    setLoading(true);
    fetchAllServiceBooking(setBookings).finally(() => setLoading(false));
  }, []);

  // Booking type configurations
  const bookingTypeConfig = {
    all: {
      title: 'All Bookings',
      description: 'Complete overview of all bookings',
      statuses: ['pending', 'confirmed', 'ongoing', 'completed', 'cancelled', 'canceled'],
      color: '#1890ff',
    },
    active: {
      title: 'Active Bookings',
      description: 'Bookings that are confirmed and scheduled',
      statuses: ['confirmed'],
      color: '#52c41a',
    },
    ongoing: {
      title: 'Ongoing Bookings',
      description: 'Services currently in progress',
      statuses: ['ongoing'],
      color: '#fa8c16',
    },
    completed: {
      title: 'Completed Bookings',
      description: 'Successfully finished services',
      statuses: ['completed'],
      color: '#52c41a',
    },
    cancelled: {
      title: 'Cancelled Bookings',
      description: 'Cancelled or rejected bookings',
      statuses: ['cancelled', 'canceled'],
      color: '#f5222d',
    },
    pending: {
      title: 'Pending Bookings',
      description: 'Awaiting confirmation or assignment',
      statuses: ['pending'],
      color: '#fa541c',
    },
    today: {
      title: "Today's Bookings",
      description: 'All bookings scheduled for today',
      statuses: ['pending', 'confirmed', 'ongoing', 'completed'],
      filterByDate: true,
      color: '#722ed1',
    },
    upcoming: {
      title: 'Upcoming Bookings',
      description: 'Future scheduled bookings',
      statuses: ['confirmed', 'pending'],
      filterByFutureDate: true,
      color: '#13c2c2',
    },
    overdue: {
      title: 'Overdue Bookings',
      description: 'Past due bookings that need attention',
      statuses: ['pending', 'confirmed'],
      filterByPastDate: true,
      color: '#f5222d',
    },
  };

  // Filter bookings based on type
  const filteredBookings = useMemo(() => {
    const config = bookingTypeConfig[bookingType] || bookingTypeConfig.all;
    let filtered = bookings;

    // Filter by status
    if (config.statuses && config.statuses.length > 0) {
      filtered = filtered.filter((booking) => config.statuses.includes(booking.status?.toLowerCase()));
    }

    // Filter by date conditions
    const today = dayjs();

    if (config.filterByDate) {
      // Today's bookings
      filtered = filtered.filter((booking) => dayjs(booking.date).isSame(today, 'day'));
    } else if (config.filterByFutureDate) {
      // Future bookings
      filtered = filtered.filter((booking) => dayjs(booking.date).isAfter(today, 'day'));
    } else if (config.filterByPastDate) {
      // Past bookings that are still pending/confirmed (overdue)
      filtered = filtered.filter((booking) => dayjs(booking.date).isBefore(today, 'day'));
    }

    return filtered;
  }, [bookings, bookingType]);

  // Get current configuration
  const currentConfig = bookingTypeConfig[bookingType] || bookingTypeConfig.all;

  // Calculate statistics for current view
  const statistics = useMemo(() => {
    const total = filteredBookings.length;
    const revenue = filteredBookings
      .filter((booking) => booking.paymentStatus === 'paid')
      .reduce((sum, booking) => sum + (booking.price || 0), 0);

    const statusBreakdown = filteredBookings.reduce((acc, booking) => {
      const status = booking.status?.toLowerCase() || 'unknown';
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, {});

    const paymentBreakdown = filteredBookings.reduce((acc, booking) => {
      const payment = booking.paymentStatus?.toLowerCase() || 'unknown';
      acc[payment] = (acc[payment] || 0) + 1;
      return acc;
    }, {});

    return {
      total,
      revenue,
      statusBreakdown,
      paymentBreakdown,
    };
  }, [filteredBookings]);

  // Render booking table with enhanced props
  const renderBookingTable = () => {
    return (
      <EnhancedBookingTable
        tableData={filteredBookings}
        loading={loading}
        title={currentConfig.title}
        description={currentConfig.description}
        dateRange={dateRange}
        setDateRange={setDateRange}
        bookingType={bookingType}
        statistics={statistics}
        config={currentConfig}
        isShowDateFilter={!currentConfig.filterByDate}
      />
    );
  };

  return renderBookingTable();
};

export default Booking;
