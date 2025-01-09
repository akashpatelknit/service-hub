import React, { useCallback } from 'react'
import { Form, Input, InputNumber, Select, Button, DatePicker, TimePicker, Switch, Upload, Card } from 'antd'
import { UploadOutlined } from '@ant-design/icons'
import Map from '../../../components/map/Map'

const { Option } = Select
const { TextArea } = Input

const AddServiceForm = () => {
    const onFinish = (values) => {
        console.log('Form values: ', values)
        // Add your form submission logic here (e.g., API call to add service)
    }

    return (
        <Card
            className="w-full mx-auto bg-white "
            title="Add Service"
            bodyStyle={{ padding: 0 }}>
            <Form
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
                    <Input />
                </Form.Item>

                <Form.Item
                    label="Description"
                    name="description">
                    <TextArea rows={4} />
                </Form.Item>

                <Form.Item
                    label="Category"
                    name="category"
                    rules={[{ required: true, message: 'Please select a category!' }]}>
                    <Select placeholder="Select a category">
                        <Option value="category1">Category 1</Option>
                        <Option value="category2">Category 2</Option>
                        <Option value="category3">Category 3</Option>
                    </Select>
                </Form.Item>

                <Form.Item
                    label="Vendor"
                    name="vendor"
                    rules={[{ required: true, message: 'Please select a vendor!' }]}>
                    <Select placeholder="Select a vendor">
                        {/* Dynamic vendor options should be populated here */}
                        <Option value="vendor1">Vendor 1</Option>
                        <Option value="vendor2">Vendor 2</Option>
                    </Select>
                </Form.Item>

                {/* Pricing Information */}
                <Form.Item
                    label="Price"
                    name="price"
                    rules={[{ required: true, message: 'Please input the price!' }]}>
                    <InputNumber
                        min={0}
                        className="w-full"
                    />
                </Form.Item>

                <Form.Item
                    label="Discount Price"
                    name="discountPrice">
                    <InputNumber
                        min={0}
                        className="w-full"
                    />
                </Form.Item>

                {/* Location Information */}
                <Form.Item
                    label="Location (Coordinates)"
                    name="location"
                    rules={[{ required: true, message: 'Please input the coordinates!' }]}>
                    <Input placeholder="Longitude, Latitude" />
                </Form.Item>

                {/* Availability and Scheduling */}
                <Form.Item
                    label="Available Slots"
                    name="availableSlots">
                    {/* Complex data structure handling */}
                    <DatePicker
                        className="w-full"
                        placeholder="Select date"
                    />
                    <TimePicker
                        className="w-full mt-2"
                        placeholder="Select time"
                    />
                </Form.Item>

                <Form.Item
                    label="Availability"
                    name="availability"
                    valuePropName="checked">
                    <Switch />
                </Form.Item>

                {/* Additional Options */}
                <Form.Item
                    label="Is Selected"
                    name="isSelected"
                    valuePropName="checked">
                    <Switch />
                </Form.Item>

                <Form.Item
                    label="Is Verified"
                    name="isVerified"
                    valuePropName="checked">
                    <Switch />
                </Form.Item>
                <Form.Item
                    label="Is Verified"
                    name="isVerified"
                    valuePropName="checked">
                    <Map />
                </Form.Item>

                {/* Submit Button */}
                <Form.Item>
                    <Button
                        type="primary"
                        htmlType="submit"
                        className="w-full">
                        Add Service
                    </Button>
                </Form.Item>
            </Form>
        </Card>
    )
}

export default AddServiceForm
