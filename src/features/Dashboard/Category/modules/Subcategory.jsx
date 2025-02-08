import React, { useEffect, useState } from 'react'
import { Table, Button, Card, Flex, Space, message, Avatar, Tag } from 'antd'

import { EyeOutlined, PlusOutlined } from '@ant-design/icons'

import { useDashboardStore } from '../../../../store/index'
import { deleteSubCategory, fetchCategories, fetchCategoryById, fetchSubCategories } from '../apis'
import { useNavigate, useParams } from 'react-router-dom'
import DeleteWithConfirmation from '../../../../components/DeleteWithConfirmation'
import AddSubCategoryModal from './AddSubCategoryModal'

const Subcategory = () => {
    const navigate = useNavigate()
    const { categoryId } = useParams()
    const { setSubCategories, subCategories } = useDashboardStore()
    const [category, setCategory] = useState(null)
    const [isSubCategoryModalVisible, setIsSubCategoryModalVisible] = useState(false)
    const [selectedSubCategory, setSelectedSubCategory] = useState(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        setLoading(true)
        fetchSubCategories(categoryId, setSubCategories)
    }, [])

    useEffect(() => {
        setLoading(true)
        fetchCategoryById(categoryId, setCategory).finally(() => setLoading(false))
    }, [])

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
                        size="small"
                        icon={<EyeOutlined />}
                        onClick={() => navigate(`/categories/${categoryId}/${record?._id}`)}>
                        View
                    </Button>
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
                                fetchCategories(setSubCategories)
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
                    <span>Subcategories</span>
                    <Tag
                        color="blue"
                        bordered={false}
                        style={{ padding: '4px' }}>
                        {category?.name}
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
                dataSource={subCategories}
                columns={subCategoryColumns}
                bordered
                loading={loading}
            />
            <AddSubCategoryModal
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

export default Subcategory
