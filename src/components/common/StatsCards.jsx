import React from 'react';
import { Card, Statistic, Row, Col, Tooltip } from 'antd';
import { ShoppingCartOutlined, DollarOutlined, RiseOutlined, ArrowUpOutlined } from '@ant-design/icons';

const StatsCards = ({ statsItems }) => {
  const stats = {
    totalSales: 124350,
    salesGrowth: 15.2,
    totalRevenue: 28456.78,
    revenueGrowth: 12.5,
    averageOrderValue: 85.62,
    aovGrowth: 3.8,
    conversionRate: 4.2,
    conversionGrowth: -1.5,
    topSellingProduct: 'Premium Headphones',
    topSellingQuantity: 152,
    lowStockProducts: 8,
    productViews: 12548,
    averageRating: 4.2,
  };

  return (
    <div className="">
      <Row gutter={[16, 16]}>
        {statsItems.map((item, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card className=" transition-shadow rounded-lg border border-[#d9d9d9]">
              <Statistic
                title={item.title}
                value={item.value}
                prefix={<item.icon style={{ color: item.color }} />}
                valueStyle={{ color: item.color }}  
                suffix={
                  <Tooltip title="15.2% increase from last month">
                    <span className="text-green-500 text-sm flex items-center">
                      <ArrowUpOutlined /> {stats.salesGrowth}%
                    </span>
                  </Tooltip>
                }
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default StatsCards;
