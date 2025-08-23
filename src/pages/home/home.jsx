import { Button, DatePicker, Typography, Space, Alert } from 'antd';
import { BiRefresh } from 'react-icons/bi';
import { MdOutlineHome } from 'react-icons/md';

import ServicePerformanceCard from '../../components/ServicePerformanceCard';
import KeyPerformanceIndicators from './modules/KeyPerformanceIndicators';
import LiveBookingOperations from './modules/LiveBookingOperations';

const { RangePicker } = DatePicker;
const { Title, Text } = Typography;

const HomePage = () => {
  return (
    <div className="w-full flex flex-col gap-4 min-h-screen">
      {/* Header Section */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <Title level={2} className="!mb-1 !text-[#1976D2] flex items-center gap-3">
            <MdOutlineHome size={32} />
            Overview
          </Title>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <Text className="text-sm text-gray-600">System Status: Online</Text>
            </div>
            <Text className="text-sm text-gray-500">Last updated: {new Date().toLocaleTimeString()}</Text>
          </div>
        </div>
        <Space size="large">
          <Button icon={<BiRefresh />} className="flex items-center">
            Refresh Data
          </Button>
          <RangePicker className="w-[250px]" />
        </Space>
      </div>

      {/* System Alerts */}
      <Alert
        message="Platform Performance Update"
        description="All systems operating normally. 156 active bookings being processed across Bangalore."
        type="success"
        showIcon
        closable
        className="mb-4"
      />

      <KeyPerformanceIndicators />

      <ServicePerformanceCard />
      <LiveBookingOperations />
    </div>
  );
};

export default HomePage;
