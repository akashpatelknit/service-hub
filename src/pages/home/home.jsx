import { Button, DatePicker, Typography, Space, Alert } from 'antd';
import { BiRefresh } from 'react-icons/bi';
import { MdOutlineHome } from 'react-icons/md';

import ServicePerformanceCard from '../../components/ServicePerformanceCard';
import KeyPerformanceIndicators from './modules/KeyPerformanceIndicators';
import LiveBookingOperations from './modules/LiveBookingOperations';
import DateRange from '@/components/common/DateRange';

const { Title, Text } = Typography;

const HomePage = () => {
  return (
    <div className="w-full flex flex-col gap-4 min-h-screen">
      <KeyPerformanceIndicators />

      <ServicePerformanceCard />
      {/* <LiveBookingOperations /> */}
    </div>
  );
};

export default HomePage;
