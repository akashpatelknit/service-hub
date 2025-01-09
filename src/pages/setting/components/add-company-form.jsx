import { Flex, Form, Input } from 'antd'
import React, { useState } from 'react'

const AddCompanyForm = () => {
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
                    <p className="text-lg font-medium ">Company Information</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 w-full mt-3">
                        <Form.Item label="Company Name">
                            <Input
                                placeholder="company name.."
                                className="w-full"
                            />
                        </Form.Item>
                        <Form.Item label="Address">
                            <Input placeholder="input placeholder" />
                        </Form.Item>
                        <Form.Item label="Email Address">
                            <Input placeholder="input placeholder" />
                        </Form.Item>
                        <Form.Item label="Phone Number">
                            <Input placeholder="input placeholder" />
                        </Form.Item>
                    </div>
                </div>
                <div>
                    <p className="text-lg font-medium ">Company Contact Details</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 md:gap-3 w-full mt-3">
                        <Form.Item label="Address">
                            <Input
                                placeholder="company name.."
                                className="w-full"
                            />
                        </Form.Item>
                        <Form.Item label="Flat No">
                            <Input placeholder="input placeholder" />
                        </Form.Item>
                        <Form.Item label="Country">
                            <Input placeholder="input placeholder" />
                        </Form.Item>
                        <Form.Item label="Phone Number">
                            <Input placeholder="input placeholder" />
                        </Form.Item>
                    </div>
                </div>
                <div>
                    <p className="text-lg font-medium ">Define Addition Heads</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 md:gap-3 w-full mt-3">
                        <Form.Item label="Head1: Basic">
                            <Input
                                placeholder="head.."
                                className="w-full"
                            />
                        </Form.Item>
                        <Form.Item label="Head2">
                            <Input
                                placeholder="head.."
                                className="w-full"
                            />
                        </Form.Item>
                        <Form.Item label="Head3">
                            <Input
                                placeholder="head.."
                                className="w-full"
                            />
                        </Form.Item>
                        <Form.Item label="Head4">
                            <Input
                                placeholder="head.."
                                className="w-full"
                            />
                        </Form.Item>
                    </div>
                </div>
                <div>
                    <p className="text-lg font-medium ">Define Deduction Heads</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 md:gap-3 w-full mt-3">
                        <Form.Item label="Head1">
                            <Input
                                placeholder="head.."
                                className="w-full"
                            />
                        </Form.Item>
                        <Form.Item label="Head2">
                            <Input
                                placeholder="head.."
                                className="w-full"
                            />
                        </Form.Item>
                        <Form.Item label="Head3">
                            <Input
                                placeholder="head.."
                                className="w-full"
                            />
                        </Form.Item>
                        <Form.Item label="Head4">
                            <Input
                                placeholder="head.."
                                className="w-full"
                            />
                        </Form.Item>
                    </div>
                </div>
            </Flex>
        </Form>
    )
}

export default AddCompanyForm
