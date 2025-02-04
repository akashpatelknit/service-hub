import React, { useState } from 'react'
import { Form, Input, InputNumber, DatePicker, Select, Button, message, Card, Flex, Tag } from 'antd'
import dayjs from 'dayjs'
import ModalTable from './ModalTable'
import { createCoupon, fetchAllCoupons } from '../apis'
import { useCouponStore } from '../store'
import { useNavigate } from 'react-router-dom'

const { Option } = Select

const CouponForm = () => {
    const [form] = Form.useForm()
    const navigation = useNavigate()
    const [modalVisible, setModalVisible] = useState(false)
    const [selectedItems, setSelectedItems] = useState([])
    const [couponType, setCouponType] = useState('Product')
    const [loading, setLoading] = useState(false)
    const { setCoupons } = useCouponStore()

    const handleTypeChange = (value) => {
        setCouponType(value)
        setSelectedItems([])
    }

    const onFinish = async (values) => {
        setLoading(true)
        const formattedValues = {
            ...values,
            expiryDate: values.expiryDate.toISOString(),
            applicableItems: selectedItems.map((item) => item._id)
        }
        await createCoupon(formattedValues)
        form.resetFields()
        await fetchAllCoupons(setCoupons)
        navigation('/coupons')
        setLoading(false)
    }

    return (
        <Card
            title="Add Coupon"
            style={{ width: '100%' }}>
            <Form
                form={form}
                onFinish={onFinish}
                layout="vertical"
                initialValues={{
                    discountType: 'percentage',
                    discountValue: 0,
                    minPurchase: 0,
                    maxDiscount: null,
                    expiryDate: null,
                    usageLimit: 1,
                    appliesTo: 'Product'
                }}>
                {/* Coupon Code */}
                <div className="grid grid-cols-4 gap-4">
                    <Form.Item
                        label="Coupon Code"
                        name="code"
                        rules={[{ required: true, message: 'Coupon code is required' }]}>
                        <Input placeholder="Enter coupon code" />
                    </Form.Item>

                    {/* Discount Type */}
                    <Form.Item
                        label="Discount Type"
                        name="discountType"
                        rules={[{ required: true, message: 'Select a discount type' }]}>
                        <Select>
                            <Option value="percentage">Percentage</Option>
                            <Option value="fixed">Fixed Amount</Option>
                        </Select>
                    </Form.Item>

                    {/* Discount Value */}
                    <Form.Item
                        label="Discount Value"
                        name="discountValue"
                        rules={[{ required: true, message: 'Enter discount value' }]}>
                        <InputNumber
                            min={1}
                            style={{ width: '100%' }}
                        />
                    </Form.Item>

                    <Form.Item
                        name="appliesTo"
                        label="Applies To"
                        rules={[{ required: true }]}>
                        <Select onChange={handleTypeChange}>
                            <Option value="Product">Product</Option>
                            <Option value="Service">Service</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item
                        label="Select Items"
                        rules={[{ required: selectedItems.length === 0 }]}>
                        <Flex gap={8}>
                            <Button
                                type="dashed"
                                onClick={() => setModalVisible(true)}>
                                Select {couponType === 'Product' ? 'Products' : 'Services'}
                            </Button>
                            {selectedItems.length > 0 && <Button color="blue">{selectedItems.length}</Button>}
                        </Flex>
                    </Form.Item>

                    {/* Minimum Purchase */}
                    <Form.Item
                        label="Minimum Purchase (₹)"
                        name="minPurchase"
                        rules={[{ required: true, message: 'Enter minimum purchase value' }]}>
                        <InputNumber
                            min={0}
                            style={{ width: '100%' }}
                        />
                    </Form.Item>

                    {/* Maximum Discount (Optional) */}
                    <Form.Item
                        label="Max Discount (₹)"
                        name="maxDiscount">
                        <InputNumber
                            min={0}
                            style={{ width: '100%' }}
                        />
                    </Form.Item>

                    {/* Expiry Date */}
                    <Form.Item
                        label="Expiry Date"
                        name="expiryDate"
                        rules={[{ required: true, message: 'Select expiry date' }]}>
                        <DatePicker
                            style={{ width: '100%' }}
                            disabledDate={(d) => d && d < dayjs()}
                        />
                    </Form.Item>

                    {/* Usage Limit */}
                    <Form.Item
                        label="Usage Limit"
                        name="usageLimit"
                        rules={[{ required: true, message: 'Enter usage limit' }]}>
                        <InputNumber
                            min={1}
                            style={{ width: '100%' }}
                        />
                    </Form.Item>
                </div>

                {/* Submit Button */}
                <Button
                    type="primary"
                    loading={loading}
                    htmlType="submit">
                    Create Coupon
                </Button>
                {modalVisible && (
                    <ModalTable
                        modalVisible={modalVisible}
                        setModalVisible={setModalVisible}
                        columns={[]}
                        couponType={couponType}
                        setSelectedItems={setSelectedItems}
                        selectedItems={selectedItems}
                    />
                )}
            </Form>
        </Card>
    )
}

export default CouponForm
