import React from 'react'
import { Button, Card, Flex, Table, DatePicker } from 'antd'
import { BiCloudDownload } from 'react-icons/bi'
const { RangePicker } = DatePicker
const OrderTable = () => {
    return (
        <Card
            title="Order List"
            extra={
                <Flex
                    align="center"
                    gap={8}>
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
                        width: '5%',
                        render: () => (
                            <img
                                src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
                                style={{
                                    width: 40,
                                    height: 40,
                                    borderRadius: 20
                                }}
                            />
                        )
                    },
                    {
                        title: 'Date & Time',
                        dataIndex: 'dateTime',
                        width: '8%'
                    },

                    {
                        title: 'User/Agent',
                        dataIndex: 'userAgent'
                    },
                    {
                        title: 'Payment Status',
                        dataIndex: 'paymentStatus'
                    },
                    {
                        title: 'Phone Number',
                        dataIndex: 'phoneNumber'
                    },
                    {
                        title: 'Address',
                        dataIndex: 'address'
                    },
                    {
                        title: 'Action',
                        dataIndex: 'action'
                    }
                ]}
                bordered
                size="small"
                pagination={false}
                dataSource={Array(5).fill({
                    dateTime: '2021-06-01 12:00:00',
                    paymentStatus: 'Paid',
                    phoneNumber: '+91 1234567890',
                    address: '123, Lorem Ipsum, Dolor Sit Amet',
                    userAgent: 'John Doe'
                })}
            />
        </Card>
    )
}

export default OrderTable
