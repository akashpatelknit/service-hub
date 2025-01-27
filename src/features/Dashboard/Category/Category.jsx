import React, { useEffect, useState } from 'react'
import { Table, Button, Card, Flex, Space, message, Avatar, Tag } from 'antd'

import { PlusOutlined } from '@ant-design/icons'

import AddCategoryModal from './modules/AddCategoryModal'
import api from '../../../services/apiServices'
import DeleteWithConfirmation from '../../../components/DeleteWithConfirmation'
import { useDashboardStore } from '../../../store/index'
import { deleteSubCategory, fetchCategories } from './apis'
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
        {
            dataIndex: `image`,
            width: 80,
            render: (value) => (
                <Avatar
                    src={value}
                    size={35}
                />
            )
        },
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            width: 300
        },
        {
            title: 'Description',
            dataIndex: 'description',
            key: 'description',
            width: 500
        },
        {
            title: 'Category Type',
            dataIndex: 'type',
            key: 'description',
            width: 200,
            render: (value) => <Tag color={value === 'service' ? 'blue' : 'green'}>{value}</Tag>
        },
        {
            title: 'Action',
            width: 200,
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
            dataIndex: `image`,
            width: 80,
            render: (value) => (
                <Avatar
                    src={value}
                    size={40}
                />
            )
        },
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            width: 300
        },
        {
            title: 'Description',
            dataIndex: 'description',
            key: 'description',
            width: 700
        },
        {
            title: 'Action',
            width: 200,
            render: (_, record) => (
                <Space size="small">
                    <Button
                        type="primary"
                        size="small"
                        onClick={() => {
                            setSelectedSubCategory(record)
                            setIsSubCategoryModalVisible(true)
                        }}>
                        Edit
                    </Button>
                    <DeleteWithConfirmation
                        onConfirm={() =>
                            deleteSubCategory(record.parentId, record._id).then(() => {
                                fetchCategories(setCategories)
                                message.success('Sub Category deleted successfully')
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
                            onClick={() => {
                                setSelectedCategory(null)
                                setIsModalVisible(true)
                            }}>
                            Add Category
                        </Button>
                        <Button
                            type="primary"
                            icon={<PlusOutlined />}
                            onClick={() => {
                                setSelectedSubCategory(null)
                                setIsSubCategoryModalVisible(true)
                            }}>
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
                                    style={{ margin: '0px 0px 0px 0px' }}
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
                // onAdd={(newCategory) => {
                //     setCategories([...categories, { key: String(categories.length + 1), ...newCategory }])
                //     setIsSubCategoryModalVisible(false)
                // }}
                selectedSubCategory={selectedSubCategory}
                modalType={selectedSubCategory ? 'Edit' : 'Add'}
            />
        </div>
    )
}

export default Category
