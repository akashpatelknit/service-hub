import React, { useEffect, useState } from 'react'
import { Form, Input, Select, Button, Card, Divider, Flex, Image, message } from 'antd'

import { FileUploaderRegular } from '@uploadcare/react-uploader'
import '@uploadcare/react-uploader/core.css'
import { useNavigate, useParams } from 'react-router-dom'

import { LeftOutlined } from '@ant-design/icons'
import axios from 'axios'
import useStore from '../../../store/store'

const { TextArea } = Input
const { Option } = Select

const AddVendorForm = () => {
    const navigate = useNavigate()
    const params = useParams()
    const [form] = Form.useForm()
    const [selfieImage, setSelfieImage] = useState('')
    const [documentImage, setDocumentImage] = useState('')

    const [kycProfile, setKycProfile] = useState({})
    const { serviceCategories } = useStore()

    useEffect(() => {
        if (params?.id) {
            handleGetKycProfile()
        }
    }, [])

    useEffect(() => {
        if (kycProfile) {
            form.setFieldsValue(kycProfile)
        }
    }, [kycProfile])

    const handleGetKycProfile = () => {
        axios.get(`/vendor/vendor-kyc/${params?.id}`).then((res) => {
            console.log(res.data)
            setKycProfile(res.data)
            setSelfieImage(res.data.selfieImage)
            setDocumentImage(res.data.documentImage)
        })
    }

    const onFinish = (values) => {
        if (params?.id) {
            axios
                .post(`/vendor/vendor-kyc/update/${params?.id}`, {
                    ...values,
                    selfieImage,
                    documentImage
                })
                .then((res) => {
                    console.log('Form submitted successfully: ', res.data)
                    message.success('KYC updated successfully')
                    // Navigate or show success message
                })
                .catch((err) => {
                    console.error('Error submitting form: ', err)
                    // Show error message
                })
        } else
            axios
                .post('/vendor/sendkyc', {
                    ...values,
                    selfieImage,
                    documentImage
                })
                .then((res) => {
                    console.log('Form submitted successfully: ', res.data)
                    message.success('Vendor added successfully')
                    // Navigate or show success message
                })
                .catch((err) => {
                    console.error('Error submitting form: ', err)
                    // Show error message
                })
    }

    return (
        <>
            <Button
                onClick={() => navigate('/kyc')}
                icon={<LeftOutlined />}
                className="mb-4">
                {' '}
                Back
            </Button>
            <Card
                className="w-full mx-auto bg-white border-[#d9d9d9]"
                title="Add Vendor KYC"
                bodyStyle={{ padding: 0 }}>
                <Form
                    layout="vertical"
                    form={form}
                    onFinish={onFinish}
                    initialValues={{
                        role: 'vendor',
                        availability: 'available'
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
                            <Input
                                placeholder="Enter First Name"
                                value={kycProfile?.firstName}
                            />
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
                            <Input />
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

                        <Form.Item
                            label="Username"
                            name="username"
                            rules={[{ required: true, message: 'Please input the username!' }]}>
                            <Input placeholder="Enter Username" />
                        </Form.Item>

                        <Form.Item
                            label="Password"
                            name="password"
                            rules={[{ required: true, message: 'Please input the password!' }]}>
                            <Input.Password placeholder="******" />
                        </Form.Item>

                        <Form.Item
                            label="Availability"
                            name="availability">
                            <Select>
                                <Option value="available">Available</Option>
                                <Option value="unavailable">Unavailable</Option>
                            </Select>
                        </Form.Item>

                        <Form.Item
                            label="Service Category"
                            name="serviceCategory">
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
                            name="addressLine1"
                            rules={[{ required: true, message: 'Please input the purpose!' }]}>
                            <TextArea
                                rows={2}
                                placeholder="Enter Address line 1"
                            />
                        </Form.Item>

                        <Form.Item
                            label="Address line 2"
                            name="addressLine2">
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
                    </div>
                    <Divider />

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: 16,
                            padding: 16
                        }}>
                        <Flex gap={16}>
                            <Image
                                src={kycProfile?.selfieImage || selfieImage}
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
                            <Image
                                src={kycProfile?.documentImage || documentImage}
                                style={{
                                    width: 250,
                                    height: 100,
                                    borderRadius: 6,
                                    objectFit: 'cover',
                                    border: 'none'
                                }}
                            />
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
