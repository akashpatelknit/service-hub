import React, { useState } from 'react'
import { Button, Card, Flex, Table, DatePicker, Segmented } from 'antd'
import { BiCloudDownload } from 'react-icons/bi'
import { AddressColumn, DateColumn, PaymentStatusColumn, PhoneNoColumn, ProfileImageColumn } from '../common/Columns'
const { RangePicker } = DatePicker
const OrderTable = () => {
    const [tableType, setTableType] = useState('Service Orders')
    return (
        <Card
            title="Order Details"
            extra={
                <Flex
                    align="center"
                    gap={8}>
                    <Segmented
                        options={['Service Orders', 'Product Orders']}
                        value={tableType}
                        onChange={(value) => setTableType(value)}
                    />
                    <RangePicker />
                    <Button icon={<BiCloudDownload />}>View All</Button>
                </Flex>
            }
            bodyStyle={{ padding: 0 }}
            style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}>
            <Table
                columns={[
                    ProfileImageColumn(),
                    DateColumn(),
                    {
                        title: 'User/Agent',
                        dataIndex: 'userAgent'
                    },
                    PaymentStatusColumn(),
                    PhoneNoColumn(),
                    AddressColumn(),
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
