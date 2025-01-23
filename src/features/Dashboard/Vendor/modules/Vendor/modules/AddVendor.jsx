import React, { useEffect, useState } from 'react'
import { Form, Input, Select, Button, Card, Divider, Flex, Image, message, DatePicker } from 'antd'
import { FileUploaderRegular } from '@uploadcare/react-uploader'
import '@uploadcare/react-uploader/core.css'
import { useNavigate, useParams } from 'react-router-dom'

import { LeftOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import { useDashboardStore } from '../../../../../../store/dashboardSlice'
import { fetchCategories } from '../../../../Category/apis'
import { fetchVendorById, registerVendor, updateVendor } from '../../../apis'
import { useVendorStore } from '../../../store'

const { TextArea } = Input
const { Option } = Select

const AddVendorForm = () => {
    const navigate = useNavigate()
    const params = useParams()
    const [form] = Form.useForm()
    const [selfieImage, setSelfieImage] = useState('')
    const [documentImage, setDocumentImage] = useState('')
    const [dob, setDob] = useState('')

    const { categories, setCategories } = useDashboardStore()
    const { vendorProfile, setVendorProfile } = useVendorStore()

    useEffect(() => {
        if (params?.id) {
            fetchVendorById(params?.id, setVendorProfile)
        }
        fetchCategories(setCategories)
    }, [params?.id])

    useEffect(() => {
        if (vendorProfile) {
            form.setFieldsValue({
                ...vendorProfile,
                line1: vendorProfile?.address?.line1,
                line2: vendorProfile?.address?.line2,
                city: vendorProfile?.address?.city,
                state: vendorProfile?.address?.state,
                country: vendorProfile?.address?.country,
                postalCode: vendorProfile?.address?.postalCode
            })
            setDob(vendorProfile?.dob)
        }
    }, [vendorProfile])

    const onFinish = async (values) => {
        if (params?.id) {
            updateVendor(params?.id, { ...values, dob, selfieImage, documentImage })
                .then(() => {
                    message.success('Vendor updated successfully')
                    fetchVendorById(params?.id, setVendorProfile)
                })
                .catch((err) => {
                    message.error('Error in updating vendor')
                })
        } else {
            registerVendor({ ...values, dob, selfieImage, documentImage })
                .then(() => {
                    message.success('Vendor added successfully')
                    form.resetFields()
                    setDob('')
                    navigate('/vendorlist')
                })
                .catch((err) => {
                    message.error('Error adding vendor')
                })
        }
    }

    return (
        <>
            <Button
                onClick={() => navigate('/vendorlist')}
                icon={<LeftOutlined />}
                className="mb-4">
                {' '}
                Back
            </Button>
            <Card
                className="w-full mx-auto bg-white border-[#d9d9d9]"
                title={`${params?.id ? 'Edit' : 'Register'} Vendor`}
                bodyStyle={{ padding: 0 }}>
                <Form
                    layout="vertical"
                    form={form}
                    onFinish={onFinish}
                    initialValues={{
                        ...vendorProfile
                    }}>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(4, 1fr)',
                            gap: 16,
                            padding: 16
                        }}>
                        <Form.Item
                            label="First Name"
                            name="firstName"
                            rules={[{ required: true, message: 'Please input the first name!' }]}>
                            <Input placeholder="Enter First Name" />
                        </Form.Item>
                        <Form.Item
                            label="Middle Name"
                            name="fullName">
                            <Input placeholder="Enter Middle Name" />
                        </Form.Item>
                        <Form.Item
                            label="Last Name"
                            name="lastName"
                            rules={[{ required: true, message: 'Please input the last name!' }]}>
                            <Input placeholder="Enter Last name" />
                        </Form.Item>
                        <Form.Item
                            label="Email"
                            name="email"
                            rules={[
                                { required: true, message: 'Please input the email!' },
                                { type: 'email', message: 'Please enter a valid email!' }
                            ]}>
                            <Input placeholder="Enter Email" />
                        </Form.Item>
                        <Form.Item
                            label="Phone Number"
                            name="phoneNumber"
                            rules={[{ required: true, message: 'Please input the email!' }]}>
                            <Input placeholder="Enter Phone Number" />
                        </Form.Item>

                        <>
                            <Form.Item
                                label="Password"
                                name="password"
                                rules={[{ required: true, message: 'Please input the password!' }]}>
                                <Input.Password placeholder="******" />
                            </Form.Item>
                        </>

                        <Form.Item
                            label="Service Category"
                            name="serviceCategory"
                            rules={[{ required: true, message: 'Please select ' }]}>
                            <Select
                                options={categories
                                    ?.filter((item) => item?.type === 'service')
                                    .map((item) => ({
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
                            label="Date of Birth"
                            // name="dob"
                            rules={[{ required: true, message: 'DOB is required' }]}>
                            <DatePicker
                                style={{ width: '100%' }}
                                value={dayjs(form.getFieldValue('dob')) || null}
                                onChange={(date) => form.setFieldsValue({ dob: date })}
                            />
                        </Form.Item>
                    </div>
                    <Divider />
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(4, 1fr)',
                            gap: 16,
                            padding: 16
                        }}>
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
                            label="Address line 1"
                            name="line1"
                            rules={[{ required: true, message: 'Please input the purpose!' }]}>
                            <TextArea
                                rows={2}
                                placeholder="Enter Address line 1"
                            />
                        </Form.Item>

                        <Form.Item
                            label="Address line 2"
                            name="line2">
                            <TextArea
                                rows={2}
                                placeholder="Enter Address line 2"
                            />
                        </Form.Item>

                        <Form.Item
                            label="Purpose"
                            name="purpose"
                            rules={[{ required: true, message: 'Please input the purpose!' }]}>
                            <TextArea
                                rows={2}
                                placeholder="Enter Purpose"
                            />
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
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: 16,
                            padding: 16
                        }}>
                        <Flex gap={16}>
                            <Image
                                src={vendorProfile?.selfieImage || selfieImage}
                                style={{
                                    width: 100,
                                    height: 100
                                }}
                            />
                            <Flex
                                vertical
                                gap={3}>
                                <span>Profile Image</span>
                                <FileUploaderRegular
                                    sourceList="local, url, camera, dropbox"
                                    classNameUploader="uc-light"
                                    pubkey="d1a5ecdeac2e16be4704"
                                    removeCopyright
                                    multiple={false}
                                    onFileUploadSuccess={(fileInfo) => setSelfieImage(fileInfo.cdnUrl)}
                                />
                            </Flex>
                        </Flex>
                        <Flex gap={20}>
                            <div
                                style={{
                                    overflow: 'hidden',
                                    borderRadius: 4
                                }}>
                                <Image
                                    src={vendorProfile?.documentImage || documentImage}
                                    style={{
                                        width: 250,
                                        height: 100,
                                        borderRadius: 4,
                                        objectFit: 'cover',
                                        border: 'none'
                                    }}
                                />
                            </div>
                            <Flex
                                vertical
                                gap={8}>
                                <Form.Item
                                    label="Document Type"
                                    name="documentType"
                                    rules={[{ required: true, message: 'Please select ' }]}>
                                    <Select
                                        options={[
                                            { value: 'aadhar', label: 'Aadhar' },
                                            { value: 'pan', label: 'PAN' },
                                            { value: 'passport', label: 'Passport' }
                                        ]}
                                    />
                                </Form.Item>
                                <FileUploaderRegular
                                    sourceList="local, url, camera, dropbox"
                                    classNameUploader="uc-light"
                                    pubkey="d1a5ecdeac2e16be4704"
                                    removeCopyright
                                    multiple={false}
                                    onFileUploadSuccess={(fileInfo) => setDocumentImage(fileInfo.cdnUrl)}
                                />
                            </Flex>
                        </Flex>
                    </div>
                    <Button
                        type="primary"
                        htmlType="submit"
                        className="ml-4 mb-4">
                        {params?.id ? 'Update KYC' : 'Add Vendor KYC'}
                    </Button>
                </Form>
            </Card>
        </>
    )
}

export default AddVendorForm
