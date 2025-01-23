import React, { useEffect, useState } from 'react'
import { Table, Button, Card, Flex, Space, message } from 'antd'

import { PlusOutlined } from '@ant-design/icons'

import AddCategoryModal from './modules/AddCategoryModal'
import api from '../../../services/apiServices'
import DeleteWithConfirmation from '../../../components/DeleteWithConfirmation'
import { useDashboardStore } from '../../../store/dashboardSlice'
import { fetchCategories } from './apis'
import { AvatarColumn, ProfileImageColumn } from '../../../components/common/Columns'

const Category = () => {
    const { setCategories, categories } = useDashboardStore()
    const [isModalVisible, setIsModalVisible] = useState(false)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        fetchCategories(setCategories)
    }, [])

    console.log(categories)

    const columns = [
        AvatarColumn('image'),
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name'
        },
        {
            title: 'Description',
            dataIndex: 'description',
            key: 'description'
        },
        {
            title: 'Category Type',
            dataIndex: 'type',
            key: 'description',
            onFilter: (value, record) => record.name.indexOf(value) === 0
        },
        {
            title: 'Action',
            render: (_, record) => (
                <Space size="small">
                    <Button
                        type="primary"
                        size="small"
                        onClick={() => setIsModalVisible(true)}>
                        Edit
                    </Button>
                    <DeleteWithConfirmation
                        onConfirm={() =>
                            api.delete(`/category/delete/${record._id}`).then(() => {
                                fetchCategories(setCategories)
                                message.success('Category deleted successfully')
                            })
                        }
                    />
                </Space>
            )
        }
    ]

    return (
        <div>
            <Card
                title="Services Categories"
                style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}
                bodyStyle={{
                    padding: 0
                }}
                extra={
                    <Flex gap={8}>
                        <Button
                            type="primary"
                            icon={<PlusOutlined />}
                            onClick={() => setIsModalVisible(true)}>
                            Add Category
                        </Button>
                    </Flex>
                }>
                <Table
                    dataSource={categories}
                    columns={columns}
                    bordered
                    loading={loading}
                />
            </Card>

            <AddCategoryModal
                visible={isModalVisible}
                setIsModalVisible={setIsModalVisible}
                onCancel={() => setIsModalVisible(false)}
                setLoading={setLoading}
                onAdd={(newCategory) => {
                    setCategories([...categories, { key: String(categories.length + 1), ...newCategory }])
                    setIsModalVisible(false)
                }}
            />
        </div>
    )
}

export default Category
