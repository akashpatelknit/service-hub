import React, { useEffect, useState } from 'react'
import { Form, Input, InputNumber, Select, Button, DatePicker, TimePicker, Switch, Upload, Card, message } from 'antd'
import { LeftOutlined, UploadOutlined } from '@ant-design/icons'
import useStore from '../../store/store'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../../services/apiServices'
import BackButton from '../../components/common/BackButton'
import { useDashboardStore } from '../../store/dashboardSlice'
import { fetchCategories } from '../Dashboard/Category/apis'

const { Option } = Select
const { TextArea } = Input

const AddServiceForm = () => {
    const { categories, setCategories } = useDashboardStore()
    const { id } = useParams()
    const navigate = useNavigate()
    const [form] = Form.useForm()
    const [serviceData, setServiceData] = useState({})
    const [vendorData, setVendorData] = useState([])

    const onFinish = (values) => {
        if (id) {
            api.put(`admin/services/${id}`, values).then((res) => {
                setServiceData(res.data.data)
                message.success('Service updated successfully')
            })
        } else {
            api.post('admin/services', values).then((res) => {
                message.success('Service added successfully')
                form.resetFields()
            })
        }
    }

    const handleGetVendors = () => {
        api.get('/vendor').then((res) => {
            setVendorData(
                res.data.data.map((item) => ({
                    value: item._id,
                    label: item.firstName + ' ' + item.lastName
                }))
            )
        })
    }

    const handleGetService = () => {
        api.get(`admin/services/${id}`).then((res) => {
            setServiceData(res.data.data)
        })
    }

    useEffect(() => {
        if (serviceData) {
            form.setFieldsValue(serviceData)
        }
    }, [serviceData])

    useEffect(() => {
        handleGetVendors()
        fetchCategories(setCategories)
    }, [])

    useEffect(() => {
        if (id) {
            handleGetService()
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
                    onFinish={onFinish}
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: 16,
                        padding: 16
                    }}>
                    {/* Basic Information */}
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
                        />
                    </Form.Item>

                    <Form.Item
                        label="Vendor"
                        name="vendor"
                        rules={[{ required: true, message: 'Please select a vendor!' }]}>
                        <Select
                            placeholder="Select a vendor"
                            allowClear
                            showSearch
                            options={vendorData}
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
                        label="Location (Coordinates)"
                        name="location">
                        <Input placeholder="Longitude, Latitude" />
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

                    <Form.Item>
                        <Button
                            type="primary"
                            htmlType="submit"
                            className="w-fit">
                            {id ? 'Update' : 'Add'} Service
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </>
    )
}

export default AddServiceForm
