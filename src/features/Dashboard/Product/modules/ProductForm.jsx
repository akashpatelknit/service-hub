import { FileUploaderRegular } from '@uploadcare/react-uploader'
import { Button, Card, Empty, Flex, Form, Input, message, Select } from 'antd'
import React, { useEffect, useState } from 'react'

import { CloseOutlined } from '@ant-design/icons'
import { useNavigate, useParams } from 'react-router-dom'
import { useDashboardStore } from '../../../../store/dashboardSlice'
import { fetchCategories } from '../../Category/apis'
import { addProduct, fetchProductById, updateProduct } from '../../../product/apis'
import { useProductStore } from '../../../product/store'

const ProductForm = () => {
    const [form] = Form.useForm()
    const params = useParams()
    const navigate = useNavigate()
    const { categories, setCategories } = useDashboardStore()
    const { productInfo, setProductInfo } = useProductStore()
    const [productImages, setProductImages] = useState([])

    useEffect(() => {
        if (params?.id) {
            fetchProductById(params?.id, setProductInfo)
        } else {
            setProductInfo({})
        }
        fetchCategories(setCategories)
    }, [])

    useEffect(() => {
        if (productInfo) {
            form.setFieldsValue({
                ...productInfo,
                category: productInfo?.category?._id
            })
        }
        setProductImages(productInfo?.productImages)
    }, [productInfo])

    const onFinish = (values) => {
        if (params?.id) {
            updateProduct(params?.id, { ...values, productImages })
                .then((res) => {
                    message.success('Product updated successfully')
                    fetchProductById(params?.id, setProductInfo)
                    form.resetFields()
                    setProductInfo({})
                    setProductImages([])
                    navigate('/products')
                })
                .catch((err) => {
                    message.error('Error submitting form')
                })
        } else {
            addProduct({ ...values, productImages })
                .then((res) => {
                    message.success('Product added successfully')
                    form.resetFields()
                    setProductInfo({})
                    setProductImages([])
                    navigate('/products')
                })
                .catch((err) => {
                    message.error('Error submitting form')
                })
        }
    }
    return (
        <Form
            form={form}
            layout="vertical"
            initialValues={{}}
            onFinish={onFinish}>
            <Card
                className="border-[#d9d9d9]"
                title="Product Details">
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: 16
                    }}>
                    <Form.Item
                        name="name"
                        label="Product Name"
                        rules={[{ required: true, message: 'Product Name is required' }]}>
                        <Input placeholder="Product Name" />
                    </Form.Item>
                    <Form.Item
                        name="brand"
                        label="Brand"
                        rules={[{ required: true, message: 'Brand is required' }]}>
                        <Input placeholder="Brand" />
                    </Form.Item>
                    <Form.Item
                        name="category"
                        label="Category"
                        rules={[{ required: true, message: 'Category is required' }]}>
                        <Select
                            placeholder="Category"
                            options={categories
                                ?.filter((item) => item?.type === 'product')
                                .map((item) => ({
                                    value: item._id,
                                    label: item.name
                                }))}
                        />
                    </Form.Item>
                    <Form.Item
                        name="price"
                        label="Price"
                        rules={[{ required: true, message: 'Price is required' }]}>
                        <Input placeholder="Price" />
                    </Form.Item>
                    <Form.Item
                        name="discountPercentage"
                        label="Discount (%)">
                        <Input placeholder="Discount" />
                    </Form.Item>
                    <Form.Item
                        name="inventoryCount"
                        label="Stock"
                        rules={[{ required: true, message: 'Stock is required' }]}>
                        <Input
                            placeholder="Stock"
                            type="number"
                        />
                    </Form.Item>
                    <Form.Item
                        name="status"
                        label="Status"
                        rules={[{ required: true, message: 'Status is required' }]}>
                        <Select
                            placeholder="Select Status"
                            allowClear>
                            <Select.Option value="inStock">In Stock</Select.Option>
                            <Select.Option value="outOfStock">Out of Stock</Select.Option>
                            <Select.Option value="discontinued">Discontinued</Select.Option>
                        </Select>
                    </Form.Item>
                    <Form.Item
                        name="description"
                        label="Description"
                        rules={[{ required: true, message: 'Description is required' }]}>
                        <Input.TextArea
                            placeholder="Description"
                            rows={2}
                        />
                    </Form.Item>
                </div>
            </Card>
            <Card
                title="Product Image"
                className="mt-4 border-[#d9d9d9]"
                extra={
                    <FileUploaderRegular
                        sourceList="local, url, camera, dropbox"
                        classNameUploader="uc-light"
                        pubkey="d1a5ecdeac2e16be4704"
                        removeCopyright
                        onFileUploadSuccess={(fileInfo) => {
                            setProductImages([
                                ...productImages,
                                {
                                    url: fileInfo.cdnUrl
                                }
                            ])
                        }}
                    />
                }>
                {productImages?.length <= 0 ? (
                    <Empty />
                ) : (
                    <Flex
                        wrap="wrap"
                        gap={16}>
                        {productImages?.map((image, index) => (
                            <div
                                className="w-[15%] relative border rounded-lg p-2"
                                key={index}>
                                <CloseOutlined
                                    className="absolute right-2 top-2 text-red-500 cursor-pointer"
                                    onClick={() => setProductImages(productImages?.filter((_, i) => i !== index))}
                                />
                                <img
                                    key={index}
                                    src={image.url}
                                    alt="Product"
                                    width="100%"
                                />
                            </div>
                        ))}
                    </Flex>
                )}
            </Card>
            <Button
                type="primary"
                htmlType="submit"
                className="mt-4">
                {params?.id ? 'Update Product' : 'Add Product'}
            </Button>
        </Form>
    )
}

export default ProductForm
