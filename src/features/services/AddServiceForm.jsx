import React, { useEffect, useState } from 'react'
import { Form, Input, InputNumber, Select, Button, Switch, Card, message, Divider } from 'antd'
import { useNavigate, useParams } from 'react-router-dom'
import BackButton from '../../components/common/BackButton'
import { useDashboardStore } from '../../store'
import { fetchCategories } from '../Dashboard/Category/apis'
import { fetchServiceById, searchVendor } from '../../services/api'
import { addService, updateService } from './apis'
import { useServiceStore } from './store'

const { TextArea } = Input

const AddServiceForm = () => {
    const { categories, setCategories, setSearchedVendors, searchVendors } = useDashboardStore()
    const { serviceInfo, setServiceInfo } = useServiceStore()
    const { id } = useParams()
    const navigate = useNavigate()
    const [form] = Form.useForm()
    const [serviceData, setServiceData] = useState({})
    const [selectedVendor, setSelectedVendor] = useState('')
    const [loading, setLoading] = useState(false)
    const [subcategoriesOptions, setSubcategoriesOptions] = useState([])

    const handleChangeCategory = (value) => {
        const selectedCategory = categories.find((item) => item._id === value)

        console.log('selectedCategory', selectedCategory)
        setSubcategoriesOptions(selectedCategory?.subcategories)
    }

    const onFinish = (values) => {
        console.log('values', values)
        if (id) {
            updateService(id, { ...values, vendor: selectedVendor }).then((res) => {
                message.success('Service added successfully')
                fetchServiceById(id, setServiceInfo)
            })
        } else {
            addService({ ...values, vendor: selectedVendor }).then((res) => {
                message.success('Service updated successfully')
                form.resetFields()
                selectedVendor('')
            })
        }
    }

    useEffect(() => {
        if (serviceInfo) {
            form.setFieldsValue({
                ...serviceInfo,
                vendor: serviceInfo?.vendor,
                line1: serviceInfo?.address?.line1,
                line2: serviceInfo?.address?.line2,
                city: serviceInfo?.address?.city,
                state: serviceInfo?.address?.state,
                country: serviceInfo?.address?.country,
                postalCode: serviceInfo?.address?.postalCode,
                addressType: serviceInfo?.address?.addressType
            })
            setSelectedVendor(serviceInfo?.vendor)
        }
    }, [serviceInfo])

    useEffect(() => {
        fetchCategories(setCategories)
        searchVendor(setSearchedVendors)
    }, [])

    useEffect(() => {
        if (id) {
            fetchServiceById(id, setServiceInfo)
        } else {
            setServiceInfo({})
            form.resetFields()
            setSelectedVendor('')
        }
    }, [id])

    return (
        <>
            <BackButton />
            <Card
                className="w-full mx-auto bg-white mt-4 border-[#d9d9d9]"
                title={`${id ? 'Edit' : 'Add'} Service`}
                bodyStyle={{ padding: 0 }}>
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={onFinish}>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(4, 1fr)',
                            gap: 16,
                            padding: 16
                        }}>
                        <Form.Item
                            label="Service Name"
                            name="name"
                            rules={[{ required: true, message: 'Please input the service name!' }]}>
                            <Input placeholder="Service name" />
                        </Form.Item>
                        <Form.Item
                            label="Service Category"
                            name="serviceCategory"
                            rules={[{ required: true, message: 'Please select a category!' }]}>
                            <Select
                                options={categories
                                    ?.filter((item) => item?.type === 'service')
                                    .map((item) => ({
                                        value: item._id,
                                        label: item.name
                                    }))}
                                allowClear
                                showSearch
                                placeholder="Select Service Category"
                                onChange={handleChangeCategory}
                            />
                        </Form.Item>
                        <Form.Item
                            label="Service Sub Category"
                            name="serviceSubCategory"
                            rules={[{ required: true, message: 'Please select a category!' }]}>
                            <Select
                                options={subcategoriesOptions?.map((item) => ({
                                    value: item._id,
                                    label: item.name
                                }))}
                                allowClear
                                showSearch
                                placeholder="Select Service Category"
                            />
                        </Form.Item>

                        <Form.Item
                            label="Vendor"
                            name="vendor"
                            rules={[{ required: true, message: 'Please select a vendor!' }]}>
                            <Select
                                options={searchVendors}
                                showSearch
                                placeholder="Select Vendor"
                                onSelect={(value) => setSelectedVendor(value)}
                            />
                        </Form.Item>
                        <Form.Item
                            label="Service Price"
                            name="price"
                            rules={[{ required: true, message: 'Please input the price!' }]}>
                            <InputNumber
                                min={0}
                                placeholder="Service price"
                                className="w-full"
                            />
                        </Form.Item>
                        {/* <Form.Item
                            label="Service Range (in KM)"
                            name="radius"
                            rules={[{ required: true, message: 'Please input the range!' }]}>
                            <InputNumber
                                min={0}
                                placeholder="Service range"
                                className="w-full"
                            />
                        </Form.Item> */}

                        <Form.Item
                            label="Discount Price"
                            name="discountPrice">
                            <InputNumber
                                min={0}
                                className="w-full"
                                placeholder="Discount price"
                            />
                        </Form.Item>

                        <Form.Item
                            label="Description"
                            name="description">
                            <TextArea
                                rows={2}
                                placeholder="Service description"
                            />
                        </Form.Item>

                        <Form.Item
                            label="Availability"
                            name="availability"
                            valuePropName="checked">
                            <Switch />
                        </Form.Item>
                    </div>
                    <Divider style={{ margin: 0 }} />
                    {/* <AddressForm /> */}
                    <Form.Item>
                        <Button
                            type="primary"
                            htmlType="submit"
                            className="w-fit ml-4">
                            {id ? 'Update' : 'Add'} Service
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </>
    )
}

export default AddServiceForm
