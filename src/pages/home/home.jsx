import { Button, Card, Flex, Table, DatePicker } from 'antd';
import Stats from '../../components/home-c/stats';
import AreaChart from '../../components/charts/AreaChart';
import { BiCloudDownload } from 'react-icons/bi';
import CustomerEngagement from '../../components/charts/CustomerEngagement';

const { RangePicker } = DatePicker;

export const HomePage = () => {
  return (
    <div className="w-full flex flex-col gap-4 ">
      <Stats />
      <Flex gap={16}>
        <Card
          title={<span className="text-[#252C58] text-[16px] font-semibold">Customer Engagement</span>}
          style={{ width: '40%', borderColor: '#d9d9d9' }}
          styles={{ body: { padding: 0 }, header: { padding: 16 } }}
        >
          <CustomerEngagement />
        </Card>
        <Card
          title={<span className="text-[#252C58] text-[16px] font-semibold">Daily Order Details</span>}
          extra={
            <Flex align="center" gap={5}>
              <RangePicker />
              <Button icon={<BiCloudDownload />}>View All</Button>
            </Flex>
          }
          styles={{ body: { padding: 0 }, header: { padding: 16 } }}
          style={{ width: '60%', borderColor: '#d9d9d9', overflow: 'hidden' }}
        >
          <Table
            columns={[
              {
                title: 'Date & Time',
                dataIndex: 'dateTime',
              },
              {
                title: 'Product ID',
                dataIndex: 'productId',
              },
              {
                title: 'Customer Name',
                dataIndex: 'customerName',
              },
              {
                title: 'Status',
                dataIndex: 'status',
              },
            ]}
            dataSource={Array(6).fill({
              dateTime: '2021-06-01 12:00:00',
              productId: '123',
              customerName: 'John Doe',
              status: 'Delivered',
            })}
            bordered
            size="small"
            pagination={false}
          />
        </Card>
      </Flex>
      <AreaChart />
    </div>
  );
};
