import { Button, Form, InputNumber, message } from 'antd'
import React, { useEffect } from 'react'
import api from '../../../../services/apiServices'
import { useGlobalStore } from '../../../../store/store'

const VendorSettings = () => {
    const [form] = Form.useForm()
    const { settings, fetchSettings } = useGlobalStore()
    const onFinish = (values) => {
        api.post('/admin/settings', values)
            .then(() => {
                fetchSettings()
                message.success('Settings updated successfully')
            })
            .catch(() => {
                message.error('Failed to update settings')
            })
    }

    console.log(settings)
    useEffect(() => {
        if (settings) form.setFieldsValue(settings)
    }, [settings])

    return (
        <div>
            <Form
                form={form}
                onFinish={onFinish}
                layout="vertical">
                <div className="grid grid-cols-4 gap-5">
                    <Form.Item
                        label="KYC Amount"
                        name="kycPrice"
                        rules={[{ required: true, message: 'Please input the KYC amount!' }]}>
                        <InputNumber
                            style={{ width: '100%' }}
                            placeholder="Enter KYC amount"
                        />
                    </Form.Item>
                    <Form.Item
                        label="Commission per service booking"
                        name="comminssionPerServiceBooking"
                        rules={[{ required: true, message: 'Please input the commission per service booking!' }]}>
                        <InputNumber
                            style={{ width: '100%' }}
                            placeholder="Commission per service booking"
                        />
                    </Form.Item>
                    <Form.Item
                        label="Commission in bill payment (in %)"
                        name="commissionPerBilling"
                        rules={[{ required: true, message: 'Please input the commission in bill payment!' }]}>
                        <InputNumber
                            style={{ width: '100%' }}
                            placeholder="Commission in bill payment"
                        />
                    </Form.Item>
                </div>
                <Button
                    type="primary"
                    htmlType="submit">
                    Update
                </Button>
            </Form>
        </div>
    )
}

export default VendorSettings
