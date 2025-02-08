import { Card, Space, Table, Tag, Typography } from 'antd'
import React, { useEffect, useState } from 'react'
import DateRange from '../../../../components/DateRange'
import dayjs from 'dayjs'
import { fetchAllServiceBooking } from '../apis'

const { Text } = Typography

const ServiceBookingTable = () => {
    const [bookings, setBookings] = useState([])
    const [loading, setLoading] = useState(false)
    const [dateRange, setDateRange] = useState([dayjs(new Date().setHours(0, 0, 0)), dayjs(new Date().setHours(23, 59, 59))])

    useEffect(() => {
        setLoading(true)
        fetchAllServiceBooking(setBookings).finally(() => setLoading(false))
    }, [])

    const columns = [
        {
            title: 'User',
            dataIndex: ['user', 'name'],
            key: 'user',
            render: (text) => <Text strong>{text}</Text>
        },
        {
            title: 'Service',
            dataIndex: ['service', 'name'],
            key: 'service'
        },
        {
            title: 'Date',
            dataIndex: 'date',
            key: 'date',
            render: (date) => new Date(date).toLocaleDateString()
        },
        {
            title: 'Time Slot',
            dataIndex: 'timeSlot',
            key: 'timeSlot'
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
                const colorMap = {
                    pending: 'orange',
                    confirmed: 'blue',
                    completed: 'green',
                    canceled: 'red'
                }
                return <Tag color={colorMap[status]}>{status.toUpperCase()}</Tag>
            }
        },
        {
            title: 'Price',
            dataIndex: 'price',
            key: 'price',
            render: (price) => `$${price.toFixed(2)}`
        },
        {
            title: 'Payment Status',
            dataIndex: 'paymentStatus',
            key: 'paymentStatus',
            render: (paymentStatus) => {
                const colorMap = {
                    unpaid: 'red',
                    paid: 'green',
                    refunded: 'blue',
                    failed: 'volcano',
                    pending: 'orange'
                }
                return <Tag color={colorMap[paymentStatus]}>{paymentStatus.toUpperCase()}</Tag>
            }
        }
    ]

    return (
        <Card
            title="Service Bookings"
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
                dataSource={bookings}
                rowKey="_id"
                loading={loading}
                bordered
            />
        </Card>
    )
}

export default ServiceBookingTable
