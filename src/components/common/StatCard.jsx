import React from 'react';
import { Col } from 'antd';

const StatCard = ({
  icon: IconComponent,
  title,
  value,
  color = '#1976D2',
  badge = null,
  badgeColor = 'blue',
  subtitle = null,
  prefix = '',
  suffix = '',
  formatValue = true,
  precision = 0,
  colProps = { xs: 24, sm: 12, lg: 6 },
  className = '',
  onClick = null,
  loading = false,
  trend = null, // { value: 12, type: 'up' | 'down' }
}) => {
  // Format the value based on props
  const formatDisplayValue = (val) => {
    if (loading) return '---';
    if (!formatValue) return `${prefix}${val}${suffix}`;

    if (typeof val === 'number') {
      if (precision > 0) {
        return `${prefix}${val.toLocaleString('en-IN', {
          minimumFractionDigits: precision,
          maximumFractionDigits: precision,
        })}${suffix}`;
      }
      return `${prefix}${val.toLocaleString('en-IN')}${suffix}`;
    }

    return `${prefix}${val}${suffix}`;
  };

  // Badge color classes
  const getBadgeClasses = (color) => {
    const colorMap = {
      blue: 'bg-blue-100 text-blue-700',
      green: 'bg-green-100 text-green-700',
      orange: 'bg-orange-100 text-orange-700',
      red: 'bg-red-100 text-red-700',
      purple: 'bg-purple-100 text-purple-700',
      gray: 'bg-gray-100 text-gray-700',
    };
    return colorMap[color] || colorMap.blue;
  };

  // Trend indicator
  const TrendIndicator = ({ trend }) => {
    if (!trend) return null;

    const isUp = trend.type === 'up';
    const trendColor = isUp ? '#52c41a' : '#ff4d4f';
    const arrow = isUp ? '↗' : '↘';

    return (
      <div className="flex items-center gap-1">
        <span style={{ color: trendColor, fontSize: '12px' }}>
          {arrow} {trend.value}%
        </span>
      </div>
    );
  };

  const cardContent = (
    <div
      className={`group relative bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border border-gray-200 hover:shadow-lg transition-all duration-300 ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
    >
      {/* Loading overlay */}
      {loading && (
        <div className="absolute inset-0 bg-white bg-opacity-50 rounded-xl flex items-center justify-center z-10">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-400"></div>
        </div>
      )}

      {/* Icon Container */}
      <div className="relative mb-1">
        <div className="flex items-center justify-between">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 shadow-lg group-hover:shadow-xl transition-all duration-300"
            style={{
              backgroundColor: `${color}15`,
              border: `2px solid ${color}30`,
            }}
          >
            {React.isValidElement(IconComponent) ? (
              React.cloneElement(IconComponent, {
                style: { fontSize: '24px', color, ...IconComponent.props.style },
                className: `group-hover:scale-110 transition-transform duration-300 ${IconComponent.props.className || ''}`,
              })
            ) : (
              <IconComponent
                style={{ fontSize: '24px', color }}
                className="group-hover:scale-110 transition-transform duration-300"
              />
            )}
          </div>
          <div className="mb-3 text-right">
            <div className="text-2xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors">
              {formatDisplayValue(value)}
            </div>
            {trend && <TrendIndicator trend={trend} />}
          </div>
        </div>
      </div>

      {/* Title */}
      <h3 className="text-sm font-semibold text-gray-700 mb-3 group-hover:text-gray-900 transition-colors">{title}</h3>

      {/* Badge and Subtitle */}
      <div className="flex items-center gap-3">
        {badge && (
          <span className={`px-2 py-1 text-xs rounded-md font-medium ${getBadgeClasses(badgeColor)}`}>{badge}</span>
        )}
        {subtitle && <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">{subtitle}</div>}
      </div>

      {/* Hover Effect Overlay */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, ${color}08 0%, ${color}15 100%)`,
        }}
      />
    </div>
  );

  // Wrap in Col if colProps provided, otherwise return just the card
  return colProps ? <Col {...colProps}>{cardContent}</Col> : cardContent;
};

export default StatCard;
