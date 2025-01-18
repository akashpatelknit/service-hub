import React, { useEffect, useState } from 'react'
import { Table, Button, Modal, Form, Input, Card, Flex, Divider, Space, message, Select } from 'antd'

import { PlusOutlined } from '@ant-design/icons'

import DeleteWithConfirmation from '../DeleteWithConfirmation'
import useStore from '../../store/store'
import api from '../../services/apiServices'

const { TextArea } = Input

const ServiceCategoryTable = () => {
    const { serviceCategories } = useStore()
    const [isModalVisible, setIsModalVisible] = useState(false)
    const [loading, setLoading] = useState(false)
    const [categories, setCategories] = useState([])

    const handleGetCategories = () => {
        api.get('/admin/service/category').then((res) => {
            setCategories(res.data)
        })
    }

    useEffect(() => {
        setCategories(serviceCategories.map((category) => ({ key: category.id, ...category })))
    }, [serviceCategories])

    const columns = [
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
            key: 'description'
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
                            api.delete(`/admin/service/category/${record._id}`).then(() => {
                                handleGetCategories()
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
                handleGetCategories={handleGetCategories}
                onAdd={(newCategory) => {
                    setCategories([...categories, { key: String(categories.length + 1), ...newCategory }])
                    setIsModalVisible(false)
                }}
            />
        </div>
    )
}

export default ServiceCategoryTable

const AddCategoryModal = ({ visible, onCancel, setIsModalVisible, setLoading, handleGetCategories }) => {
    const [form] = Form.useForm()

    const handleOk = () => {
        form.validateFields()
            .then((values) => {
                setLoading(true)
                api.post('/admin/service/category', values)
                    .then((res) => {
                        handleGetCategories()
                        message.success('Category added successfully')
                        setIsModalVisible(false)
                        form.resetFields()
                    })
                    .catch((err) => {
                        message.error('Failed to add category')
                    })
                    .finally(() => {
                        setLoading(false)
                    })
            })
            .catch((info) => {
                console.log('Validate Failed:', info)
            })
    }

    return (
        <Modal
            title={<span className="px-5 font-medium">Add New Category</span>}
            visible={visible}
            onOk={handleOk}
            onCancel={onCancel}
            width={400}
            centered
            footer={[
                <Flex
                    className="px-4 justify-end gap-3"
                    key="footer">
                    <Button
                        key="back"
                        onClick={onCancel}>
                        Cancel
                    </Button>
                    <Button
                        key="submit"
                        type="primary"
                        onClick={handleOk}>
                        Add
                    </Button>
                </Flex>
            ]}>
            <Divider style={{ margin: '10px 0px' }} />
            <Form
                form={form}
                layout="vertical"
                name="form_in_modal"
                className="p-4">
                <Form.Item
                    name="name"
                    label="Name"
                    rules={[{ required: true, message: 'Please input the category name!' }]}>
                    <Input placeholder="Enter name" />
                </Form.Item>
                <Form.Item
                    name="description"
                    label="Description"
                    rules={[{ required: true, message: 'Please input the description!' }]}>
                    <TextArea
                        placeholder="Enter description."
                        rows={2}
                    />
                </Form.Item>
                <Form.Item
                    name="type"
                    label="Category Type"
                    rules={[{ required: true, message: 'Please input the services IDs!' }]}>
                    <Select
                        style={{ width: '100%' }}
                        placeholder="Select services"
                        options={[
                            {
                                label: 'Service',
                                value: 'service'
                            },
                            {
                                label: 'Product',
                                value: 'product'
                            }
                        ]}
                    />
                </Form.Item>
            </Form>
            <Divider style={{ margin: '10px 0px' }} />
        </Modal>
    )
}
