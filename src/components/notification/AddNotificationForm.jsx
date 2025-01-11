import { FileUploaderRegular } from '@uploadcare/react-uploader'
import { Card, Form, Input, Radio, Button, message } from 'antd'
import axios from 'axios'
import React, { useState } from 'react'

const AddNotificationForm = ({ handleGetNotification }) => {
    const [form] = Form.useForm()
    const [image, setImage] = useState('')

    const onFinish = async () => {
        form.validateFields().then((values) => {
            axios
                .post('/admin/notification/add', {
                    ...values,
                    image
                })
                .then((res) => {
                    message.success('Notification added successfully')
                    form.resetFields()
                    handleGetNotification()
                })
                .catch((err) => {
                    message.error('Failed to add notification')
                })
        })
    }

    return (
        <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            style={{ padding: 16 }}>
            <Form.Item
                label="Title"
                name="title"
                rules={[{ required: true, message: 'Title is required' }]}>
                <Input />
            </Form.Item>
            <Form.Item
                label="Description"
                name="description"
                rules={[{ required: true, message: 'Description is required' }]}>
                <Input.TextArea />
            </Form.Item>
            <Form.Item
                label="Type"
                name="type">
                <Radio.Group>
                    <Radio value="vendor">Vendor</Radio>
                    <Radio value="customer">Customer</Radio>
                </Radio.Group>
            </Form.Item>
            <Form.Item
                label="Image"
                rules={[{ required: true, message: 'Description is required' }]}>
                <FileUploaderRegular
                    sourceList="local, url, camera, dropbox"
                    classNameUploader="uc-light"
                    pubkey="d1a5ecdeac2e16be4704"
                    removeCopyright
                    multiple={false}
                    onFileUploadSuccess={(fileInfo) => {
                        setImage(fileInfo.cdnUrl)
                    }}
                />
            </Form.Item>
            <Form.Item>
                <Button
                    type="primary"
                    htmlType="submit">
                    Add Notification
                </Button>
            </Form.Item>
        </Form>
    )
}

export default AddNotificationForm
