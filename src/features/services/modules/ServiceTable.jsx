import { Button, Card, Flex, message, Space, Table, Tag } from 'antd'
import React, { useEffect, useState } from 'react'
import { TiPlusOutline } from 'react-icons/ti'
import dayjs from 'dayjs'
import DeleteWithConfirmation from '../../../components/DeleteWithConfirmation'
import { useNavigate } from 'react-router-dom'
import DateRange from '../../../components/DateRange'
import { deleteService, fetchServices } from '../apis'
import { useServiceStore } from '../store'
import { CornerRightDown } from 'lucide-react'
import { capitalize } from 'lodash'
import { formatAddress } from '../utils/helpers'

const ServiceTable = () => {
    const navigate = useNavigate()
    const { services, setServices } = useServiceStore()
    const [dateRange, setDateRange] = useState([dayjs(new Date().setHours(0, 0, 0)), dayjs(new Date().setHours(23, 59, 59))])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        setLoading(true)
        fetchServices(['approved'], setServices).finally(() => setLoading(false))
    }, [])

    const columns = [
        {
            title: 'Vendor',
            key: 'vendor',
            dataIndex: 'vendor',
            render: (value) => (
                <Flex
                    vertical
                    gap={3}>
                    <div>
                        {value?.firstName} {value?.lastName}
                    </div>
                    <div>{value?.phoneNumber}</div>
                    <div>{value?.email}</div>
                </Flex>
            )
        },
        {
            title: 'Category',
            key: 'category',
            width: 300,
            render: (_, record) => (
                <Flex
                    vertical
                    gap={3}>
                    <Flex>
                        <Tag
                            color="blue"
                            className="w-fit">
                            {record.serviceCategory?.name}
                        </Tag>
                        <CornerRightDown size={18} />
                    </Flex>
                    <Flex>
                        <Tag
                            color="green"
                            className="w-fit">
                            {record.serviceSubCategory?.name}
                        </Tag>
                        <CornerRightDown size={18} />
                    </Flex>
                    <Tag
                        color="purple"
                        className="w-fit">
                        {record.serviceChildrenCategory?.name}
                    </Tag>
                </Flex>
            )
        },
        {
            title: 'Radius (Km)',
            dataIndex: 'radius'
            // width: 100
        },
        {
            title: 'Price (₹)',
            key: 'price',
            dataIndex: 'price',
            width: 100
        },
        {
            title: 'Rating',
            key: 'rating',
            dataIndex: 'averageRating'
        },
        {
            title: 'Available',
            key: 'available',
            dataIndex: 'availability',
            render: (value) => <Tag color={value ? 'green' : 'red'}>{value ? 'Yes' : 'No'}</Tag>
        },
        {
            title: 'Status',
            key: 'status',
            dataIndex: 'status',
            render: (value) => <Tag color={value === 'pending' ? 'orange' : 'red'}>{capitalize(value)}</Tag>
        },
        {
            title: 'Address',
            key: 'address',
            dataIndex: 'address',
            width: 250,
            render: (value) => formatAddress(value)
        },

        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space size="small">
                    <Button
                        size="small"
                        onClick={() => navigate(`/services/${record._id}`)}>
                        View
                    </Button>
                    <Button
                        type="primary"
                        size="small"
                        onClick={() => navigate(`/service/edit/${record._id}`)}>
                        Edit
                    </Button>
                    <DeleteWithConfirmation
                        title="product"
                        onConfirm={() => deleteService(record._id, record.vendor).then(() => fetchServices(setServices))}
                    />
                </Space>
            ),
            width: '10%'
        }
    ]

    return (
        <div>
            <Card
                title="Service List"
                extra={
                    <Space size="middle">
                        <DateRange
                            dateRange={dateRange}
                            setDateRange={setDateRange}
                        />
                        <Button
                            type="primary"
                            icon={<TiPlusOutline />}
                            onClick={() => navigate('/service/add')}>
                            Add Service
                        </Button>
                    </Space>
                }
                bodyStyle={{ padding: 0 }}
                style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}>
                <Table
                    columns={columns}
                    dataSource={services}
                    bordered
                    loading={loading}
                />
            </Card>
        </div>
    )
}

export default ServiceTable
