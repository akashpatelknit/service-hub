import { useState } from 'react';
import {
  Card,
  Avatar,
  Typography,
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
  Rate,
  Descriptions,
  Alert,
  List,
  Divider,
  Empty,
  Image,
} from 'antd';
import {
  EditOutlined,
  StarOutlined,
  TagOutlined,
  InboxOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  AppstoreOutlined,
  BarChartOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { useParams } from 'react-router-dom';
import { useProductById } from '@/hooks/queries/useProductQueries';
import BackButton from '@/components/common/BackButton';
import dayjs from 'dayjs';

const { Title, Text, Paragraph } = Typography;
const { TabPane } = Tabs;

const ProductDetailsPage = () => {
  const params = useParams();
  const [activeTab, setActiveTab] = useState('details');
  const [selectedImage, setSelectedImage] = useState(0);

  const { data: product, isLoading } = useProductById(params.id);

  if (isLoading || !product) {
    return <div>Loading...</div>;
  }

  const getStatusColor = (status) => {
    const colors = {
      inStock: 'success',
      outOfStock: 'error',
      discontinued: 'default',
      featured: 'purple',
    };
    return colors[status] || 'default';
  };

  const getStatusIcon = (status) => {
    const icons = {
      inStock: <CheckCircleOutlined className="text-green-600" />,
      outOfStock: <CloseCircleOutlined className="text-red-600" />,
      discontinued: <ExclamationCircleOutlined className="text-gray-600" />,
      featured: <StarOutlined className="text-purple-600" />,
    };
    return icons[status] || <ExclamationCircleOutlined />;
  };

  const getPublishStatusColor = (status) => {
    const colors = {
      published: 'success',
      draft: 'warning',
      archived: 'default',
      isFeatured: 'purple',
    };
    return colors[status] || 'default';
  };

  const reviewColumns = [
    {
      title: 'Customer',
      dataIndex: 'user',
      key: 'user',
      render: (_, record) => (
        <div className="flex items-center gap-2">
          <Text>{record?.userId?.name}</Text>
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
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (createdAt) => `${dayjs(createdAt).format('DD MMM, YYYY')}`,
    },
  ];

  return (
    <div className="space-y-4">
      <BackButton />

      <Row gutter={[24, 24]} className="mb-6">
        <Col xs={24} md={12} lg={10}>
          {/* Product Images */}
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '12px' }}>
            <div className="text-center">
              {product.productImages && product.productImages.length > 0 ? (
                <>
                  <Image
                    width="100%"
                    height={350}
                    src={product.productImages[selectedImage]}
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
                            src={img}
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
                <Text className="text-gray-500">{product.description}</Text>
                <div className="flex flex-wrap gap-2 mt-2">
                  <Tag color={getPublishStatusColor(product.publishStatus)}>{product.publishStatus.toUpperCase()}</Tag>
                  <Tag color={getStatusColor(product.status)} icon={getStatusIcon(product.status)}>
                    {product.status.toUpperCase()}
                  </Tag>
                  <Tag color={getStatusColor('featured')} icon={getStatusIcon('featured')}>
                    {product.isFeatured ? 'FEATURED' : 'REGULAR'}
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
                <Text className="font-medium block mb-1">Brand: {product?.manufacturer?.brand}</Text>
                <Text className="text-gray-600 text-sm">{product?.manufacturer?.generalShortDescription}</Text>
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
            </div>
          </Card>
        </Col>
      </Row>

      {/* Detailed Information Tabs */}
      <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '12px' }}>
        <Tabs activeKey={activeTab} onChange={setActiveTab} size="large">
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
                    size="small"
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
          {/* <TabPane tab="Settings" key="settings">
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
          </TabPane> */}
        </Tabs>
      </Card>
    </div>
  );
};

export default ProductDetailsPage;
