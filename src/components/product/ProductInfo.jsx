import React, { useState, useEffect } from 'react';
import {
  Card,
  Avatar,
  Typography,
  Button,
  Tag,
  Row,
  Col,
  Tabs,
  Table,
  Timeline,
  Progress,
  Statistic,
  Badge,
  Tooltip,
  Modal,
  Rate,
  Descriptions,
  Alert,
  List,
  Divider,
  Empty,
  Switch,
  message,
  Image,
  Carousel,
  InputNumber,
  Breadcrumb,
} from 'antd';
import {
  ArrowLeftOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  ShoppingCartOutlined,
  HeartOutlined,
  ShareAltOutlined,
  StarOutlined,
  TagOutlined,
  DollarOutlined,
  InboxOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  HomeOutlined,
  AppstoreOutlined,
  BarChartOutlined,
  UserOutlined,
  CalendarOutlined,
  CopyOutlined,
  GiftOutlined,
} from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';
import { useProductById } from '@/hooks/queries/useProductQueries';

const { Title, Text, Paragraph } = Typography;
const { TabPane } = Tabs;

const ProductDetailsPage = ({ productId, onBack }) => {
  const params = useParams();
  const navigate = useNavigate();
  // const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const { data: product, isLoading } = useProductById(params.id);

  console.log('product', product);
  // Mock detailed p  roduct data based on your schema
  const mockProductDetails = {
    _id: '64a7b8c9d1e2f3g4h5i6j7k8',
    name: 'Samsung Galaxy S24 Ultra',
    description:
      'The Samsung Galaxy S24 Ultra represents the pinnacle of smartphone technology, featuring an advanced camera system, powerful processor, and premium design. Perfect for professionals and tech enthusiasts who demand the best.',
    shortDescription: 'Premium flagship smartphone with advanced camera system and S Pen functionality.',
    price: 124999,
    discountPrice: 109999,
    discountPercentage: 12,
    category: {
      _id: 'cat1',
      name: 'Smartphones',
      slug: 'smartphones',
    },
    inventoryCount: 150,
    stock: 45,
    sku: 'SGS24U-256-BLK',
    isDeleted: false,
    isActive: true,
    status: 'inStock',
    publishStatus: 'published',
    visibility: 'public',
    manufacturer: {
      name: 'Samsung Electronics',
      brand: 'Samsung',
      generalDescription:
        'Leading global technology company specializing in consumer electronics, semiconductors, and telecommunications equipment.',
      generalShortDescription: 'Global leader in smartphone technology and innovation.',
    },
    productImages: [
      {
        url: 'https://images.samsung.com/is/image/samsung/p6pim/in/2401/gallery/in-galaxy-s24-s928-sm-s928bzkqins-thumb-539573186',
      },
      {
        url: 'https://images.samsung.com/is/image/samsung/p6pim/in/2401/gallery/in-galaxy-s24-s928-sm-s928bzkqins-thumb-539573187',
      },
      {
        url: 'https://images.samsung.com/is/image/samsung/p6pim/in/2401/gallery/in-galaxy-s24-s928-sm-s928bzkqins-thumb-539573188',
      },
      {
        url: 'https://images.samsung.com/is/image/samsung/p6pim/in/2401/gallery/in-galaxy-s24-s928-sm-s928bzkqins-thumb-539573189',
      },
      {
        url: 'https://images.samsung.com/is/image/samsung/p6pim/in/2401/gallery/in-galaxy-s24-s928-sm-s928bzkqins-thumb-539573189',
      },
    ],
    images: [
      {
        url: 'https://images.samsung.com/is/image/samsung/p6pim/in/2401/gallery/in-galaxy-s24-s928-sm-s928bzkqins-thumb-539573186',
      },
      {
        url: 'https://images.samsung.com/is/image/samsung/p6pim/in/2401/gallery/in-galaxy-s24-s928-sm-s928bzkqins-thumb-539573187',
      },
    ],
    keywords: ['smartphone', 'samsung', 'galaxy', 's24', 'ultra', 'premium', 'camera', 's-pen', '5G'],
    totalRatings: 1247,
    averageRating: 4.6,
    totalSold: 892,
    ratings: [
      {
        _id: 'rating1',
        user: { name: 'Priya Sharma', avatar: null },
        rating: 5,
        comment: 'Excellent phone with amazing camera quality. The S Pen functionality is a game changer!',
        date: '2024-08-01',
      },
      {
        _id: 'rating2',
        user: { name: 'Amit Patel', avatar: null },
        rating: 4,
        comment: 'Great performance and build quality. Battery life could be better.',
        date: '2024-07-28',
      },
      {
        _id: 'rating3',
        user: { name: 'Sneha Reddy', avatar: null },
        rating: 5,
        comment: 'Best smartphone I have ever used. Worth every penny!',
        date: '2024-07-25',
      },
    ],
    specifications: {
      display: '6.8" Dynamic AMOLED 2X, 120Hz',
      processor: 'Snapdragon 8 Gen 3',
      storage: '256GB UFS 4.0',
      ram: '12GB LPDDR5X',
      camera: '200MP + 50MP + 10MP + 12MP',
      battery: '5000mAh with 45W fast charging',
      os: 'Android 14 with One UI 6.1',
      connectivity: '5G, Wi-Fi 7, Bluetooth 5.3',
      dimensions: '162.3 x 79.0 x 8.6 mm',
      weight: '232g',
    },
    variants: [
      { storage: '256GB', price: 124999, discountPrice: 109999, stock: 45 },
      { storage: '512GB', price: 134999, discountPrice: 119999, stock: 23 },
      { storage: '1TB', price: 154999, discountPrice: 139999, stock: 12 },
    ],
    features: [
      'S Pen functionality with Air Actions',
      '200MP AI-enhanced camera system',
      'Galaxy AI features',
      '120Hz Dynamic AMOLED display',
      'IP68 water resistance',
      'Wireless charging and reverse charging',
      'Knox security platform',
      'DeX desktop experience',
    ],
    createdAt: '2024-01-15T08:00:00Z',
    updatedAt: '2024-08-09T14:30:00Z',
  };

  // useEffect(() => {
  //   // Simulate API call
  //   setLoading(true);
  //   setTimeout(() => {
  //     setProduct(mockProductDetails);
  //     setLoading(false);
  //   }, 1000);
  // }, [productId]);

  if (isLoading || !product) {
    return <div>Loading...</div>;
  }

  const getStatusColor = (status) => {
    const colors = {
      inStock: 'success',
      outOfStock: 'error',
      discontinued: 'default',
    };
    return colors[status] || 'default';
  };

  const getStatusIcon = (status) => {
    const icons = {
      inStock: <CheckCircleOutlined className="text-green-600" />,
      outOfStock: <CloseCircleOutlined className="text-red-600" />,
      discontinued: <ExclamationCircleOutlined className="text-gray-600" />,
    };
    return icons[status] || <ExclamationCircleOutlined />;
  };

  const getPublishStatusColor = (status) => {
    const colors = {
      published: 'success',
      draft: 'warning',
      archived: 'default',
    };
    return colors[status] || 'default';
  };

  const reviewColumns = [
    {
      title: 'Customer',
      dataIndex: 'user',
      key: 'user',
      render: (user) => (
        <div className="flex items-center gap-2">
          <Avatar icon={<UserOutlined />}>{user.name[0]}</Avatar>
          <Text>{user.name}</Text>
        </div>
      ),
    },
    {
      title: 'Rating',
      dataIndex: 'rating',
      key: 'rating',
      render: (rating) => <Rate disabled defaultValue={rating} />,
    },
    {
      title: 'Review',
      dataIndex: 'comment',
      key: 'comment',
      ellipsis: true,
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
      render: (date) => new Date(date).toLocaleDateString(),
    },
  ];

  return (
    <div className="w-full min-h-screen bg-gray-50 p-6">
      {/* Breadcrumb */}
      <Breadcrumb className="mb-4">
        <Breadcrumb.Item>
          <HomeOutlined />
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <span className="cursor-pointer text-blue-600 hover:underline" onClick={onBack}>
            Products
          </span>
        </Breadcrumb.Item>
        <Breadcrumb.Item>{product.category?.name}</Breadcrumb.Item>
        <Breadcrumb.Item>{product.name}</Breadcrumb.Item>
      </Breadcrumb>

      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)} className="flex items-center">
          Back to Products
        </Button>
        <Title level={3} className="!mb-0 !text-[#1976D2]">
          Product Details
        </Title>
      </div>

      {/* Product Header Section */}
      <Row gutter={[24, 24]} className="mb-6">
        <Col xs={24} md={12} lg={10}>
          {/* Product Images */}
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '12px' }}>
            <div className="text-center">
              {product.productImages && product.productImages.length > 0 ? (
                <>
                  <Image
                    width="100%"
                    height={400}
                    src={product.productImages[selectedImage]?.url}
                    alt={product.name}
                    className="rounded-lg object-cover"
                    style={{ objectFit: 'contain' }}
                  />
                  {product.productImages.length > 1 && (
                    <div className="flex gap-2 mt-4 justify-center">
                      {product.productImages.map((img, index) => (
                        <div
                          key={index}
                          className={`cursor-pointer border-2 rounded-lg p-1 ${
                            selectedImage === index ? 'border-blue-500' : 'border-gray-300'
                          }`}
                          onClick={() => setSelectedImage(index)}
                        >
                          <Image
                            width={60}
                            height={60}
                            src={img.url}
                            alt={`${product.name} ${index + 1}`}
                            className="rounded object-cover"
                            preview={false}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="w-full h-400 bg-gray-200 rounded-lg flex items-center justify-center">
                  <InboxOutlined className="text-6xl text-gray-400" />
                </div>
              )}
            </div>
          </Card>
        </Col>

        <Col xs={24} md={12} lg={14}>
          {/* Product Information */}
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '12px' }}>
            <div className="space-y-4">
              {/* Product Name and Status */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Title level={2} className="!mb-0">
                    {product.name}
                  </Title>
                  {product.isActive && <Badge status="success" text="Active" />}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Tag color={getPublishStatusColor(product.publishStatus)}>{product.publishStatus.toUpperCase()}</Tag>
                  <Tag color={getStatusColor(product.status)} icon={getStatusIcon(product.status)}>
                    {product.status.toUpperCase()}
                  </Tag>
                  <Tag color={product.visibility === 'public' ? 'blue' : 'orange'}>
                    {product.visibility.toUpperCase()}
                  </Tag>
                </div>
              </div>

              {/* Product Description */}
              <div>
                <Paragraph className="text-gray-600">{product.shortDescription}</Paragraph>
              </div>

              {/* Pricing */}
              <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg">
                <div className="flex items-center gap-4 mb-2">
                  {product.discountPrice ? (
                    <>
                      <Title level={3} className="!mb-0 text-green-600">
                        ₹{product.discountPrice.toLocaleString()}
                      </Title>
                      <Text delete className="text-gray-500 text-lg">
                        ₹{product.price.toLocaleString()}
                      </Text>
                      <Tag color="red" className="ml-2">
                        {product.discountPercentage}% OFF
                      </Tag>
                    </>
                  ) : (
                    <Title level={3} className="!mb-0 text-blue-600">
                      ₹{product.price.toLocaleString()}
                    </Title>
                  )}
                </div>
                {product.discountPrice && (
                  <Text className="text-green-600 font-medium">
                    You save ₹{(product.price - product.discountPrice).toLocaleString()}!
                  </Text>
                )}
              </div>

              {/* Stock and Inventory */}
              <Row gutter={[16, 16]}>
                <Col span={8}>
                  <Statistic
                    title="In Stock"
                    value={product.stock}
                    prefix={<InboxOutlined className="text-blue-500" />}
                    valueStyle={{ color: product.stock > 10 ? '#52c41a' : '#faad14' }}
                  />
                </Col>
                <Col span={8}>
                  <Statistic
                    title="Total Sold"
                    value={product.totalSold}
                    prefix={<BarChartOutlined className="text-green-500" />}
                  />
                </Col>
                <Col span={8}>
                  <Statistic
                    title="SKU"
                    value={product.sku}
                    prefix={<TagOutlined className="text-purple-500" />}
                    formatter={() => (
                      <Tooltip title="Click to copy">
                        <Text copyable className="font-mono text-sm cursor-pointer">
                          {product.sku}
                        </Text>
                      </Tooltip>
                    )}
                  />
                </Col>
              </Row>

              {/* Rating */}
              <div className="flex items-center gap-4">
                <Rate disabled defaultValue={product.averageRating} allowHalf />
                <Text className="text-lg font-medium">{product.averageRating}/5</Text>
                <Text className="text-gray-500">({product.totalRatings} reviews)</Text>
              </div>

              {/* Manufacturer */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <Text className="font-medium block mb-1">Brand: {product.manufacturer.brand}</Text>
                <Text className="text-gray-600 text-sm">{product.manufacturer.generalShortDescription}</Text>
              </div>

              {/* Keywords */}
              {product.keywords && product.keywords.length > 0 && (
                <div>
                  <Text className="font-medium block mb-2">Keywords:</Text>
                  <div className="flex flex-wrap gap-1">
                    {product.keywords.map((keyword, index) => (
                      <Tag key={index} color="blue" className="mb-1">
                        {keyword}
                      </Tag>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-4 border-t">
                <Button type="primary" size="large" icon={<EditOutlined />}>
                  Edit Product
                </Button>
                <Button size="large" icon={<EyeOutlined />}>
                  Preview
                </Button>
                <Button size="large" icon={<ShareAltOutlined />}>
                  Share
                </Button>
                <Button size="large" icon={<CopyOutlined />}>
                  Duplicate
                </Button>
                {product.isActive ? (
                  <Button size="large" icon={<CloseCircleOutlined />} danger>
                    Deactivate
                  </Button>
                ) : (
                  <Button size="large" icon={<CheckCircleOutlined />} className="text-green-600">
                    Activate
                  </Button>
                )}
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Detailed Information Tabs */}
      <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '12px' }}>
        <Tabs activeKey={activeTab} onChange={setActiveTab} size="large">
          {/* Product Details Tab */}
          <TabPane tab="Product Details" key="details">
            <Row gutter={[24, 24]}>
              <Col xs={24} lg={12}>
                <Card title="Product Information" size="small" style={{ borderRadius: '8px' }} className="mb-4">
                  <Descriptions column={1} size="small">
                    <Descriptions.Item label="Product ID">{product._id}</Descriptions.Item>
                    <Descriptions.Item label="Category">{product.category?.name}</Descriptions.Item>
                    <Descriptions.Item label="SKU">{product.sku}</Descriptions.Item>
                    <Descriptions.Item label="Brand">{product.manufacturer?.brand}</Descriptions.Item>
                    <Descriptions.Item label="Manufacturer">{product.manufacturer?.name}</Descriptions.Item>
                    <Descriptions.Item label="Status">
                      <Tag color={getStatusColor(product.status)}>{product.status.toUpperCase()}</Tag>
                    </Descriptions.Item>
                    <Descriptions.Item label="Visibility">
                      <Tag color={product.visibility === 'public' ? 'blue' : 'orange'}>
                        {product.visibility.toUpperCase()}
                      </Tag>
                    </Descriptions.Item>
                    <Descriptions.Item label="Created">
                      {new Date(product.createdAt).toLocaleDateString()}
                    </Descriptions.Item>
                    <Descriptions.Item label="Last Updated">
                      {new Date(product.updatedAt).toLocaleDateString()}
                    </Descriptions.Item>
                  </Descriptions>
                </Card>

                <Card title="Description" size="small" style={{ borderRadius: '8px' }}>
                  <Paragraph>{product.description}</Paragraph>

                  {product.manufacturer?.generalDescription && (
                    <>
                      <Divider />
                      <Title level={5}>About {product.manufacturer.brand}</Title>
                      <Paragraph>{product.manufacturer.generalDescription}</Paragraph>
                    </>
                  )}
                </Card>
              </Col>

              <Col xs={24} lg={12}>
                <Card title="Features" size="small" style={{ borderRadius: '8px' }} className="mb-4">
                  {product.features ? (
                    <List
                      dataSource={product.features}
                      renderItem={(feature) => (
                        <List.Item>
                          <div className="flex items-center gap-2">
                            <CheckCircleOutlined className="text-green-600" />
                            <Text>{feature}</Text>
                          </div>
                        </List.Item>
                      )}
                    />
                  ) : (
                    <Empty description="No features listed" />
                  )}
                </Card>

                {product.specifications && (
                  <Card title="Specifications" size="small" style={{ borderRadius: '8px' }}>
                    <Descriptions column={1} size="small">
                      {Object.entries(product.specifications).map(([key, value]) => (
                        <Descriptions.Item key={key} label={key.charAt(0).toUpperCase() + key.slice(1)}>
                          {value}
                        </Descriptions.Item>
                      ))}
                    </Descriptions>
                  </Card>
                )}
              </Col>
            </Row>
          </TabPane>

          {/* Inventory Tab */}
          <TabPane tab="Inventory & Variants" key="inventory">
            <Row gutter={[24, 24]}>
              <Col xs={24} lg={12}>
                <Card title="Stock Information" size="small" style={{ borderRadius: '8px' }} className="mb-4">
                  <Row gutter={[16, 16]}>
                    <Col span={12}>
                      <Statistic
                        title="Current Stock"
                        value={product.stock}
                        suffix="units"
                        valueStyle={{
                          color: product.stock > 10 ? '#52c41a' : product.stock > 0 ? '#faad14' : '#ff4d4f',
                        }}
                      />
                    </Col>
                    <Col span={12}>
                      <Statistic title="Total Inventory" value={product.inventoryCount} suffix="units" />
                    </Col>
                    <Col span={12}>
                      <Statistic
                        title="Units Sold"
                        value={product.totalSold}
                        suffix="units"
                        valueStyle={{ color: '#52c41a' }}
                      />
                    </Col>
                    <Col span={12}>
                      <Statistic
                        title="Stock Status"
                        value={product.status}
                        formatter={() => (
                          <Tag color={getStatusColor(product.status)}>{product.status.toUpperCase()}</Tag>
                        )}
                      />
                    </Col>
                  </Row>
                </Card>

                <Alert
                  message={`Stock Level: ${product.stock <= 10 ? 'Low' : 'Good'}`}
                  description={
                    product.stock <= 10
                      ? 'Stock is running low. Consider restocking soon.'
                      : 'Stock levels are healthy.'
                  }
                  type={product.stock <= 10 ? 'warning' : 'success'}
                  showIcon
                />
              </Col>

              <Col xs={24} lg={12}>
                {product.variants && (
                  <Card title="Product Variants" size="small" style={{ borderRadius: '8px' }}>
                    {product.variants.map((variant, index) => (
                      <Card key={index} size="small" className="mb-3">
                        <div className="flex justify-between items-center">
                          <div>
                            <Text className="font-medium">{variant.storage}</Text>
                            <div className="flex items-center gap-2 mt-1">
                              {variant.discountPrice ? (
                                <>
                                  <Text className="text-green-600 font-semibold">
                                    ₹{variant.discountPrice.toLocaleString()}
                                  </Text>
                                  <Text delete className="text-gray-500">
                                    ₹{variant.price.toLocaleString()}
                                  </Text>
                                </>
                              ) : (
                                <Text className="font-semibold">₹{variant.price.toLocaleString()}</Text>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <Text
                              className={`font-medium ${
                                variant.stock > 10
                                  ? 'text-green-600'
                                  : variant.stock > 0
                                    ? 'text-orange-600'
                                    : 'text-red-600'
                              }`}
                            >
                              {variant.stock} in stock
                            </Text>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </Card>
                )}
              </Col>
            </Row>
          </TabPane>

          {/* Reviews Tab */}
          <TabPane tab={`Reviews (${product.totalRatings})`} key="reviews">
            <Row gutter={[24, 24]}>
              <Col xs={24} lg={8}>
                <Card title="Rating Overview" size="small" style={{ borderRadius: '8px' }}>
                  <div className="text-center space-y-4">
                    <div>
                      <Title level={2} className="!mb-1">
                        {product.averageRating}
                      </Title>
                      <Rate disabled defaultValue={product.averageRating} allowHalf />
                      <Text className="block text-gray-600">Based on {product.totalRatings} reviews</Text>
                    </div>

                    <div className="space-y-2">
                      {[5, 4, 3, 2, 1].map((star) => (
                        <div key={star} className="flex items-center gap-2">
                          <Text className="w-8">{star}★</Text>
                          <Progress
                            percent={Math.random() * 100} // Replace with actual data
                            size="small"
                            showInfo={false}
                          />
                          <Text className="w-8 text-right">
                            {Math.floor(Math.random() * 100)} {/* Replace with actual count */}
                          </Text>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </Col>

              <Col xs={24} lg={16}>
                <Card title="Customer Reviews" size="small" style={{ borderRadius: '8px' }}>
                  <Table
                    columns={reviewColumns}
                    dataSource={product.ratings}
                    rowKey="_id"
                    pagination={{ pageSize: 5 }}
                  />
                </Card>
              </Col>
            </Row>
          </TabPane>

          {/* Analytics Tab */}
          <TabPane tab="Analytics" key="analytics">
            <Row gutter={[24, 24]}>
              <Col xs={24} lg={12}>
                <Card title="Performance Metrics" size="small" style={{ borderRadius: '8px' }} className="mb-4">
                  <Row gutter={[16, 16]}>
                    <Col span={12}>
                      <Statistic
                        title="Total Revenue"
                        value={product.totalSold * (product.discountPrice || product.price)}
                        prefix="₹"
                        precision={0}
                        valueStyle={{ color: '#52c41a' }}
                      />
                    </Col>
                    <Col span={12}>
                      <Statistic
                        title="Conversion Rate"
                        value={((product.totalSold / (product.totalSold * 3)) * 100).toFixed(1)}
                        suffix="%"
                        valueStyle={{ color: '#1890ff' }}
                      />
                    </Col>
                    <Col span={12}>
                      <Statistic
                        title="Average Order Value"
                        value={product.discountPrice || product.price}
                        prefix="₹"
                        precision={0}
                      />
                    </Col>
                    <Col span={12}>
                      <Statistic
                        title="Customer Satisfaction"
                        value={(product.averageRating * 20).toFixed(0)}
                        suffix="%"
                        valueStyle={{ color: '#722ed1' }}
                      />
                    </Col>
                  </Row>
                </Card>

                <Alert
                  message="Product Performance"
                  description={`This product has sold ${product.totalSold} units with an average rating of ${product.averageRating} stars, indicating ${product.averageRating >= 4 ? 'excellent' : product.averageRating >= 3 ? 'good' : 'average'} customer satisfaction.`}
                  type={product.averageRating >= 4 ? 'success' : product.averageRating >= 3 ? 'info' : 'warning'}
                  showIcon
                />
              </Col>

              <Col xs={24} lg={12}>
                <Card title="Activity Timeline" size="small" style={{ borderRadius: '8px' }}>
                  <Timeline>
                    <Timeline.Item dot={<AppstoreOutlined className="text-blue-600" />} color="blue">
                      <div>
                        <Text className="font-medium">Product Created</Text>
                        <br />
                        <Text className="text-gray-500 text-sm">
                          {new Date(product.createdAt).toLocaleDateString()}
                        </Text>
                      </div>
                    </Timeline.Item>

                    <Timeline.Item dot={<CheckCircleOutlined className="text-green-600" />} color="green">
                      <div>
                        <Text className="font-medium">Product Published</Text>
                        <br />
                        <Text className="text-gray-500 text-sm">Status changed to {product.publishStatus}</Text>
                      </div>
                    </Timeline.Item>

                    <Timeline.Item dot={<BarChartOutlined className="text-purple-600" />} color="purple">
                      <div>
                        <Text className="font-medium">Sales Milestone</Text>
                        <br />
                        <Text className="text-gray-500 text-sm">Reached {product.totalSold} units sold</Text>
                      </div>
                    </Timeline.Item>

                    <Timeline.Item dot={<StarOutlined className="text-yellow-600" />} color="orange">
                      <div>
                        <Text className="font-medium">Customer Reviews</Text>
                        <br />
                        <Text className="text-gray-500 text-sm">
                          {product.totalRatings} reviews with {product.averageRating} avg rating
                        </Text>
                      </div>
                    </Timeline.Item>

                    <Timeline.Item dot={<EditOutlined className="text-blue-600" />} color="blue">
                      <div>
                        <Text className="font-medium">Last Updated</Text>
                        <br />
                        <Text className="text-gray-500 text-sm">
                          {new Date(product.updatedAt).toLocaleDateString()}
                        </Text>
                      </div>
                    </Timeline.Item>
                  </Timeline>
                </Card>
              </Col>
            </Row>
          </TabPane>

          {/* Settings Tab */}
          <TabPane tab="Settings" key="settings">
            <Row gutter={[24, 24]}>
              <Col xs={24} lg={12}>
                <Card title="Product Status" size="small" style={{ borderRadius: '8px' }} className="mb-4">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <Text>Product Active</Text>
                      <Switch
                        checked={product.isActive}
                        checkedChildren="Active"
                        unCheckedChildren="Inactive"
                        onChange={(checked) => message.info(`Product ${checked ? 'activated' : 'deactivated'}`)}
                      />
                    </div>

                    <div className="flex justify-between items-center">
                      <Text>Public Visibility</Text>
                      <Switch
                        checked={product.visibility === 'public'}
                        checkedChildren="Public"
                        unCheckedChildren="Private"
                        onChange={(checked) =>
                          message.info(`Product visibility set to ${checked ? 'public' : 'private'}`)
                        }
                      />
                    </div>

                    <div className="flex justify-between items-center">
                      <Text>Published Status</Text>
                      <Tag color={getPublishStatusColor(product.publishStatus)}>
                        {product.publishStatus.toUpperCase()}
                      </Tag>
                    </div>

                    <div className="flex justify-between items-center">
                      <Text>Stock Status</Text>
                      <Tag color={getStatusColor(product.status)} icon={getStatusIcon(product.status)}>
                        {product.status.toUpperCase()}
                      </Tag>
                    </div>
                  </div>
                </Card>

                <Card title="Danger Zone" size="small" style={{ borderRadius: '8px' }}>
                  <div className="space-y-3">
                    <Alert
                      message="Careful! These actions cannot be undone."
                      type="warning"
                      showIcon
                      className="mb-3"
                    />

                    <div className="space-y-2">
                      <Button danger block onClick={() => message.warning('Archive functionality not implemented')}>
                        Archive Product
                      </Button>
                      <Button
                        danger
                        type="primary"
                        block
                        onClick={() => message.error('Delete functionality not implemented')}
                        icon={<DeleteOutlined />}
                      >
                        Delete Product
                      </Button>
                    </div>
                  </div>
                </Card>
              </Col>

              <Col xs={24} lg={12}>
                <Card title="SEO & Marketing" size="small" style={{ borderRadius: '8px' }} className="mb-4">
                  <div className="space-y-3">
                    <div>
                      <Text className="font-medium block mb-2">Keywords ({product.keywords?.length || 0})</Text>
                      <div className="flex flex-wrap gap-1">
                        {product.keywords?.map((keyword, index) => (
                          <Tag key={index} color="blue" closable>
                            {keyword}
                          </Tag>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Text className="font-medium block mb-1">Short Description</Text>
                      <Text className="text-gray-600 text-sm">{product.shortDescription}</Text>
                    </div>

                    <div>
                      <Text className="font-medium block mb-1">Category</Text>
                      <Tag color="blue">{product.category?.name}</Tag>
                    </div>
                  </div>
                </Card>

                <Card title="Quick Actions" size="small" style={{ borderRadius: '8px' }}>
                  <div className="space-y-2">
                    <Button block icon={<EditOutlined />} onClick={() => message.info('Edit product functionality')}>
                      Edit Product Details
                    </Button>
                    <Button
                      block
                      icon={<CopyOutlined />}
                      onClick={() => message.info('Duplicate product functionality')}
                    >
                      Duplicate Product
                    </Button>
                    <Button
                      block
                      icon={<ShareAltOutlined />}
                      onClick={() => message.info('Share product functionality')}
                    >
                      Share Product Link
                    </Button>
                    <Button block icon={<BarChartOutlined />} onClick={() => setActiveTab('analytics')}>
                      View Analytics
                    </Button>
                    <Button
                      block
                      icon={<GiftOutlined />}
                      onClick={() => message.info('Create promotion functionality')}
                    >
                      Create Promotion
                    </Button>
                  </div>
                </Card>
              </Col>
            </Row>
          </TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default ProductDetailsPage;
