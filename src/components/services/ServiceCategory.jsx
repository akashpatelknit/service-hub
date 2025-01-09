import React, { useState } from 'react'
import { Table, Button, Modal, Form, Input, Card, Flex, Divider } from 'antd'

const ServiceCategoryTable = () => {
    const [categories, setCategories] = useState([
        {
            key: '1',
            name: 'Plumbing Services',
            description: 'All types of plumbing services for residential and commercial buildings.',
            icon: 'plumbing_icon.png',
            services: ['63f7a1c9e4b0c623f0e8c1a1', '63f7a1c9e4b0c623f0e8c1a2']
        }
        // Additional categories can be added here
    ])

    const [isModalVisible, setIsModalVisible] = useState(false)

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
            title: 'Icon',
            dataIndex: 'icon',
            key: 'icon',
            render: (icon) => (
                <img
                    src={icon}
                    alt="icon"
                    style={{ width: 50 }}
                />
            )
        },
        {
            title: 'Services',
            dataIndex: 'services',
            key: 'services',
            render: (services) => services.join(', ')
        }
    ]

    return (
        <div>
            <Card
                title="Vendor Services"
                style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}
                bodyStyle={{
                    padding: 0
                }}
                extra={
                    <Flex gap={8}>
                        <Button
                            type="primary"
                            onClick={() => setIsModalVisible(true)}>
                            Add Category
                        </Button>
                    </Flex>
                }>
                <Table
                    dataSource={categories}
                    columns={columns}
                />
            </Card>

            <AddCategoryModal
                visible={isModalVisible}
                onCancel={() => setIsModalVisible(false)}
                onAdd={(newCategory) => {
                    setCategories([...categories, { key: String(categories.length + 1), ...newCategory }])
                    setIsModalVisible(false)
                }}
            />
        </div>
    )
}

export default ServiceCategoryTable

const AddCategoryModal = ({ visible, onCancel, onAdd }) => {
    const [form] = Form.useForm()

    const handleOk = () => {
        form.validateFields()
            .then((values) => {
                form.resetFields()
                onAdd(values)
            })
            .catch((info) => {
                console.log('Validate Failed:', info)
            })
    }

    return (
        <Modal
            title={<span className="text-lg px-5 font-medium">Add New Category</span>}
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
                    name="icon"
                    label="Icon"
                    rules={[{ required: true, message: 'Please input the icon file name!' }]}>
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
