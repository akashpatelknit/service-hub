import { CheckCircleOutlined, ClockCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';

const getStatusIcon = (status) => {
  const icons = {
    approved: <CheckCircleOutlined className="text-green-600" />,
    pending: <ClockCircleOutlined className="text-orange-600" />,
    rejected: <CloseCircleOutlined className="text-red-600" />,
    suspended: <ClockCircleOutlined className="text-purple-600" />,
  };
  return icons[status] || <ClockCircleOutlined />;
};

const getStatusColor = (status) => {
  const colors = {
    approved: 'green',
    pending: 'orange',
    rejected: 'red',
    suspended: 'purple',
  };
  return colors[status] || 'default';
};

export { getStatusIcon, getStatusColor };
