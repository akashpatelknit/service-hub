import { Button, Card, Flex, message, Space, Table, Tag } from 'antd';
import React, { useEffect, useState } from 'react';
import { TiPlusOutline } from 'react-icons/ti';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';
import { CornerRightDown } from 'lucide-react';
import { capitalize } from 'lodash';
import ServiceTable from '../../components/services/ServiceTable';
import { useServiceStore } from './store';
import { fetchServices } from './apis';

const Service = () => {
  const navigate = useNavigate();
  const { services, setServices } = useServiceStore();
  const [dateRange, setDateRange] = useState([dayjs().subtract(1, 'month').startOf('day'), dayjs().endOf('day')]);

  const [loading, setLoading] = useState(false);

  const handleFetchServices = () => {
    setLoading(true);
    fetchServices('approved', setServices, dateRange[0], dateRange[1]).finally(() => setLoading(false));
  };

  useEffect(() => {
    handleFetchServices();
  }, [dateRange]);

  return (
    <div>
      <ServiceTable
        tableData={services}
        dateRange={dateRange}
        setDateRange={setDateRange}
        loading={loading}
        handleFetchServices={handleFetchServices}
      />
    </div>
  );
};

export default Service;
