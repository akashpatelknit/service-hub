import React, { useEffect, useState } from 'react';
import OrderTable from '../../../components/order/OrderTable';
import { fetchAllOrders } from './apis';
import dayjs from 'dayjs';
import PageHeader from '@/components/common/PageHeader';
import { Button } from 'antd';
import { FilterOutlined } from '@ant-design/icons';
import HelmetSeo from '@/components/HelmetSeo';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dateRange, setDateRange] = useState([
    dayjs(new Date().setHours(0, 0, 0)),
    dayjs(new Date().setHours(23, 59, 59)),
  ]);

  useEffect(() => {
    setLoading(true);
    fetchAllOrders(setOrders).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <HelmetSeo title="Orders" description="View and manage all customer orders" />
      <PageHeader
        title="Order Management"
        subtitle="View and manage all customer orders"
        actions={
          <div className="space-x-2">
            <Button icon={<FilterOutlined />}>Filter</Button>
          </div>
        }
      />
      <OrderTable tableData={orders} loading={loading} dateRange={dateRange} setDateRange={setDateRange} />
    </div>
  );
};

export default Orders;
