import React, { useEffect, useState } from 'react'
import { Table, Button, Modal, Form, Input, Card, Flex, Divider, Space, message, Select } from 'antd'
import { useDashboardStore } from '../../../../store/index'
import {
    addCategory,
    addChildrenCategory,
    addSubCategory,
    editCategory,
    editChildrenCategory,
    editSubCategory,
    fetchAllChildrenCategoryById,
    fetchCategories,
    fetchSubCategories
} from '../apis'
import ImageUploader from '../../../../components/UploadImage'
import { useGlobalStore } from '../../../../store/store'
import { useParams } from 'react-router-dom'
import KeywordsInput from './KeywordsInput'

const { TextArea } = Input

const AddChildrenCategoryModal = ({ visible, onCancel, setIsModalVisible, modalType, selectedSubCategory }) => {
    const [form] = Form.useForm()
    const { categoryId, subcategoryId } = useParams()
    const { categories } = useGlobalStore()
    const { subCategories, childrenCategories, setChildrenCategories } = useDashboardStore()
    const [image, setImage] = useState('')
    const [loading, setLoading] = useState(false)
    const [keywords, setKeywords] = useState([])

    const handleOk = () => {
        form.validateFields()
            .then((values) => {
                setLoading(true)
                {
                    selectedSubCategory?._id
                        ? editChildrenCategory(selectedSubCategory?._id, { ...values, image, keywords })
                              .then(() => {
                                  fetchAllChildrenCategoryById(subcategoryId, setChildrenCategories)
                                  message.success('Category updated successfully')
                                  setIsModalVisible(false)
                                  setKeywords([])
                              })
                              .finally(() => setLoading(false))
                        : addChildrenCategory({ ...values, image, categoryId, keywords })
                              .then(() => {
                                  fetchAllChildrenCategoryById(subcategoryId, setChildrenCategories)
                                  message.success('Category added successfully')
                                  setIsModalVisible(false)
                                  setKeywords([])
                              })
                              .finally(() => setLoading(false))
                }
            })
            .catch((info) => {
                console.log('Validate Failed:', info)
            })
    }

    useEffect(() => {
        if (selectedSubCategory?._id && modalType === 'Edit') {
            form.setFieldsValue({
                name: selectedSubCategory.name,
                description: selectedSubCategory.description,
                type: selectedSubCategory.type,
                price: selectedSubCategory.price
            })
            setImage(selectedSubCategory.image)
            setKeywords(selectedSubCategory.keywords)
        } else {
            form.resetFields()
            setImage('')
            form.setFieldValue('categoryId', categoryId)
            form.setFieldValue('subcategoryId', subcategoryId)
        }
    }, [selectedSubCategory, visible])

    return (
        <Modal
            title="Add Available Service"
            open={visible}
            onOk={handleOk}
            onCancel={onCancel}
            width={400}
            centered
            styles={{
                header: {
                    paddingLeft: 16
                }
            }}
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
                        {selectedSubCategory?._id ? 'Update' : 'Add'}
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
                    name="categoryId"
                    label="Category"
                    rules={[{ required: true, message: 'Please input the category name!' }]}
                    style={{ marginBottom: 16 }}>
                    <Select
                        value={categoryId}
                        options={categories.map((category) => ({
                            label: category.name,
                            value: category._id
                        }))}
                        placeholder="Select category"
                        disabled={categoryId}
                    />
                </Form.Item>
                <Form.Item
                    name="subcategoryId"
                    label="Sub Category"
                    rules={[{ required: true, message: 'Please input the category name!' }]}
                    style={{ marginBottom: 16 }}>
                    <Select
                        value={subcategoryId}
                        options={subCategories.map((category) => ({
                            label: category.name,
                            value: category._id
                        }))}
                        placeholder="Select category"
                        disabled={subcategoryId}
                    />
                </Form.Item>
                {/* <Form.Item
                    name="name"
                    label="Name"
                    rules={[{ required: true, message: 'Please input the category name!' }]}>
                    <Input placeholder="Enter name" />
                </Form.Item> */}
                <Form.Item
                    name="price"
                    label="Price"
                    rules={[{ required: true, message: 'Please input the services IDs!' }]}
                    style={{ marginBottom: 16 }}>
                    <Input
                        type="number"
                        placeholder="Enter Price"
                    />
                </Form.Item>
                <Form.Item
                    name="description"
                    label="Description"
                    rules={[{ required: true, message: 'Please input the description!' }]}
                    style={{ marginBottom: 16 }}>
                    <TextArea
                        placeholder="Enter description."
                        rows={2}
                    />
                </Form.Item>
                <KeywordsInput
                    keywords={keywords}
                    setKeywords={setKeywords}
                />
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

export default AddChildrenCategoryModal
