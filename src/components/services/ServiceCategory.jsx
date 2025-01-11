import React, { useState } from 'react'
import { Table, Button, Modal, Form, Input, Card, Flex, Divider, Space, message } from 'antd'

import { PlusOutlined } from '@ant-design/icons'

import DeleteWithConfirmation from '../DeleteWithConfirmation'
import useStore from '../../store/store'
import axios from 'axios'

const ServiceCategoryTable = () => {
    const { serviceCategories, fetchServiceCategories } = useStore()
    const [isModalVisible, setIsModalVisible] = useState(false)
    const [loading, setLoading] = useState(false)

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
            title: 'Action',
            render: (_, record) => (
                <Space size="small">
                    <Button
                        type="primary"
                        size="small"
                        onClick={() => setIsModalVisible(true)}>
                        Edit
                    </Button>
                    <DeleteWithConfirmation />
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
                    dataSource={serviceCategories}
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
                fetchServiceCategories={fetchServiceCategories}
                onAdd={(newCategory) => {
                    setCategories([...categories, { key: String(categories.length + 1), ...newCategory }])
                    setIsModalVisible(false)
                }}
            />
        </div>
    )
}

export default ServiceCategoryTable

const AddCategoryModal = ({ visible, onCancel, setIsModalVisible, setLoading, fetchServiceCategories }) => {
    const [form] = Form.useForm()

    const handleOk = () => {
        form.validateFields()
            .then((values) => {
                setLoading(true)
                axios
                    .post('/admin/serviceCategory', values)
                    .then((res) => {
                        message.success('Category added successfully')
                        setIsModalVisible(false)
                        fetchServiceCategories()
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
                    <Input />
                </Form.Item>
                <Form.Item
                    name="description"
                    label="Description"
                    rules={[{ required: true, message: 'Please input the description!' }]}>
                    <Input />
                </Form.Item>
                <Form.Item
                    name="services"
                    label="Services"
                    rules={[{ required: true, message: 'Please input the services IDs!' }]}>
                    <Input />
                </Form.Item>
            </Form>
            <Divider style={{ margin: '10px 0px' }} />
        </Modal>
    )
}
