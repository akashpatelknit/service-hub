import { useState } from 'react';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';

import ServiceTable from '../../components/services/ServiceTable';
import { useGetAllVendorServices } from '../../hooks/queries/useService';

const Service = ({ type }) => {
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState([dayjs().subtract(1, 'month').startOf('day'), dayjs().endOf('day')]);

  const { data, isLoading } = useGetAllVendorServices({
    status: type,
    isDeleted: false,
  });

  const services = data?.services || [];

  return (
    <div>
      <ServiceTable tableData={services} dateRange={dateRange} setDateRange={setDateRange} loading={isLoading} />
    </div>
  );
};

export default Service;
