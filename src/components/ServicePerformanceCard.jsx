import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  Line,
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
import { Calendar, TrendingUp, TrendingDown, DollarSign, Users, Star, CheckCircle, Clock } from 'lucide-react';

const AdminDashboardStats = () => {
  const [dateRange, setDateRange] = useState('7days');

  // Dummy data
  const platformKPIs = [
    {
      title: 'Total Revenue',
      value: '₹66,100',
      change: '+22.4%',
      trend: 'up',
      icon: DollarSign,
      color: '#F59E0B',
      bgColor: '#FEF3C7',
    },
    {
      title: 'Total Bookings',
      value: '229',
      change: '+15.7%',
      trend: 'up',
      icon: Clock,
      color: '#8B5CF6',
      bgColor: '#EDE9FE',
    },
    {
      title: 'Active Users',
      value: '1,247',
      change: '+8.5%',
      trend: 'up',
      icon: Users,
      color: '#3B82F6',
      bgColor: '#DBEAFE',
    },
    {
      title: 'Verified Vendors',
      value: '156',
      change: '+12.3%',
      trend: 'up',
      icon: CheckCircle,
      color: '#10B981',
      bgColor: '#D1FAE5',
    },
    {
      title: 'Average Rating',
      value: '4.7',
      change: '+0.2',
      trend: 'up',
      icon: Star,
      color: '#F59E0B',
      bgColor: '#FEF3C7',
    },
    {
      title: 'Avg Growth Rate',
      value: '13.7%',
      change: '+2.1%',
      trend: 'up',
      icon: TrendingUp,
      color: '#10B981',
      bgColor: '#D1FAE5',
    },
  ];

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
      Plumbing: 9200,
      Electrical: 6000,
      Cleaning: 3500,
      Construction: 18000,
      Painting: 5000,
      Maintenance: 5000,
    },
    {
      month: 'Mar',
      Plumbing: 10500,
      Electrical: 7000,
      Cleaning: 4000,
      Construction: 13000,
      Painting: 5800,
      Maintenance: 5500,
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
    { category: 'Cleaning', growth: 22.1 },
    { category: 'Maintenance', growth: 18.4 },
    { category: 'Plumbing', growth: 15.2 },
    { category: 'Painting', growth: 12.9 },
    { category: 'Electrical', growth: 8.7 },
    { category: 'Construction', growth: 5.3 },
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg border border-gray-300 shadow-lg">
          <p className="font-semibold text-gray-800">{payload[0].payload.category || payload[0].payload.month}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {entry.name}:{' '}
              {typeof entry.value === 'number' && entry.value > 100 ? `₹${entry.value.toLocaleString()}` : entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        {platformKPIs.map((kpi, index) => {
          const Icon = kpi.icon;
          const TrendIcon = kpi.trend === 'up' ? TrendingUp : TrendingDown;

          return (
            <div
              key={index}
              className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="p-2.5 rounded-lg" style={{ backgroundColor: kpi.bgColor }}>
                  <Icon size={20} style={{ color: kpi.color }} />
                </div>
                <div
                  className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
                    kpi.trend === 'up' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                  }`}
                >
                  <TrendIcon size={12} />
                  {kpi.change}
                </div>
              </div>

              <div className="text-2xl font-bold text-gray-900 mb-1">{kpi.value}</div>

              <div className="text-sm text-gray-600 font-medium">{kpi.title}</div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Revenue vs Bookings */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 bg-blue-50 rounded-lg">
              <DollarSign className="text-blue-600" size={20} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Revenue vs Bookings</h3>
          </div>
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
                strokeWidth={3}
                name="Bookings"
                dot={{ r: 4 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Growth Rate */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 bg-green-50 rounded-lg">
              <TrendingUp className="text-green-600" size={20} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Growth Rate by Service</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={growthData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis dataKey="category" type="category" tick={{ fontSize: 12 }} width={100} />
              <Tooltip content={<CustomTooltip />} formatter={(value) => `${value}%`} />
              <Bar dataKey="growth" radius={[0, 8, 8, 0]} name="Growth %">
                {growthData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index < 2 ? '#10b981' : index < 4 ? '#f59e0b' : '#ef4444'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Revenue Trend */}
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-purple-50 rounded-lg">
            <TrendingUp className="text-purple-600" size={20} />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Monthly Revenue Trend</h3>
        </div>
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
              <linearGradient id="colorConstruction" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#9C27B0" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#9C27B0" stopOpacity={0.1} />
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
              fill="url(#colorConstruction)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AdminDashboardStats;
