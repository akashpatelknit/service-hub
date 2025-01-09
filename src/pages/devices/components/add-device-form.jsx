import { Col, Form, Grid, Input, Row } from 'antd'
import { useState } from 'react'

const AddDeviceForm = () => {
    const [form] = Form.useForm()
    const [formLayout, setFormLayout] = useState('vertical')
    const onFormLayoutChange = ({ layout }) => {
        setFormLayout(layout)
    }
    return (
        <Form
            layout={formLayout}
            form={form}
            initialValues={{
                layout: formLayout
            }}
            onValuesChange={onFormLayoutChange}
            style={{
                maxWidth: formLayout === 'inline' ? 'none' : 600
            }}>
            <Row gutter={[16, 16]}>
                <Col span={12}>
                    <Form.Item
                        label="Device Name"
                        name="layout">
                        <Input placeholder="Device Name" />
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item
                        label="Device ID"
                        name="layout">
                        <Input placeholder="Device Id" />
                    </Form.Item>
                </Col>
            </Row>
            <Row gutter={[16, 16]}>
                <Col span={12}>
                    <Form.Item
                        label="Device Type"
                        name="layout">
                        <Input placeholder="Device type" />
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item
                        label="Device ID"
                        name="layout">
                        <Input placeholder="Serial No" />
                    </Form.Item>
                </Col>
            </Row>
            <Row gutter={[16, 16]}>
                <Col span={12}>
                    <Form.Item
                        label="Device Name"
                        name="layout">
                        <Input placeholder="Device Name" />
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item
                        label="Device ID"
                        name="layout">
                        <Input placeholder="Device Id" />
                    </Form.Item>
                </Col>
            </Row>
        </Form>
    )
}

export default AddDeviceForm
