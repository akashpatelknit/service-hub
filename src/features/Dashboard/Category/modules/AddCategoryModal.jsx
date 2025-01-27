import React, { useEffect, useState } from 'react'
import { Table, Button, Modal, Form, Input, Card, Flex, Divider, Space, message, Select } from 'antd'
import { useDashboardStore } from '../../../../store/index'
import { addCategory, editCategory, fetchCategories } from '../apis'
import ImageUploader from '../../../../components/UploadImage'

const { TextArea } = Input

const AddCategoryModal = ({ visible, onCancel, setIsModalVisible, modalType, selectedCategory }) => {
    const [form] = Form.useForm()
    const { setCategories } = useDashboardStore()
    const [image, setImage] = useState('')
    const [loading, setLoading] = useState(false)
    const handleOk = () => {
        form.validateFields()
            .then((values) => {
                setLoading(true)
                {
                    selectedCategory?._id
                        ? editCategory(selectedCategory?._id, { ...values, image }).then(() => {
                              fetchCategories(setCategories)
                              message.success('Category updated successfully')
                              setIsModalVisible(false)
                              form.resetFields()
                              setLoading(false)
                          })
                        : addCategory({ ...values, image }).then(() => {
                              fetchCategories(setCategories)
                              message.success('Category added successfully')
                              setIsModalVisible(false)
                              form.resetFields()
                              setLoading(false)
                          })
                }
            })
            .catch((info) => {
                console.log('Validate Failed:', info)
            })
    }

    useEffect(() => {
        if (selectedCategory?._id) {
            form.setFieldsValue({
                name: selectedCategory.name,
                description: selectedCategory.description,
                type: selectedCategory.type
            })
            setImage(selectedCategory.image)
        } else {
            form.resetFields()
            setImage('')
        }
    }, [selectedCategory])

    return (
        <Modal
            title={<span className="px-5 font-medium">{modalType} Category</span>}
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
                        loading={loading}
                        disabled={loading}
                        onClick={handleOk}>
                        {selectedCategory?._id ? 'Update' : 'Add'}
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
                <Flex>
                    <ImageUploader
                        imageUrl={image}
                        setImageUrl={setImage}
                    />
                </Flex>
            </Form>
            <Divider style={{ margin: '10px 0px' }} />
        </Modal>
    )
}

export default AddCategoryModal
