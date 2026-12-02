import { ENDPOINTS } from '@/apis/endpoints';
import { useDataFetch } from '@/hooks/useData';
import { Rate, Avatar, Tag, Table } from 'antd';

const RatingsDisplay = ({ itemId }) => {
  const { data, isLoading } = useDataFetch(ENDPOINTS.RATING.RATINGS(itemId), {
    invalidateKey: `ratings-${itemId}`,
    params: {
      itemType: 'Product',
    },
  });

  const ratings = data?.ratings || [];

  const columns = [
    {
      title: 'User',
      dataIndex: 'user',
      key: 'user',
      width: 200,
      render: (user) => (
        <div className="flex items-center gap-2">
          <Avatar size={40} src={user.avatar}>
            {!user.avatar && user.firstName[0]}
          </Avatar>
          <div>
            <div className="font-medium text-gray-900">{user.name}</div>
            <Tag color={user.type === 'Vendor' ? 'blue' : 'green'} className="text-xs mt-1">
              {user.type}
            </Tag>
          </div>
        </div>
      ),
    },
    {
      title: 'Rating',
      dataIndex: 'rating',
      key: 'rating',
      width: 180,
      render: (rating) => (
        <div className="flex items-center gap-2">
          <Rate disabled allowHalf value={rating} className="text-sm" />
          <span className="text-gray-600 font-medium">{rating}</span>
        </div>
      ),
    },
    {
      title: 'Comment',
      dataIndex: 'comment',
      key: 'comment',
      render: (comment) => <div className="text-gray-700">{comment}</div>,
    },
    {
      title: 'Purchase',
      dataIndex: 'verifiedPurchase',
      key: 'verifiedPurchase',
      width: 120,
      render: (verified) => (
        <Tag color={verified ? 'success' : 'default'}>{verified ? 'Verified' : 'Not Verified'}</Tag>
      ),
    },
    {
      title: 'Date',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 120,
      render: (date) => <span className="text-gray-600 text-sm">{date}</span>,
    },
  ];

  return (
    <div className="w-full mx-auto max-h-[600px] overflow-y-auto">
      <Table columns={columns} dataSource={ratings} loading={isLoading} rowKey="id" pagination={false} />
    </div>
  );
};

export default RatingsDisplay;
