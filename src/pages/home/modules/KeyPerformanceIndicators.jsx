import { BiTrendingUp, BiTrendingDown, BiDollarCircle } from 'react-icons/bi';
import { MdOutlineVerified, MdOutlineSchedule } from 'react-icons/md';
import { FiUsers, FiStar } from 'react-icons/fi';
import { useDataFetch } from '@/hooks/useData';
import { ENDPOINTS } from '@/apis/endpoints';

const KeyPerformanceIndicators = () => {
  const { data } = useDataFetch(ENDPOINTS.DASHBOARD.KPIS);

  const platformKPIs = [
    {
      title: 'Active Users',
      value: data?.activeUsers,
      change: '+8.5%',
      trend: 'up',
      icon: <FiUsers size={20} />,
      color: '#1976D2',
    },
    {
      title: 'Verified Vendors',
      value: data?.verifiedVendors,
      change: '+12.3%',
      trend: 'up',
      icon: <MdOutlineVerified size={20} />,
      color: '#388E3C',
    },
    {
      title: "Today's Bookings",
      value: data?.todaysBookings,
      change: '+15.7%',
      trend: 'up',
      icon: <MdOutlineSchedule size={20} />,
      color: '#7B1FA2',
    },
    {
      title: 'Revenue Today',
      value: data?.todaysRevenue,
      change: '+22.4%',
      trend: 'up',
      icon: <BiDollarCircle size={20} />,
      color: '#F57C00',
    },
    {
      title: 'Avg Rating',
      value: '4.7',
      change: '+0.2',
      trend: 'up',
      icon: <FiStar size={20} />,
      color: '#FBC02D',
    },
  ];

  return (
    <div className="mb-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {platformKPIs.map((kpi, index) => (
          <div
            key={index}
            className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-all duration-200 hover:border-gray-300"
          >
            {/* Header with Icon and Title */}
            <div className="flex items-center justify-between mb-3">
              <div
                className="p-2 rounded-lg"
                style={{
                  backgroundColor: `${kpi.color}15`,
                  color: kpi.color,
                }}
              >
                {kpi.icon}
              </div>
              <div className="flex items-center gap-1">
                {kpi.trend === 'up' ? (
                  <BiTrendingUp className="text-green-600" size={14} />
                ) : (
                  <BiTrendingDown className="text-red-600" size={14} />
                )}
                <span className={`text-xs font-semibold ${kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {kpi.change}
                </span>
              </div>
            </div>

            {/* Value */}
            <div className="mb-1">
              <div className="text-2xl font-bold text-gray-900">{kpi.value}</div>
            </div>

            {/* Title */}
            <div className="text-sm text-gray-600 font-medium">{kpi.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KeyPerformanceIndicators;
