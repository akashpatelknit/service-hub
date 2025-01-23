import React, { useEffect, useState } from 'react'
import { Table, Button, Modal, Form, Input, Card, Flex, Divider, Space, message, Select } from 'antd'
import { useDashboardStore } from '../../../../store/dashboardSlice'
import { fetchCategories } from '../apis'
import api from '../../../../services/apiServices'

const { TextArea } = Input

const AddCategoryModal = ({ visible, onCancel, setIsModalVisible, setLoading }) => {
    const [form] = Form.useForm()
    const { setCategories } = useDashboardStore()
    const handleOk = () => {
        form.validateFields()
            .then((values) => {
                setLoading(true)
                api.post('/category/add', values)
                    .then((res) => {
                        fetchCategories(setCategories)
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

export default AddCategoryModal
