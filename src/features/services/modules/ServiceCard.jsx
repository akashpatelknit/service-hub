import React from 'react'
import { Card, Tag, List, Typography, Collapse } from 'antd'
import { EnvironmentOutlined, CheckCircleOutlined } from '@ant-design/icons'

const { Title, Text } = Typography

const ServiceRequestCard = () => {
    const service = {
        serviceCategory: 'Home Appliances',
        serviceSubCategory: 'AC Repair',
        serviceChildrenCategory: 'AC Gas Refill',
        vendorId: '678d28aac7a03663d951b45b',
        address: {
            line1: '123 Main Street',
            city: 'New York',
            state: 'NY',
            country: 'USA',
            pincode: '10001'
        },
        radius: 10,
        faqs: [
            {
                question: 'What is included in the service?',
                answer: 'The service includes a complete AC inspection and repair.'
            },
            {
                question: 'Do you provide a warranty?',
                answer: 'Yes, a 3-month service warranty is provided.'
            }
        ],
        brands: [{ name: 'LG' }, { name: 'Samsung' }, { name: 'Daikin' }],
        note: 'Additional charges may apply for spare parts replacement.',
        whatIncluded: ['AC gas refill', 'Cooling efficiency check', 'Cleaning of filters']
    }
    return (
        <Card title={service.serviceChildrenCategory}>
            {/* Service Category & Vendor */}
            <div className="mb-4">
                <Title
                    level={4}
                    className="text-gray-800">
                    {service.serviceCategory}
                </Title>
                <Text className="text-gray-500">{service.serviceSubCategory}</Text>
            </div>

            {/* Address */}
            <div className="mb-4 flex items-center space-x-2">
                <EnvironmentOutlined className="text-blue-500" />
                <Text>
                    {service.address.line1}, {service.address.city}, {service.address.state}, {service.address.country} - {service.address.pincode}
                </Text>
            </div>

            {/* Brands */}
            <div className="mb-4">
                <Title
                    level={5}
                    className="text-gray-800">
                    Brands
                </Title>
                <div className="flex space-x-2">
                    {service.brands.map((brand, index) => (
                        <Tag
                            key={index}
                            color="blue">
                            {brand.name}
                        </Tag>
                    ))}
                </div>
            </div>

            {/* FAQs */}
            <div className="mb-4">
                <Title
                    level={5}
                    className="text-gray-800">
                    FAQs
                </Title>

                <List
                    dataSource={service.faqs}
                    renderItem={(item) => (
                        <List.Item>
                            <Text strong>{item.question}</Text>
                            <br />
                            <Text>{item.answer}</Text>
                        </List.Item>
                    )}
                />
            </div>

            {/* Included Services */}
            <div>
                <Title
                    level={5}
                    className="text-gray-800">
                    What's Included
                </Title>
                <List
                    dataSource={service.whatIncluded}
                    renderItem={(item) => (
                        <List.Item>
                            <CheckCircleOutlined className="text-green-500 mr-2" />
                            <Text>{item}</Text>
                        </List.Item>
                    )}
                />
            </div>

            {/* Additional Note */}
            {service.note && (
                <div className="mt-4 p-3 bg-gray-100 rounded-lg">
                    <Text strong>Note: </Text>
                    <Text>{service.note}</Text>
                </div>
            )}
        </Card>
    )
}

export default ServiceRequestCard
