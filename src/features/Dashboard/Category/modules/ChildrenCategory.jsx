import React, { useEffect, useState } from 'react'
import { Table, Button, Card, Flex, Space, message, Avatar, Tag } from 'antd'

import { EyeOutlined, PlusOutlined, RightOutlined } from '@ant-design/icons'

import { useDashboardStore } from '../../../../store/index'
import {
    deleteSubCategory,
    fetchAllChildrenCategory,
    fetchAllChildrenCategoryById,
    fetchCategories,
    fetchCategoryById,
    fetchSubCategories,
    fetchSubCategoryById
} from '../apis'
import { useNavigate, useParams } from 'react-router-dom'
import DeleteWithConfirmation from '../../../../components/DeleteWithConfirmation'
import AddSubCategoryModal from './AddSubCategoryModal'
import AddChildrenCategoryModal from './AddChildrenCategory'

const ChildrenCategory = () => {
    const { categoryId, subcategoryId } = useParams()
    const { childrenCategories, setChildrenCategories } = useDashboardStore()
    const [category, setCategory] = useState(null)
    const [subCategory, setSubCategory] = useState(null)
    const [isSubCategoryModalVisible, setIsSubCategoryModalVisible] = useState(false)
    const [selectedSubCategory, setSelectedSubCategory] = useState(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        setLoading(true)
        fetchAllChildrenCategoryById(subcategoryId, setChildrenCategories).finally(() => setLoading(false))
    }, [])

    useEffect(() => {
        setLoading(true)
        fetchCategoryById(categoryId, setCategory).finally(() => setLoading(false))
        setLoading(true)
        fetchSubCategoryById(subcategoryId, setSubCategory).finally(() => setLoading(false))
    }, [categoryId, subcategoryId])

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
            key: 'name'
        },
        {
            title: 'Price',
            dataIndex: 'price'
        },
        {
            title: 'Description',
            dataIndex: 'description',
            key: 'description'
        },
        {
            title: 'Status',
            dataIndex: 'isActive',
            key: 'description',
            render: (value) => <Tag color={value ? 'green' : 'red'}>{value ? 'Active' : 'Inactive'}</Tag>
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
                                // fetchCategories(setSubCategories)
                                message.success('Sub Category deleted successfully')
                            })
                        }
                    />
                </Space>
            )
        }
    ]

    return (
        <Card
            title={
                <Flex
                    gap={8}
                    align="center">
                    <span>Available Services </span>
                    <Tag
                        color="blue"
                        bordered={false}
                        style={{ padding: '4px' }}>
                        {category?.name}
                    </Tag>
                    <RightOutlined />
                    <Tag
                        color="orange"
                        bordered={false}
                        style={{ padding: '4px' }}>
                        {subCategory?.name}
                    </Tag>
                </Flex>
            }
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
                            setSelectedSubCategory(null)
                            setIsSubCategoryModalVisible(true)
                        }}>
                        Add Sub Category
                    </Button>
                </Flex>
            }>
            <Table
                dataSource={childrenCategories}
                columns={subCategoryColumns}
                bordered
                loading={loading}
            />
            <AddChildrenCategoryModal
                visible={isSubCategoryModalVisible}
                setIsModalVisible={setIsSubCategoryModalVisible}
                onCancel={() => setIsSubCategoryModalVisible(false)}
                setLoading={setLoading}
                loading={loading}
                selectedSubCategory={selectedSubCategory}
                modalType={selectedSubCategory ? 'Edit' : 'Add'}
            />
        </Card>
    )
}

export default ChildrenCategory
