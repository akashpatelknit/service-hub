import { Form, Input, Select, Divider } from 'antd'
import React from 'react'

const { TextArea } = Input

const AddressForm = () => {
    return (
        <div
            style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: 16,
                padding: 16
            }}>
            <Form.Item
                label="Address line 1"
                name="line1"
                rules={[{ required: true, message: 'Please input the purpose!' }]}>
                <TextArea
                    rows={1}
                    placeholder="Enter Address line 1"
                />
            </Form.Item>
            <Form.Item
                label="Address line 2"
                name="line2">
                <TextArea
                    rows={1}
                    placeholder="Enter Address line 2"
                />
            </Form.Item>
            <Form.Item
                label="City"
                name="city"
                rules={[{ required: true, message: 'Please input the city!' }]}>
                <Input placeholder="Enter City" />
            </Form.Item>

            <Form.Item
                label="State"
                name="state"
                rules={[{ required: true, message: 'Please input the city!' }]}>
                <Input placeholder="Enter State" />
            </Form.Item>

            <Form.Item
                label="Country"
                name="country"
                rules={[{ required: true, message: 'Please input the city!' }]}>
                <Input placeholder="Enter Country" />
            </Form.Item>

            <Form.Item
                label="Postal Code"
                name="postalCode"
                rules={[{ required: true, message: 'Please input the city!' }]}>
                <Input placeholder="Enter Postal code" />
            </Form.Item>

            <Form.Item
                label="Address Type"
                name="addressType"
                rules={[{ required: true, message: 'Please select ' }]}>
                <Select placeholder="Select Address Type">
                    <Option value="residential">Residential</Option>
                    <Option value="commercial">Commercial</Option>
                    <Option value="both">Both</Option>
                </Select>
            </Form.Item>
            <Divider />
        </div>
    )
}

export default AddressForm
