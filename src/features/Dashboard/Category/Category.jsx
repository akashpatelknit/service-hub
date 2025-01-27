import React, { useEffect, useState } from 'react'
import { Table, Button, Card, Flex, Space, message } from 'antd'

import { PlusOutlined } from '@ant-design/icons'

import AddCategoryModal from './modules/AddCategoryModal'
import api from '../../../services/apiServices'
import DeleteWithConfirmation from '../../../components/DeleteWithConfirmation'
import { useDashboardStore } from '../../../store/index'
import { fetchCategories } from './apis'
import { AvatarColumn, ProfileImageColumn } from '../../../components/common/Columns'
import AddSubCategoryModal from './modules/AddSubCategoryModal'

const Category = () => {
    const { setCategories, categories } = useDashboardStore()
    const [isModalVisible, setIsModalVisible] = useState(false)
    const [isSubCategoryModalVisible, setIsSubCategoryModalVisible] = useState(false)
    const [selectedCategory, setSelectedCategory] = useState(null)
    const [selectedSubCategory, setSelectedSubCategory] = useState(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        fetchCategories(setCategories)
    }, [])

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
                        onClick={() => {
                            setSelectedCategory(record)
                            setIsModalVisible(true)
                        }}>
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

    const subCategoryColumns = [
        {
            width: '6%',
            dataIndex: `image`,
            render: (value) => (
                <img
                    src={value}
                    style={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%'
                    }}
                />
            )
        },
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
            title: 'Action',
            render: (_, record) => (
                <Space size="small">
                    <Button
                        type="primary"
                        size="small"
                        onClick={() => setIsSubCategoryModalVisible(true)}>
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
                        <Button
                            type="primary"
                            icon={<PlusOutlined />}
                            onClick={() => setIsSubCategoryModalVisible(true)}>
                            Add Sub Category
                        </Button>
                    </Flex>
                }>
                <Table
                    dataSource={categories}
                    columns={columns}
                    expandable={{
                        expandedRowRender: (record) =>
                            record.subcategories.length > 0 && (
                                <Table
                                    dataSource={record?.subcategories}
                                    columns={subCategoryColumns}
                                    bordered
                                    pagination={false}
                                    size="small"
                                />
                            )
                    }}
                    bordered
                    loading={loading}
                />
            </Card>

            <AddCategoryModal
                visible={isModalVisible}
                setIsModalVisible={setIsModalVisible}
                onCancel={() => setIsModalVisible(false)}
                setLoading={setLoading}
                loading={loading}
                onAdd={(newCategory) => {
                    setCategories([...categories, { key: String(categories.length + 1), ...newCategory }])
                    setIsModalVisible(false)
                }}
                selectedCategory={selectedCategory}
                modalType={selectedCategory ? 'Edit' : 'Add'}
            />

            <AddSubCategoryModal
                visible={isSubCategoryModalVisible}
                setIsModalVisible={setIsSubCategoryModalVisible}
                onCancel={() => setIsSubCategoryModalVisible(false)}
                setLoading={setLoading}
                loading={loading}
                onAdd={(newCategory) => {
                    setCategories([...categories, { key: String(categories.length + 1), ...newCategory }])
                    setIsModalVisible(false)
                }}
                selectedCategory={selectedCategory}
                modalType={selectedCategory ? 'Edit' : 'Add'}
            />
        </div>
    )
}

export default Category
