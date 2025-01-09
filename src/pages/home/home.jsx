import { Button, Card, Flex, Table, DatePicker } from 'antd'
import Stats from '../../components/home-c/stats'
import AreaChart from '../../components/charts/AreaChart'
import { BiCloudDownload } from 'react-icons/bi'
import OrderTable from '../../components/tables/OrderTable'
import { Column } from '@ant-design/charts'
import CustomerEngagement from '../../components/charts/CustomerEngagement'

const { RangePicker } = DatePicker

const data = [
    { month: 'Mon', type: 'Old', value: 60 },
    { month: 'Mon', type: 'New', value: 40 },
    { month: 'Tue', type: 'Old', value: 100 },
    { month: 'Tue', type: 'New', value: 30 },
    { month: 'Wed', type: 'Old', value: 80 },
    { month: 'Wed', type: 'New', value: 40 },
    { month: 'Thu', type: 'Old', value: 90 },
    { month: 'Thu', type: 'New', value: 30 },
    { month: 'Fri', type: 'Old', value: 100 },
    { month: 'Fri', type: 'New', value: 20 },
    { month: 'Sat', type: 'Old', value: 80 },
    { month: 'Sat', type: 'New', value: 40 },
    { month: 'Sun', type: 'Old', value: 90 },
    { month: 'Sun', type: 'New', value: 30 }
]

export const HomePage = () => {
    const config = {
        data,
        xField: 'month',
        yField: 'value',
        seriesField: 'type',
        isStack: true,
        columnStyle: {
            radius: [0, 0, 0, 0],
            width: 30
        },
        color: ['#FF7875', '#73D13D'],
        legend: {
            position: 'bottom',
            itemName: {
                style: {
                    fontSize: 14,
                    fontWeight: 400,
                    marginTop: 15
                }
            },
            marker: {
                symbol: 'square',
                style: {
                    r: 5,
                    marginTop: 15
                }
            }
        },
        yAxis: {
            tickCount: 10,
            max: 160, // Adjust maximum value for Y-axis
            grid: {
                line: {
                    style: {
                        lineDash: [4, 4], // Dashed lines: [dash length, gap length]
                        stroke: 'rgba(0, 0, 0, 0.09)' // Optional: Set line color
                    }
                }
            }
        },
        label: false
    }
    return (
        <div className="w-full flex flex-col gap-5">
            <Stats />
            {/* <Charts /> */}

            <Flex gap={16}>
                <Card
                    title={<span className="text-[#252C58] text-[16px] font-semibold">Customer Engagement</span>}
                    style={{ width: '40%', borderColor: '#d9d9d9' }}
                    bodyStyle={{ padding: 0 }}>
                    <CustomerEngagement />
                </Card>
                <Card
                    title={<span className="text-[#252C58] text-[16px] font-semibold">Daily Order Details</span>}
                    extra={
                        <Flex
                            align="center"
                            gap={5}>
                            <RangePicker />
                            <Button icon={<BiCloudDownload />}>View All</Button>
                        </Flex>
                    }
                    bodyStyle={{ padding: 0 }}
                    style={{ width: '60%', borderColor: '#d9d9d9', overflow: 'hidden' }}>
                    <Table
                        columns={[
                            {
                                title: 'Date & Time',
                                dataIndex: 'dateTime'
                            },
                            {
                                title: 'Product ID',
                                dataIndex: 'productId'
                            },
                            {
                                title: 'Customer Name',
                                dataIndex: 'customerName'
                            },
                            {
                                title: 'Status',
                                dataIndex: 'status'
                            }
                        ]}
                        dataSource={Array(6).fill({
                            dateTime: '2021-06-01 12:00:00',
                            productId: '123',
                            customerName: 'John Doe',
                            status: 'Delivered'
                        })}
                        bordered
                        size="small"
                        pagination={false}
                    />
                </Card>
            </Flex>
            <AreaChart />
            <Card
                title="Notifications"
                extra={
                    <Flex
                        align="center"
                        gap={5}>
                        <RangePicker />
                        <Button icon={<BiCloudDownload />}>View All</Button>
                    </Flex>
                }
                bodyStyle={{ padding: 0 }}
                style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}>
                <Table
                    columns={[
                        {
                            title: 'Profile',
                            width: '4%',
                            render: () => (
                                <img
                                    src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
                                    style={{
                                        width: 40,
                                        height: 40,
                                        borderRadius: 10
                                    }}
                                />
                            )
                        },
                        {
                            title: 'Customer Name',
                            key: 'customerName',
                            dataIndex: 'customerName'
                        },
                        {
                            title: 'Start Date',
                            key: 'startDate',
                            dataIndex: 'startDate'
                        },
                        {
                            title: 'End Date',
                            key: 'endDate',
                            dataIndex: 'endDate'
                        },

                        {
                            title: 'Product',
                            key: 'product',
                            dataIndex: 'product'
                        },
                        {
                            title: 'Amount',
                            key: 'amount',
                            dataIndex: 'amount'
                        },
                        {
                            title: 'Address',
                            key: 'address',
                            dataIndex: 'address'
                        }
                    ]}
                    bordered
                    size="small"
                    pagination={false}
                    dataSource={Array(5).fill({
                        profile: '',
                        customerName: 'John Doe',
                        startDate: '12/12/2021',
                        endDate: '12/12/2021',
                        product: 'Product',
                        amount: '$100',
                        address: 'Address'
                    })}
                />
            </Card>

            {/* Order List Table */}
            <OrderTable />
        </div>
    )
}
