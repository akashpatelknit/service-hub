import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
  Area,
  AreaChart,
} from 'recharts';
import { MdTrendingUp, MdBarChart, MdPieChart } from 'react-icons/md';
import { Card } from 'antd';

const ServicePerformanceCharts = () => {
  const [activeChart, setActiveChart] = useState('revenue');

  const serviceData = [
    { category: 'Plumbing', bookings: 45, revenue: 12340, growth: 15.2, color: '#4CAF50' },
    { category: 'Electrical', bookings: 32, revenue: 8950, growth: 8.7, color: '#FF9800' },
    { category: 'Cleaning', bookings: 67, revenue: 5670, growth: 22.1, color: '#2196F3' },
    { category: 'Construction', bookings: 18, revenue: 24500, growth: 5.3, color: '#9C27B0' },
    { category: 'Painting', bookings: 29, revenue: 7890, growth: 12.9, color: '#E91E63' },
    { category: 'Maintenance', bookings: 38, revenue: 6750, growth: 18.4, color: '#00BCD4' },
  ];

  const monthlyData = [
    {
      month: 'Jan',
      Plumbing: 8000,
      Electrical: 5000,
      Cleaning: 3000,
      Construction: 15000,
      Painting: 4000,
      Maintenance: 4500,
    },
    {
      month: 'Feb',
      Plumbing: 2200,
      Electrical: 2000,
      Cleaning: 2500,
      Construction: 2000,
      Painting: 2000,
      Maintenance: 2000,
    },
    {
      month: 'Mar',
      Plumbing: 10500,
      Electrical: 3000,
      Cleaning: 4000,
      Construction: 13000,
      Painting: 3800,
      Maintenance: 3500,
    },
    {
      month: 'Apr',
      Plumbing: 11200,
      Electrical: 7500,
      Cleaning: 4500,
      Construction: 22000,
      Painting: 6200,
      Maintenance: 5800,
    },
    {
      month: 'May',
      Plumbing: 12340,
      Electrical: 8950,
      Cleaning: 5670,
      Construction: 24500,
      Painting: 7890,
      Maintenance: 6750,
    },
  ];

  const growthData = [
    { category: 'Plumbing', growth: 15.2 },
    { category: 'Electrical', growth: 8.7 },
    { category: 'Cleaning', growth: 22.1 },
    { category: 'Construction', growth: 5.3 },
    { category: 'Painting', growth: 12.9 },
    { category: 'Maintenance', growth: 18.4 },
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg border border-gray-300 shadow-lg">
          <p className="font-semibold text-gray-800">{payload[0].payload.category || payload[0].payload.month}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full rounded-2xl">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
          <p className="text-gray-600 text-sm font-medium mb-1">Total Bookings</p>
          <p className="text-2xl font-bold text-gray-900">{serviceData.reduce((sum, s) => sum + s.bookings, 0)}</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
          <p className="text-gray-600 text-sm font-medium mb-1">Total Revenue</p>
          <p className="text-2xl font-bold text-gray-900">
            ₹ {serviceData.reduce((sum, s) => sum + s.revenue, 0).toLocaleString('en-IN')}
          </p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
          <p className="text-gray-600 text-sm font-medium mb-1">Avg Growth</p>
          <p className="text-2xl font-bold text-green-600">
            {(serviceData.reduce((sum, s) => sum + s.growth, 0) / serviceData.length).toFixed(1)}%
          </p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
          <p className="text-gray-600 text-sm font-medium mb-1">Services Active</p>
          <p className="text-2xl font-bold text-blue-600">{serviceData.length}</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        {/* Revenue vs Bookings */}
        <Card
          title={
            <span className="flex items-center gap-2">
              <MdBarChart className="text-blue-600" size={20} />
              Revenue vs Bookings
            </span>
          }
        >
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={serviceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="category" tick={{ fontSize: 12 }} angle={-45} textAnchor="end" height={80} />
              <YAxis yAxisId="left" tick={{ fontSize: 12 }} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar yAxisId="left" dataKey="revenue" fill="#3b82f6" name="Revenue (₹)" radius={[8, 8, 0, 0]} />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="bookings"
                stroke="#10b981"
                strokeWidth={2}
                name="Bookings"
              />
            </ComposedChart>
          </ResponsiveContainer>
        </Card>

        {/* Growth Rate */}
        <Card
          title={
            <span className="flex items-center gap-2">
              <MdTrendingUp className="text-green-600" size={20} />
              Growth Rate by Service
            </span>
          }
        >
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={growthData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis dataKey="category" type="category" tick={{ fontSize: 12 }} width={80} />
              <Tooltip content={<CustomTooltip />} formatter={(value) => `${value}%`} />
              <Bar dataKey="growth" fill="#f59e0b" radius={[0, 8, 8, 0]} name="Growth %" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Revenue Trend</h3>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={monthlyData}>
            <defs>
              <linearGradient id="colorPlumbing" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4CAF50" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#4CAF50" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="colorElectrical" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF9800" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#FF9800" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="colorCleaning" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2196F3" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#2196F3" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Area
              type="monotone"
              dataKey="Plumbing"
              stackId="1"
              stroke="#4CAF50"
              fillOpacity={1}
              fill="url(#colorPlumbing)"
            />
            <Area
              type="monotone"
              dataKey="Electrical"
              stackId="1"
              stroke="#FF9800"
              fillOpacity={1}
              fill="url(#colorElectrical)"
            />
            <Area
              type="monotone"
              dataKey="Construction"
              stackId="1"
              stroke="#9C27B0"
              fillOpacity={1}
              fill="url(#colorCleaning)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};

export default ServicePerformanceCharts;
