import React, { useEffect, useState } from 'react'
import { Form, Input, Select, Button, Card, Divider, Flex, Image, message, DatePicker } from 'antd'

import { useNavigate, useParams } from 'react-router-dom'

import { LeftOutlined } from '@ant-design/icons'

import { useDashboardStore } from '../../../../../../store/index'
import { fetchCategories } from '../../../../Category/apis'
import { fetchKycsById, sendKyc, updateKyc } from '../../../apis'
import { useVendorStore } from '../../../store'
import dayjs from 'dayjs'
import ImageUploader from '../../../../../../components/UploadImage'
import { useGlobalStore } from '../../../../../../store/store'
const { TextArea } = Input
const { Option } = Select

const AddKYC = ({ formType }) => {
    const navigate = useNavigate()
    const params = useParams()
    const [form] = Form.useForm()
    const [selfieImage, setSelfieImage] = useState('')
    const [documentImage, setDocumentImage] = useState('')
    const { categories, setCategories, setSearchedVendors } = useDashboardStore()
    const { searchVendors } = useGlobalStore()

    console.log('searchVendors', searchVendors)

    const [dob, setDob] = useState('')
    const { kycProfile, setKycProfile, selectedVendorForAddKyc } = useVendorStore()

    useEffect(() => {
        if (params?.id) {
            fetchKycsById(params?.id, setKycProfile)
        }
        fetchCategories(setCategories)
    }, [])

    useEffect(() => {
        if (kycProfile?._id) {
            form.setFieldsValue({
                ...kycProfile,
                line1: kycProfile?.address?.line1,
                line2: kycProfile?.address?.line2,
                city: kycProfile?.address?.city,
                state: kycProfile?.address?.state,
                country: kycProfile?.address?.country,
                postalCode: kycProfile?.address?.postalCode,
                addressType: kycProfile?.address?.addressType
            })
            setDob(kycProfile?.dob)
            setDocumentImage(kycProfile?.documentImage)
            setSelfieImage(kycProfile?.selfieImage)
        } else if (selectedVendorForAddKyc) {
            form.setFieldsValue({
                ...selectedVendorForAddKyc,
                vendor: selectedVendorForAddKyc?._id,
                line1: selectedVendorForAddKyc?.address?.line1,
                line2: selectedVendorForAddKyc?.address?.line2,
                city: selectedVendorForAddKyc?.address?.city,
                state: selectedVendorForAddKyc?.address?.state,
                country: selectedVendorForAddKyc?.address?.country,
                postalCode: selectedVendorForAddKyc?.address?.postalCode,
                addressType: selectedVendorForAddKyc?.address?.addressType
            })
            setDob(selectedVendorForAddKyc?.dob)
            setDocumentImage(selectedVendorForAddKyc?.documentImage)
            setSelfieImage(selectedVendorForAddKyc?.selfieImage)
        }
    }, [kycProfile, selectedVendorForAddKyc])

    const onFinish = (values) => {
        if (!dob || !selfieImage || !documentImage) {
            message.error('Please fill all the fields')
            return
        }
        if (params?.id) {
            updateKyc(params?.id, { ...values, dob, selfieImage, documentImage })
                .then((res) => {
                    message.success('KYC updated successfully')
                    fetchKycsById(params?.id, setKycProfile)
                })
                .catch((err) => {
                    message.error('Error updating kyc')
                })
        } else {
            sendKyc({ ...values, dob, selfieImage, documentImage })
                .then((res) => {
                    message.success('Vendor added successfully')
                })
                .catch((err) => {
                    message.error('Error submitting kyc form')
                })
        }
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
                title={`${params?.id ? 'Edit' : 'Add'} Vendor KYC`}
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
                            label="Vendor"
                            name="vendor"
                            rules={[{ required: true, message: 'Please select a vendor!' }]}>
                            <Select
                                options={searchVendors}
                                showSearch
                                placeholder="Select Vendor"
                                disabled={selectedVendorForAddKyc?._id}
                            />
                        </Form.Item>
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
                                onChange={(date) => {
                                    setDob(date)
                                    form.setFieldsValue({ dob: date })
                                }}
                            />
                        </Form.Item>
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
                                placeholder="Select"
                            />
                        </Form.Item>
                        <Form.Item
                            label="Document Image"
                            rules={[{ required: true, message: 'DOB is required' }]}>
                            <ImageUploader
                                imageUrl={documentImage}
                                setImageUrl={setDocumentImage}
                            />
                        </Form.Item>
                        <Form.Item
                            label="Profile Image"
                            rules={[{ required: true, message: 'DOB is required' }]}>
                            <ImageUploader
                                imageUrl={selfieImage}
                                setImageUrl={setSelfieImage}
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
                            label="Address Type"
                            name="addressType"
                            rules={[{ required: true, message: 'Please select ' }]}>
                            <Select placeholder="Select Address Type">
                                <Option value="residential">Residential</Option>
                                <Option value="commercial">Commercial</Option>
                                <Option value="both">Both</Option>
                            </Select>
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

                        <Divider />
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

export default AddKYC
