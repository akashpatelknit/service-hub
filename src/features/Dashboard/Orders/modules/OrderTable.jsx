import { Card, Space, Table, Tag } from 'antd'
import React, { useEffect, useState } from 'react'
import DateRange from '../../../../components/DateRange'
import dayjs from 'dayjs'
import { fetchAllOrders } from '../apis'

const OrderTable = () => {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(false)
    const [dateRange, setDateRange] = useState([dayjs(new Date().setHours(0, 0, 0)), dayjs(new Date().setHours(23, 59, 59))])

    useEffect(() => {
        setLoading(true)
        fetchAllOrders(setOrders).finally(() => setLoading(false))
    }, [])

    const columns = [
        {
            title: 'Order ID',
            dataIndex: 'orderId',
            key: 'orderId'
        },
        {
            title: 'User',
            dataIndex: 'userId',
            key: 'userId',
            render: (user) => user?._id || 'N/A'
        },
        {
            title: 'Total Amount (₹)',
            dataIndex: 'totalAmount',
            key: 'totalAmount',
            render: (amount) => `₹${amount.toFixed(2)}`
        },
        {
            title: 'Order Status',
            dataIndex: 'orderStatus',
            key: 'orderStatus',
            render: (status) => {
                const colors = {
                    pending: 'orange',
                    confirmed: 'blue',
                    shipped: 'purple',
                    delivered: 'green',
                    cancelled: 'red'
                }
                return <Tag color={colors[status]}>{status.toUpperCase()}</Tag>
            }
        },
        {
            title: 'Payment Status',
            dataIndex: ['payment', 'paymentStatus'],
            key: 'paymentStatus',
            render: (status) => {
                const colors = {
                    pending: 'orange',
                    paid: 'green',
                    failed: 'red',
                    refunded: 'blue'
                }
                return <Tag color={colors[status]}>{status.toUpperCase()}</Tag>
            }
        },
        {
            title: 'Payment Method',
            dataIndex: ['payment', 'paymentMethod'],
            key: 'paymentMethod'
        },
        {
            title: 'Delivery Address',
            dataIndex: 'address',
            key: 'address',
            render: (address) => `${address?.fullAddress}, ${address?.region}, ${address?.district}, ${address?.postalCode}`
        },
        {
            title: 'Ordered At',
            dataIndex: ['timestamps', 'orderPlacedAt'],
            key: 'orderPlacedAt',
            render: (date) => new Date(date).toLocaleString()
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space size="middle">
                    <a href={`/order/${record._id}`}>View</a>
                </Space>
            )
        }
    ]
    return (
        <Card
            title="Orders"
            extra={
                <Space size="middle">
                    <DateRange
                        dateRange={dateRange}
                        setDateRange={setDateRange}
                    />
                </Space>
            }
            styles={{
                body: {
                    padding: 0
                }
            }}
            style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}>
            <Table
                columns={columns}
                dataSource={orders}
                rowKey="_id"
                loading={loading}
                bordered
            />
        </Card>
    )
}

export default OrderTable
