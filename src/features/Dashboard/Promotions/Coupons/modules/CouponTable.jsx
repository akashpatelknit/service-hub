import { Button, Card, Popconfirm, Space, Table, Tag } from 'antd'
import React, { useEffect, useState } from 'react'
import DateRange from '../../../../../components/DateRange'
import dayjs from 'dayjs'
import { deleteCoupon, fetchAllCoupons } from '../apis'
import { useCouponStore } from '../store'
import { useNavigate } from 'react-router-dom'
import { PlusOutlined } from '@ant-design/icons'

const CouponTable = () => {
    const navigation = useNavigate()
    const [loading, setLoading] = useState(false)
    const [dateRange, setDateRange] = useState([dayjs(new Date().setHours(0, 0, 0)), dayjs(new Date().setHours(23, 59, 59))])
    const { coupons, setCoupons } = useCouponStore()

    const editCoupon = (coupon) => {}

    useEffect(() => {
        setLoading(true)
        fetchAllCoupons(setCoupons).finally(() => setLoading(false))
    }, [])

    return (
        <Card
            title="Coupon List"
            extra={
                <Space size="middle">
                    <DateRange
                        dateRange={dateRange}
                        setDateRange={setDateRange}
                    />
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={() => navigation('/coupon/add')}>
                        Add Coupon
                    </Button>
                </Space>
            }
            styles={{
                body: {
                    padding: 0
                }
            }}
            style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}>
            <Table
                dataSource={coupons}
                columns={[
                    { title: 'Code', dataIndex: 'code', key: 'code' },
                    { title: 'Type', dataIndex: 'discountType', key: 'discountType' },
                    { title: 'Value', dataIndex: 'discountValue', key: 'discountValue' },
                    { title: 'Expiry', dataIndex: 'expiryDate', key: 'expiryDate', render: (date) => dayjs(date).format('DD/MM/YYYY hh:mm A') },
                    { title: 'Usage', dataIndex: 'usedCount', key: 'usedCount' },
                    { title: 'Usage Limit', dataIndex: 'usageLimit', key: 'usedCount' },
                    { title: 'Min Purchase', dataIndex: 'minPurchase', key: 'usedCount' },
                    {
                        title: 'AppliesTo',
                        dataIndex: 'appliesTo',
                        key: 'usedCount',
                        render: (appliesTo, record) => (
                            <span>
                                {appliesTo} <Tag color={appliesTo === 'product' ? 'blue' : 'green'}>{record?.applicableItems?.length}</Tag>
                            </span>
                        )
                    },
                    {
                        title: 'Actions',
                        key: 'actions',
                        render: (_, record) => (
                            <Space>
                                <Button onClick={() => editCoupon(record)}>View </Button>
                                <Button onClick={() => editCoupon(record)}>Edit</Button>
                                <Popconfirm
                                    title="Are you sure to delete this coupon?"
                                    onConfirm={() => deleteCoupon(record._id).then(() => fetchAllCoupons(setCoupons))}
                                    okText="Yes"
                                    cancelText="No">
                                    <Button danger>Delete</Button>
                                </Popconfirm>
                            </Space>
                        )
                    }
                ]}
                rowKey="_id"
                loading={loading}
                bordered
            />
        </Card>
    )
}

export default CouponTable
