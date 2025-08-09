import React from 'react';
import {
  MdOutlineHandyman,
  MdElectricalServices,
  MdPlumbing,
  MdCleaningServices,
  MdConstruction,
  MdTrendingUp,
} from 'react-icons/md';

const ServicePerformanceCard = () => {
  // Mock data for demonstration
  const servicePerformance = [
    {
      category: 'Plumbing',
      bookings: 45,
      revenue: '$12,340',
      growth: '+15.2%',
      color: '#4CAF50',
    },
    {
      category: 'Electrical',
      bookings: 32,
      revenue: '$8,950',
      growth: '+8.7%',
      color: '#FF9800',
    },
    {
      category: 'Cleaning',
      bookings: 67,
      revenue: '$5,670',
      growth: '+22.1%',
      color: '#2196F3',
    },
    {
      category: 'Construction',
      bookings: 18,
      revenue: '$24,500',
      growth: '+5.3%',
      color: '#9C27B0',
    },
    {
      category: 'Painting',
      bookings: 29,
      revenue: '$7,890',
      growth: '+12.9%',
      color: '#E91E63',
    },
    {
      category: 'Maintenance',
      bookings: 38,
      revenue: '$6,750',
      growth: '+18.4%',
      color: '#00BCD4',
    },
  ];

  const serviceIcons = {
    Plumbing: MdPlumbing,
    Electrical: MdElectricalServices,
    Cleaning: MdCleaningServices,
    Construction: MdConstruction,
    Painting: MdConstruction,
    Maintenance: MdOutlineHandyman,
  };

  return (
    <div className="">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        {servicePerformance.map((service, index) => {
          const IconComponent = serviceIcons[service.category] || MdOutlineHandyman;

          return (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-lg transform hover:scale-105"
            >
              {/* Icon Container */}
              <div className="relative mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 shadow-lg group-hover:shadow-xl transition-all duration-300"
                  style={{
                    backgroundColor: `${service.color}15`,
                    border: `2px solid ${service.color}30`,
                  }}
                >
                  <IconComponent
                    size={24}
                    style={{ color: service.color }}
                    className="group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </div>

              {/* Service Category */}
              <h3 className="text-sm font-semibold text-gray-700 mb-3 group-hover:text-gray-900 transition-colors">
                {service.category}
              </h3>

              {/* Bookings Count */}
              <div className="mb-4">
                <div className="text-3xl font-bold text-gray-900 mb-1 group-hover:text-blue-700 transition-colors">
                  {service.bookings}
                </div>
                <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">Bookings</div>
              </div>

              {/* Revenue */}
              <div className="mb-3">
                <div className="text-lg font-bold text-gray-800 group-hover:text-gray-900 transition-colors">
                  {service.revenue}
                </div>
              </div>

              {/* Growth Badge */}
              <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 border border-green-200">
                <MdTrendingUp size={12} className="mr-1" />
                {service.growth}
              </div>

              {/* Hover Effect Overlay */}
              <div
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, ${service.color}08 0%, ${service.color}15 100%)`,
                }}
              ></div>
            </div>
          );
        })}
      </div>

      {/* Summary Footer */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-blue-700">229</div>
            <div className="text-sm text-blue-600 font-medium">Total Bookings</div>
          </div>
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-green-700">$66,100</div>
            <div className="text-sm text-green-600 font-medium">Total Revenue</div>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-purple-700">+13.8%</div>
            <div className="text-sm text-purple-600 font-medium">Avg Growth</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicePerformanceCard;
