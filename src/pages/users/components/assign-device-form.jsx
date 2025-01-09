import { Flex, Form, Input, Select } from 'antd'
import { useState } from 'react'

const AssignDeviceForm = ({ data }) => {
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
                ...data
            }}
            onValuesChange={onFormLayoutChange}
            className="w-full">
            <Flex
                vertical
                gap={20}>
                <div>
                    <div className="grid grid-cols-1 w-full mt-3">
                        <Form.Item
                            label="Device Type"
                            rules={[
                                {
                                    required: true,
                                    message: 'Please input your company name!'
                                }
                            ]}>
                            <Select
                                placeholder="Select Company"
                                className="w-full">
                                <Select.Option value="demo">Demo</Select.Option>
                            </Select>
                        </Form.Item>
                        <Form.Item
                            label="Device Name"
                            name="name"
                            rules={[
                                {
                                    required: true,
                                    message: 'Please input your name!'
                                }
                            ]}>
                            <Input placeholder="Device Name" />
                        </Form.Item>
                        <Form.Item
                            label="Mac Address"
                            name="name"
                            rules={[
                                {
                                    required: true,
                                    message: 'Please input your name!'
                                }
                            ]}>
                            <Input placeholder="Mac Address" />
                        </Form.Item>
                    </div>
                </div>
            </Flex>
        </Form>
    )
}

export default AssignDeviceForm
