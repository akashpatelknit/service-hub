import React, { useEffect, useState } from 'react';
import {
  Card,
  Tag,
  Image,
  Collapse,
  Descriptions,
  Badge,
  Typography,
  Button,
  Rate,
  Divider,
  Space,
  Tooltip,
  Avatar,
  Timeline,
  List,
  Carousel,
  Tabs,
} from 'antd';
import {
  DollarOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  StarOutlined,
  TagOutlined,
  UserOutlined,
  EditOutlined,
  EyeOutlined,
  QuestionCircleOutlined,
  BulbOutlined,
  ToolOutlined,
  ShopOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons';
import { useServiceTemplateById } from '../../hooks/queries/useServiceTemplate';

const { Title, Text, Paragraph } = Typography;
const { Panel } = Collapse;
const { TabPane } = Tabs;
import { useParams } from 'react-router-dom';

const ServiceTemplateDetails = () => {
  const { id: serviceTemplateId } = useParams();
  const { data } = useServiceTemplateById(serviceTemplateId);

  useEffect(() => {
    if (data) {
      setServiceTemplate(data);
    }
  }, [data]);

  // Sample data based on your schema
  const [serviceTemplate, setServiceTemplate] = useState({
    _id: '64f8a1b2c3d4e5f6a7b8c9d0',
    title: 'Professional House Cleaning Service',
    slug: 'professional-house-cleaning-service',
    description:
      'Comprehensive house cleaning service that includes deep cleaning of all rooms, sanitization, and organization. Our professional cleaners use eco-friendly products and advanced equipment to ensure your home is spotless and healthy.',
    shortDescription: 'Complete house cleaning service with eco-friendly products and professional staff.',

    category: {
      _id: 'cat1',
      name: 'Home Services',
      slug: 'home-services',
    },
    subCategory: {
      _id: 'subcat1',
      name: 'Cleaning Services',
      slug: 'cleaning-services',
    },
    childCategory: {
      _id: 'childcat1',
      name: 'House Cleaning',
      slug: 'house-cleaning',
    },

    images: [
      {
        url: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800',
        publicId: 'cleaning_1',
        alt: 'Professional house cleaning',
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=800',
        publicId: 'cleaning_2',
        alt: 'Cleaning supplies',
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800',
        publicId: 'cleaning_3',
        alt: 'Clean living room',
        isPrimary: false,
      },
    ],

    features: [
      {
        name: 'Deep Cleaning',
        description: 'Thorough cleaning of all surfaces, corners, and hard-to-reach areas',
        icon: '🧽',
      },
      {
        name: 'Eco-Friendly Products',
        description: 'Safe, non-toxic cleaning products that are environmentally friendly',
        icon: '🌿',
      },
      {
        name: 'Professional Equipment',
        description: 'Industrial-grade vacuum cleaners and cleaning tools',
        icon: '🛠️',
      },
      {
        name: 'Sanitization',
        description: 'Complete sanitization of bathrooms, kitchen, and high-touch surfaces',
        icon: '🦠',
      },
    ],

    vendors: [
      {
        _id: 'vendor1',
        name: 'CleanPro Services',
        rating: 4.8,
        completedJobs: 1250,
      },
      {
        _id: 'vendor2',
        name: 'Sparkling Homes',
        rating: 4.6,
        completedJobs: 890,
      },
    ],

    defaultIncluded: [
      'Cleaning all rooms (living room, bedrooms, kitchen, bathrooms)',
      'Dusting furniture and surfaces',
      'Vacuuming carpets and mopping floors',
      'Cleaning windows from inside',
      'Sanitizing bathrooms and kitchen',
      'Taking out trash',
      'Basic organization',
    ],

    defaultExcluded: [
      'Exterior window cleaning',
      'Deep carpet shampooing',
      'Oven deep cleaning',
      'Refrigerator deep cleaning',
      'Laundry services',
      'Pet waste cleanup',
    ],

    requirements: [
      'Access to electricity and water',
      'Clear pathways for cleaning equipment',
      'Secure any valuable or fragile items',
      'Provide parking space for service vehicle',
      'Home should be accessible during scheduled time',
    ],

    supportedBrands: [
      {
        name: 'Dyson',
        logo: 'https://via.placeholder.com/50x30/0066CC/FFFFFF?text=Dyson',
        isActive: true,
      },
      {
        name: 'Karcher',
        logo: 'https://via.placeholder.com/50x30/FFD700/000000?text=Karcher',
        isActive: true,
      },
      {
        name: 'Bissell',
        logo: 'https://via.placeholder.com/50x30/FF6B35/FFFFFF?text=Bissell',
        isActive: true,
      },
    ],

    pricingGuidelines: {
      basePrice: 1500,
      maxPrice: 3500,
      currency: 'INR',
      priceType: 'fixed',
    },

    estimatedDuration: {
      min: 120,
      max: 240,
      unit: 'minutes',
    },

    commonFaqs: [
      {
        question: 'How long does the cleaning service take?',
        answer: 'Typically 2-4 hours depending on the size of your home and level of cleaning required.',
        order: 1,
      },
      {
        question: 'Do I need to provide cleaning supplies?',
        answer: 'No, our team brings all necessary cleaning supplies and equipment.',
        order: 2,
      },
      {
        question: 'Are the cleaning products safe for pets and children?',
        answer: 'Yes, we use eco-friendly, non-toxic cleaning products that are safe for your family and pets.',
        order: 3,
      },
    ],

    tags: ['house cleaning', 'deep cleaning', 'eco-friendly', 'professional', 'sanitization'],

    seo: {
      metaTitle: 'Professional House Cleaning Service | Eco-Friendly & Reliable',
      metaDescription:
        'Book professional house cleaning services with eco-friendly products. Experienced cleaners, competitive prices, and 100% satisfaction guaranteed.',
      keywords: ['house cleaning', 'professional cleaning', 'eco-friendly cleaning', 'home cleaning service'],
    },

    isActive: true,
    isDeleted: false,
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-20T14:45:00Z',
    createdBy: {
      _id: 'user1',
      name: 'Admin User',
    },
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(price);
  };

  const formatDuration = (duration) => {
    const { min, max, unit } = duration;
    if (unit === 'minutes') {
      const minHours = Math.floor(min / 60);
      const maxHours = Math.floor(max / 60);
      const minMinutes = min % 60;
      const maxMinutes = max % 60;

      if (minHours > 0 && maxHours > 0) {
        return `${minHours}h ${minMinutes}m - ${maxHours}h ${maxMinutes}m`;
      }
      return `${min}-${max} minutes`;
    }
    return `${min}-${max} ${unit}`;
  };

  const renderImageCarousel = () => (
    <Card className="mb-6" title="Service Images">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {serviceTemplate.images.map((image, index) => (
          <div key={index} className="relative">
            <Image
              src={image.url}
              alt={image.alt}
              className="w-full h-48 object-cover rounded-lg"
              preview={{
                mask: <EyeOutlined className="text-2xl" />,
              }}
            />
            {image.isPrimary && <Badge.Ribbon text="Primary" color="blue" className="absolute top-0 right-0" />}
          </div>
        ))}
      </div>
    </Card>
  );

  const renderBasicInfo = () => (
    <Card
      title={
        <div className="flex items-center justify-between">
          <Title level={5} className="mb-0">
            {serviceTemplate.title}
          </Title>
          <div className="flex gap-2">
            <Badge status={serviceTemplate.isActive ? 'success' : 'error'} />
            <Text className={serviceTemplate.isActive ? 'text-green-600' : 'text-red-600'}>
              {serviceTemplate.isActive ? 'Active' : 'Inactive'}
            </Text>
          </div>
        </div>
      }
      styles={{
        header: { padding: '16px 24px' },
      }}
      className="mb-6"
      extra={
        <Space className="ml-5">
          <Button type="primary" icon={<EditOutlined />}>
            Edit Service
          </Button>
        </Space>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Paragraph className="text-md mb-4">{serviceTemplate.description}</Paragraph>

          <Descriptions bordered column={2} className="mb-4">
            <Descriptions.Item label="Category" span={2}>
              <Space>
                <Tag color="blue">{serviceTemplate?.category?.name}</Tag>
                <Tag color="green">{serviceTemplate?.subCategory?.name}</Tag>
                {serviceTemplate?.childCategory && <Tag color="orange">{serviceTemplate?.childCategory?.name}</Tag>}
              </Space>
            </Descriptions.Item>
            <Descriptions.Item label="Price Range">
              {formatPrice(serviceTemplate.pricingGuidelines.basePrice)} -{' '}
              {formatPrice(serviceTemplate.pricingGuidelines.maxPrice)}
            </Descriptions.Item>
            <Descriptions.Item label="Duration">
              <ClockCircleOutlined className="mr-1" />
              {formatDuration(serviceTemplate.estimatedDuration)}
            </Descriptions.Item>
          </Descriptions>

          <div className="mb-4">
            <Text strong className="block mb-2">
              Tags:
            </Text>
            <Space wrap>
              {serviceTemplate.tags.map((tag, index) => (
                <Tag key={index} icon={<TagOutlined />}>
                  {tag}
                </Tag>
              ))}
            </Space>
          </div>
        </div>

        <div>
          <Card size="small" title="Quick Stats" className="mb-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <Text>Base Price:</Text>
                <Text strong className="text-green-600">
                  {formatPrice(serviceTemplate.pricingGuidelines.basePrice)}
                </Text>
              </div>
              <div className="flex justify-between">
                <Text>Price Type:</Text>
                <Tag>{serviceTemplate.pricingGuidelines.priceType}</Tag>
              </div>
              <div className="flex justify-between">
                <Text>Available Vendors:</Text>
                {/* <Text strong>{serviceTemplate?.vendors?.length}</Text> */}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Card>
  );

  const renderFeatures = () => (
    <Card
      title={
        <>
          <BulbOutlined className="mr-2" />
          Service Features
        </>
      }
      className="mb-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {serviceTemplate.features.map((feature, index) => (
          <Card size="small" key={index} className="text-center hover:shadow-md transition-shadow">
            <div className="text-3xl mb-2">{feature.icon}</div>
            <Title level={5} className="mb-2">
              {feature.name}
            </Title>
            <Text className="text-gray-600">{feature.description}</Text>
          </Card>
        ))}
      </div>
    </Card>
  );

  const renderInclusionsExclusions = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <Card
        title={
          <>
            <CheckCircleOutlined className="mr-2 text-green-600" />
            What's Included
          </>
        }
      >
        <List
          size="small"
          dataSource={serviceTemplate.defaultIncluded}
          renderItem={(item) => (
            <List.Item>
              <CheckCircleOutlined className="text-green-600 mr-2" />
              <Text>{item}</Text>
            </List.Item>
          )}
        />
      </Card>

      <Card
        title={
          <>
            <CloseCircleOutlined className="mr-2 text-red-600" />
            What's Excluded
          </>
        }
      >
        <List
          size="small"
          dataSource={serviceTemplate.defaultExcluded}
          renderItem={(item) => (
            <List.Item>
              <CloseCircleOutlined className="text-red-600 mr-2" />
              <Text>{item}</Text>
            </List.Item>
          )}
        />
      </Card>
    </div>
  );

  const renderVendors = () => (
    <Card
      title={
        <>
          <ShopOutlined className="mr-2" />
          Available Vendors
        </>
      }
      className="mb-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {serviceTemplate.vendors.map((vendor) => (
          <Card size="small" key={vendor._id} className="hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Avatar icon={<UserOutlined />} className="mr-3" />
                <div>
                  <Text strong>{vendor.name}</Text>
                  <div>
                    <Rate disabled defaultValue={vendor.rating} className="text-sm" />
                    <Text className="ml-2 text-gray-500">({vendor.rating})</Text>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <Text className="text-gray-500 block">Jobs Completed</Text>
                <Text strong className="text-blue-600">
                  {vendor.completedJobs}
                </Text>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Card>
  );

  const renderRequirements = () => (
    <Card
      title={
        <>
          <InfoCircleOutlined className="mr-2" />
          Requirements
        </>
      }
      className="mb-6"
    >
      <Timeline>
        {serviceTemplate.requirements.map((requirement, index) => (
          <Timeline.Item key={index}>
            <Text>{requirement}</Text>
          </Timeline.Item>
        ))}
      </Timeline>
    </Card>
  );

  const renderSupportedBrands = () => (
    <Card
      title={
        <>
          <ToolOutlined className="mr-2" />
          Supported Brands
        </>
      }
      className="mb-6"
    >
      <div className="flex flex-wrap gap-4">
        {serviceTemplate.supportedBrands.map((brand, index) => (
          <Tooltip key={index} title={brand.name}>
            <div
              className={`p-3 border rounded-lg ${brand.isActive ? 'border-blue-300 bg-blue-50' : 'border-gray-300 bg-gray-50'}`}
            >
              <img src={brand.logo} alt={brand.name} className="h-8" />
            </div>
          </Tooltip>
        ))}
      </div>
    </Card>
  );

  const renderFAQs = () => (
    <Card
      title={
        <>
          <QuestionCircleOutlined className="mr-2" />
          Frequently Asked Questions
        </>
      }
      className="mb-6"
    >
      <Collapse>
        {serviceTemplate.commonFaqs
          .sort((a, b) => a.order - b.order)
          .map((faq, index) => (
            <Panel header={faq.question} key={index}>
              <Text>{faq.answer}</Text>
            </Panel>
          ))}
      </Collapse>
    </Card>
  );

  const renderSEOInfo = () => (
    <Card title="SEO Information" className="mb-6">
      <Descriptions bordered column={1}>
        <Descriptions.Item label="Meta Title">{serviceTemplate.seo.metaTitle}</Descriptions.Item>
        <Descriptions.Item label="Meta Description">{serviceTemplate.seo.metaDescription}</Descriptions.Item>
        <Descriptions.Item label="Keywords">
          <Space wrap>
            {serviceTemplate.seo.keywords.map((keyword, index) => (
              <Tag key={index}>{keyword}</Tag>
            ))}
          </Space>
        </Descriptions.Item>
      </Descriptions>
    </Card>
  );

  return (
    <div className="max-w-7xl mx-auto bg-gray-50 min-h-screen">
      {renderBasicInfo()}
      <Tabs defaultActiveKey="1" className="mb-6">
        <TabPane tab="Features & Details" key="1">
          {renderFeatures()}
          {renderInclusionsExclusions()}
          {renderRequirements()}
        </TabPane>

        <TabPane tab="Vendors & Brands" key="2">
          {renderVendors()}
          {renderSupportedBrands()}
        </TabPane>

        <TabPane tab="FAQs" key="3">
          {renderFAQs()}
        </TabPane>

        <TabPane tab="SEO & Meta" key="5">
          {renderSEOInfo()}
        </TabPane>

        <TabPane tab="Images" key="4">
          {renderImageCarousel()}
        </TabPane>
      </Tabs>

      <Card size="small" className="bg-gray-100">
        <div className="flex justify-between items-center text-sm text-gray-600">
          <div>
            <Text>Created: {new Date(serviceTemplate.createdAt).toLocaleDateString()}</Text>
            <Divider type="vertical" />
            <Text>Updated: {new Date(serviceTemplate.updatedAt).toLocaleDateString()}</Text>
          </div>
          <div>
            <Text>ID: {serviceTemplate._id}</Text>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ServiceTemplateDetails;
