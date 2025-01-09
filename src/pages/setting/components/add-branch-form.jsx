import { Flex, Form, Input, Select } from 'antd'
import React, { useState } from 'react'

const AddBranchForm = () => {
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
            className="w-full">
            <Flex
                vertical
                gap={20}>
                <div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-3  gap-y-0 w-full mt-3">
                        <Form.Item label="Company Name">
                            <Select
                                options={[]}
                                placeholder="company name.."
                                className="w-full"
                            />
                        </Form.Item>
                        <Form.Item label="Branch Name">
                            <Input
                                placeholder="Branch name.."
                                className="w-full"
                            />
                        </Form.Item>
                        <Form.Item label="Address">
                            <Input placeholder="input placeholder" />
                        </Form.Item>
                        <Form.Item label="Phone Number">
                            <Input placeholder="input placeholder" />
                        </Form.Item>
                        <Form.Item label="Email Address">
                            <Input placeholder="input placeholder" />
                        </Form.Item>
                    </div>
                </div>
            </Flex>
        </Form>
    )
}

export default AddBranchForm
