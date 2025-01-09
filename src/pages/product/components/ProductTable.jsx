import { Button, Card, Space, Table } from 'antd'
import React, { useState } from 'react'
import DateRange from '../../../components/DateRange'
import { TiPlusOutline } from 'react-icons/ti'
import dayjs from 'dayjs'

const ProductTable = () => {
    const [dateRange, setDateRange] = useState([dayjs(new Date().setHours(0, 0, 0)), dayjs(new Date().setHours(23, 59, 59))])
    const columns = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            sorter: true,
            width: '10%'
        },
        {
            title: 'Product Name',
            dataIndex: 'productName',
            key: 'productName',
            sorter: true,
            width: '30%'
        },
        {
            title: 'Category',
            dataIndex: 'category',
            key: 'category',
            filters: [
                { text: 'Tools', value: 'Tools' },
                { text: 'Materials', value: 'Materials' },
                { text: 'Electrical', value: 'Electrical' },
                { text: 'Plumbing', value: 'Plumbing' }
            ],
            onFilter: (value, record) => record.category.includes(value),
            width: '20%'
        },
        {
            title: 'Brand',
            dataIndex: 'brand',
            key: 'brand',
            width: '15%'
        },
        {
            title: 'Price',
            dataIndex: 'price',
            key: 'price',
            sorter: true,
            render: (price) => `$${price.toFixed(2)}`,
            width: '15%'
        },
        {
            title: 'Stock',
            dataIndex: 'stock',
            key: 'stock',
            sorter: true,
            width: '10%'
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space size="middle">
                    <Button type="primary">Edit</Button>
                    <Button type="danger">Delete</Button>
                </Space>
            ),
            width: '10%'
        }
    ]

    return (
        <div>
            <Card
                title="Product List"
                extra={
                    <Space size="middle">
                        <DateRange
                            dateRange={dateRange}
                            setDateRange={setDateRange}
                        />
                        <Button
                            type="primary"
                            icon={<TiPlusOutline />}>
                            Add Product
                        </Button>
                    </Space>
                }
                bodyStyle={{ padding: 0 }}
                style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}>
                <Table
                    columns={columns}
                    dataSource={Array(10).fill({
                        id: 1,
                        productName: 'Product Name',
                        category: 'Tools',
                        brand: 'Brand',
                        price: 100,
                        stock: 10
                    })}
                    size="small"
                />
            </Card>
        </div>
    )
}

export default ProductTable
