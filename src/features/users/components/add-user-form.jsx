import { Flex, Form, Input, Select } from 'antd'
import { useState } from 'react'

const AddUserForm = ({ data }) => {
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
                    <p className="text-lg font-medium ">Personal Details</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 w-full mt-3">
                        <Form.Item
                            label="First Name"
                            name="name"
                            rules={[
                                {
                                    required: true,
                                    message: 'Please input your name!'
                                }
                            ]}>
                            <Input placeholder="First Name" />
                        </Form.Item>
                        <Form.Item
                            label="Last Name"
                            name="name"
                            rules={[
                                {
                                    required: true,
                                    message: 'Please input your name!'
                                }
                            ]}>
                            <Input placeholder="Last Name" />
                        </Form.Item>
                        <Form.Item
                            label="Enroll No."
                            name="enrollNo"
                            rules={[
                                {
                                    required: true,
                                    message: 'Please input your enroll number!'
                                }
                            ]}>
                            <Input placeholder="Enroll No." />
                        </Form.Item>
                        <Form.Item
                            label="Employee Code"
                            name="employeeCode"
                            rules={[
                                {
                                    required: true,
                                    message: 'Please input your employee code!'
                                }
                            ]}>
                            <Input placeholder="Employee Code" />
                        </Form.Item>
                        <Form.Item
                            label="Phone No."
                            name="phone">
                            <Input placeholder="Phone No." />
                        </Form.Item>
                        <Form.Item
                            label="Email"
                            name="email">
                            <Input placeholder="Email" />
                        </Form.Item>
                        <Form.Item
                            label="Govt UID"
                            name="uid">
                            <Input placeholder="Govt UID" />
                        </Form.Item>
                        <Form.Item label="Address">
                            <Input placeholder="input placeholder" />
                        </Form.Item>
                    </div>
                </div>
                <div>
                    <p className="text-lg font-medium ">Company Details</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 md:gap-3 w-full mt-3">
                        <Form.Item
                            label="Company Name"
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
                            label="Branch Name"
                            rules={[
                                {
                                    required: true,
                                    message: ''
                                }
                            ]}>
                            <Select
                                placeholder="Select Branch"
                                className="w-full">
                                <Select.Option value="demo">Demo</Select.Option>
                            </Select>
                        </Form.Item>
                    </div>
                </div>
                <div>
                    <p className="text-lg font-medium ">Employee Details</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 md:gap-3 w-full mt-3">
                        <Form.Item
                            label="Department Name"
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
                            label="Designation Name"
                            rules={[
                                {
                                    required: true,
                                    message: 'Please input your designation name!'
                                }
                            ]}>
                            <Select
                                placeholder="Select Branch"
                                className="w-full">
                                <Select.Option value="demo">Demo</Select.Option>
                            </Select>
                        </Form.Item>
                    </div>
                </div>
            </Flex>
        </Form>
    )
}

export default AddUserForm
