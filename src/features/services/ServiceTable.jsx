import { Button, Card, message, Space, Table } from 'antd'
import React, { useEffect, useState } from 'react'
import { TiPlusOutline } from 'react-icons/ti'
import dayjs from 'dayjs'
import {
    AmountColumn,
    BrandColumn,
    CommonColumns,
    ProductCategoryColumn,
    ProductColumn,
    ProductIDColumn,
    ProductImageColumn,
    StockColumn
} from '../../components/common/Columns'
import DeleteWithConfirmation from '../../components/DeleteWithConfirmation'
import { useNavigate } from 'react-router-dom'
import DateRange from '../../components/DateRange'
import { deleteService, fetchServices } from './apis'
import { useServiceStore } from './store'

const ProductTable = () => {
    const navigate = useNavigate()
    const { services, setServices } = useServiceStore()
    const [dateRange, setDateRange] = useState([dayjs(new Date().setHours(0, 0, 0)), dayjs(new Date().setHours(23, 59, 59))])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        fetchServices(setServices)
    }, [])

    const columns = [
        CommonColumns('Service Name', 'name'),
        { ...CommonColumns('Service Category', 'serviceCategory'), render: (value) => value?.name },
        {
            ...CommonColumns('Vendor', 'vendor'),
            render: (value) => value?.name
        },
        {
            ...CommonColumns('Radius', 'radius'),
            render: (value) => `${value} Km`
        },
        AmountColumn(),
        CommonColumns('Discount', 'discountPrice'),
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space size="small">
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
                    size="small"
                    bordered
                    loading={loading}
                />
            </Card>
        </div>
    )
}

export default ProductTable
