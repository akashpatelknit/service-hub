import { Avatar, Card, Flex, Image, Input, Button, Empty } from 'antd';
import React, { useEffect, useState } from 'react';

import { DollarOutlined } from '@ant-design/icons';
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
  const [dateRange, setDateRange] = useState([
    dayjs(new Date().setHours(0, 0, 0)),
    dayjs(new Date().setHours(23, 59, 59)),
  ]);

  useEffect(() => {
    fetchVendorById(params?.id, setVendorProfile);
    fetchVendorServices(params?.id, setVendorServices);
    fetchVendorBookings(params?.id, setVendorBookings);
  }, [params?.id]);

  return (
    <Flex vertical gap={16}>
      <ProfileHeader profile={vendorProfile} />
      <Stats />
      <ServiceTable tableData={vendorServices} loading={false} isAddServiceAcess={false} title="Services" />
      <ServiceBookingTable
        tableData={vendorBookings}
        loading={false}
        dateRange={dateRange}
        setDateRange={setDateRange}
      />
    </Flex>
  );
};

export default VendorProfile;
