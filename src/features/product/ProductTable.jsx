import { Button, Card, message, Space, Table } from 'antd'
import React, { useEffect, useState } from 'react'
import { TiPlusOutline } from 'react-icons/ti'
import dayjs from 'dayjs'
import {
    AmountColumn,
    BrandColumn,
    ProductCategoryColumn,
    ProductColumn,
    ProductIDColumn,
    ProductImageColumn,
    StockColumn
} from '../../components/common/Columns'
import useStore from '../../store/store'
import DeleteWithConfirmation from '../../components/DeleteWithConfirmation'
import { useNavigate } from 'react-router-dom'
import DateRange from '../../components/DateRange'
import api from '../../services/apiServices'

const ProductTable = () => {
    const navigate = useNavigate()
    const { serviceCategories } = useStore()
    const [dateRange, setDateRange] = useState([dayjs(new Date().setHours(0, 0, 0)), dayjs(new Date().setHours(23, 59, 59))])
    const [loading, setLoading] = useState(false)
    const [tableData, setTableData] = useState([])
    const [data, setData] = useState([])

    useEffect(() => {
        handleGetAllProducts()
    }, [])

    console.log('tableData', tableData)

    const handleGetAllProducts = () => {
        setLoading(true)
        api.get('/products')
            .then((res) => {
                setTableData(res.data.data)
                setData(res.data.data)
            })
            .catch((err) => {
                console.error('Error fetching products: ', err)
            })
            .finally(() => {
                setLoading(false)
            })
    }

    const handleDeleteProduct = (id) => {
        axios
            .delete(`/product/delete/${id}`)
            .then((res) => {
                message.success('Product deleted successfully')
                handleGetAllProducts()
            })
            .catch((err) => {
                console.error('Error deleting product: ', err)
            })
    }

    const columns = [
        ProductImageColumn(),
        ProductIDColumn(),
        ProductColumn(),
        ProductCategoryColumn(serviceCategories),
        BrandColumn(),
        AmountColumn(),
        StockColumn(),
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space size="small">
                    <Button
                        type="primary"
                        size="small"
                        onClick={() => navigate(`/product/edit/${record._id}`)}>
                        Edit
                    </Button>
                    <DeleteWithConfirmation
                        title="product"
                        onConfirm={() => handleDeleteProduct(record?._id)}
                    />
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
                            icon={<TiPlusOutline />}
                            onClick={() => navigate('/product/add')}>
                            Add Product
                        </Button>
                    </Space>
                }
                bodyStyle={{ padding: 0 }}
                style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}>
                <Table
                    columns={columns}
                    dataSource={tableData}
                    size="small"
                    bordered
                    loading={loading}
                />
            </Card>
        </div>
    )
}

export default ProductTable
