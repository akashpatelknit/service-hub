import React, { useEffect, useState } from 'react'
import { Card, Space, Table, Tag } from 'antd'
import { fetchAllTransactions } from '../apis'
import DateRange from '../../../../components/DateRange'
import dayjs from 'dayjs'

const TransactionsTable = () => {
    const [transactions, setTransactions] = useState([])
    const [loading, setLoading] = useState(false)
    const [dateRange, setDateRange] = useState([dayjs(new Date().setHours(0, 0, 0)), dayjs(new Date().setHours(23, 59, 59))])

    useEffect(() => {
        setLoading(true)
        fetchAllTransactions(setTransactions).finally(() => setLoading(false))
    }, [])

    const columns = [
        {
            title: 'User',
            dataIndex: 'userId',
            key: 'userId'
        },
        {
            title: 'Type',
            dataIndex: 'transactionType',
            key: 'transactionType',
            render: (type) => <Tag color={type === 'credit' ? 'green' : 'red'}>{type.toUpperCase()}</Tag>
        },
        {
            title: 'Amount (₹)',
            dataIndex: 'amount',
            key: 'amount'
        },
        {
            title: 'Payment Method',
            dataIndex: 'paymentMethod',
            key: 'paymentMethod'
        },
        {
            title: 'Transaction For',
            dataIndex: 'transactionFor',
            key: 'transactionFor'
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
                let color = status === 'success' ? 'green' : status === 'pending' ? 'orange' : 'red'
                return <Tag color={color}>{status.toUpperCase()}</Tag>
            }
        },
        {
            title: 'Date',
            dataIndex: 'createdAt',
            key: 'createdAt',
            render: (date) => new Date(date).toLocaleString()
        }
    ]

    return (
        <Card
            title="Transactions"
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
                dataSource={transactions}
                rowKey="_id"
                loading={loading}
                bordered
            />
        </Card>
    )
}

export default TransactionsTable
