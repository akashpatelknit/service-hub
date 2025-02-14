import React, { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';

import { fetchAllServiceBooking } from '../apis';
import BookingTable from '../../../../components/bookings/BookingTable';

const ServiceBookingTable = () => {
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

  return (
    <BookingTable
      tableData={bookings}
      loading={loading}
      title="Bookings"
      dateRange={dateRange}
      setDateRange={setDateRange}
    />
  );
};

export default ServiceBookingTable;
