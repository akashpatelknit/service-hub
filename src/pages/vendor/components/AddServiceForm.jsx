import React, { useCallback } from 'react'
import { Form, Input, InputNumber, Select, Button, DatePicker, TimePicker, Switch, Upload, Card } from 'antd'
import { UploadOutlined } from '@ant-design/icons'
import Map from '../../../components/map/Map'
import useStore from '../../../store/store'

const { Option } = Select
const { TextArea } = Input

const AddServiceForm = () => {
    const { serviceCategories } = useStore()
    const onFinish = (values) => {
        console.log('Form values: ', values)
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
                    <Input placeholder="Service name" />
                </Form.Item>
                <Form.Item
                    label="Service Category"
                    name="category"
                    rules={[{ required: true, message: 'Please select a category!' }]}>
                    <Select
                        options={serviceCategories.map((item) => ({
                            value: item._id,
                            label: item.name
                        }))}
                        mode="multiple"
                        allowClear
                        showSearch
                        placeholder="Select Service Category"
                    />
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
                    name="location"
                    rules={[{ required: true, message: 'Please input the coordinates!' }]}>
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

                {/* Submit Button */}
                <Form.Item>
                    <Button
                        type="primary"
                        htmlType="submit"
                        className="w-fit">
                        Add Service
                    </Button>
                </Form.Item>
            </Form>
        </Card>
    )
}

export default AddServiceForm
