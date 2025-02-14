import { Flex } from 'antd';
import React, { useEffect, useState } from 'react';

import { useParams } from 'react-router-dom';

import { useVendorStore } from '../../../store';
import { fetchVendorBookings, fetchVendorById, fetchVendorServices } from '../../../apis';

import ServiceTable from '../../../../../../components/services/ServiceTable';
import ProfileHeader from '../../../../../../components/profile/ProfileHeader';
import ServiceBookingTable from '../../../../../../components/bookings/BookingTable';
import dayjs from 'dayjs';
import Stats from './Stats';

const VendorProfile = () => {
  const params = useParams();
  const { vendorProfile, setVendorProfile } = useVendorStore({});
  const [vendorServices, setVendorServices] = useState([]);
  const [vendorBookings, setVendorBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dateRange, setDateRange] = useState([
    dayjs(new Date().setHours(0, 0, 0)),
    dayjs(new Date().setHours(23, 59, 59)),
  ]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        await Promise.all([
          fetchVendorById(params?.id, setVendorProfile),
          fetchVendorServices(params?.id, setVendorServices),
          fetchVendorBookings(params?.id, setVendorBookings),
        ]);
      } catch (error) {
        console.error('Error fetching vendor data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [params?.id]);

  return (
    <Flex vertical gap={16}>
      <ProfileHeader profile={vendorProfile} loading={loading} />
      <Stats wallet={vendorProfile?.wallet} totalBooking={vendorBookings.length} loading={loading} />
      <ServiceTable tableData={vendorServices} loading={loading} isAddServiceAcess={false} title="Services" />
      <ServiceBookingTable
        tableData={vendorBookings}
        loading={loading}
        dateRange={dateRange}
        setDateRange={setDateRange}
        title="Bookings"
        isShowDateFilter={false}
      />
    </Flex>
  );
};

export default VendorProfile;
