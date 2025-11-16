import React, { useEffect, useState } from 'react';
import {
  Card,
  Row,
  Col,
  Descriptions,
  Tag,
  Button,
  Image,
  Timeline,
  Divider,
  Space,
  Modal,
  Input,
  Select,
  message,
  Tabs,
  Badge,
  Typography,
  Avatar,
  Alert,
  Tooltip,
  Empty,
  Spin,
  Flex,
} from 'antd';
import {
  UserOutlined,
  PhoneOutlined,
  MailOutlined,
  HomeOutlined,
  FileTextOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  EyeOutlined,
  EditOutlined,
  DollarOutlined,
  CalendarOutlined,
  ArrowLeftOutlined,
} from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';
import { useKYCById } from '../../../../../../hooks/queries/useKycQueries';
import { useApproveKYC } from '@/hooks/mutations/useKycMutations';
import dayjs from 'dayjs';

const { Text, Title } = Typography;
const { TextArea } = Input;
const { Option } = Select;

const KYCAdminView = () => {
  const params = useParams();
  const navigate = useNavigate();
  const [kycData, setKycData] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [actionType, setActionType] = useState('');
  const [formData, setFormData] = useState({
    status: actionType === 'approve' ? 'approved' : actionType === 'reject' ? 'rejected' : '',
    reason: '',
    comments: '',
  });

  const { data, isLoading } = useKYCById(params?.id);
  const approveKycMutation = useApproveKYC();

  useEffect(() => {
    if (data) {
      setKycData(data.kyc);
    }
  }, [data]);

  useEffect(() => {
    if (actionType === 'approve') {
      setFormData((prev) => ({ ...prev, status: 'approved' }));
    } else if (actionType === 'reject') {
      setFormData((prev) => ({ ...prev, status: 'rejected' }));
    } else {
      setFormData((prev) => ({ ...prev, status: '' }));
    }
  }, [actionType]);

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
        <div style={{ marginTop: '16px' }}>Loading KYC data...</div>
      </div>
    );
  }

  // Show error message if no data is available
  if (!kycData) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Empty description="No KYC data found" />
      </div>
    );
  }

  const getStatusColor = (status) => {
    const colors = {
      incomplete: 'orange',
      pending: 'blue',
      approved: 'green',
      rejected: 'red',
      expired: 'gray',
      under_review: 'purple',
    };
    return colors[status] || 'default';
  };

  const getRiskColor = (level) => {
    const colors = {
      low: 'green',
      medium: 'orange',
      high: 'red',
    };
    return colors[level] || 'default';
  };

  const handleAction = (type) => {
    setActionType(type);
    setModalVisible(true);
  };

  const handleSubmitAction = async () => {
    if (formData.status === 'rejected' && !formData?.reason) {
      message.error('Reason is required');
      return;
    }
    try {
      const result = await approveKycMutation.mutateAsync({
        kycId: kycData?._id,
        status: formData.status,
        comments: formData.comments,
        reason: formData.reason,
      });

      message.success(`KYC ${actionType} successfully!`);
      setModalVisible(false);
      setFormData({ status: '', reason: '', comments: '' });
    } catch (error) {
      console.log(error);
      message.error(error?.response?.data?.message);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const personalInfoItems = [
    {
      key: 'name',
      label: 'Full Name',
      children: `${kycData?.firstName} ${kycData?.middleName ? kycData?.middleName + ' ' : ''}${kycData?.lastName}`,
      span: 2,
    },
    {
      key: 'email',
      label: 'Email',
      children: (
        <Space>
          <MailOutlined />
          {kycData.email}
        </Space>
      ),
    },
    {
      key: 'phone',
      label: 'Phone Number',
      children: (
        <Space>
          <PhoneOutlined />
          {kycData.phoneNumber}
        </Space>
      ),
    },
    {
      key: 'dob',
      label: 'Date of Birth',
      children: (
        <Space>
          <CalendarOutlined />
          {dayjs(kycData.dob).format('DD MMMM, YYYY')}
        </Space>
      ),
    },
    {
      key: 'occupation',
      label: 'Occupation',
      children: kycData.occupation,
    },
    {
      key: 'purpose',
      label: 'Purpose',
      children: kycData.purpose,
      span: 3,
    },
  ];

  const renderAddresses = () => {
    const address = kycData?.address;
    if (!kycData || !address) {
      return <Empty message="No addresses available" type="info" showIcon />;
    }
    return (
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card
            size="small"
            title={
              <Space>
                <HomeOutlined />
                {address.addressType.charAt(0).toUpperCase() + address.addressType.slice(1)} Address
              </Space>
            }
          >
            <Descriptions column={1} size="small">
              <Descriptions.Item label="Address">
                {address.line1}
                {address.line2 && (
                  <>
                    <br />
                    {address.line2}
                  </>
                )}
              </Descriptions.Item>
              <Descriptions.Item label="City">{address.city}</Descriptions.Item>
              <Descriptions.Item label="State">{address.state}</Descriptions.Item>
              <Descriptions.Item label="Country">{address.country}</Descriptions.Item>
              <Descriptions.Item label="Pincode">{address.postalCode}</Descriptions.Item>
              {address.landmark && <Descriptions.Item label="Landmark">{address.landmark}</Descriptions.Item>}
            </Descriptions>
          </Card>
        </Col>
      </Row>
    );
  };

  const renderDocument = (doc, title) => (
    <Card
      title={
        <Space>
          <FileTextOutlined />
          {title}
          {doc.isVerified && <CheckCircleOutlined style={{ color: '#52c41a' }} />}
        </Space>
      }
      extra={<Tag color={doc.isVerified ? 'green' : 'orange'}>{doc.isVerified ? 'Verified' : 'Pending'}</Tag>}
    >
      <Descriptions column={1} size="small">
        <Descriptions.Item label="Type">{doc.type.replace('_', ' ').toUpperCase()}</Descriptions.Item>
        <Descriptions.Item label="Number">{doc.number}</Descriptions.Item>
        {doc.verifiedAt && <Descriptions.Item label="Verified At">{formatDate(doc.verifiedAt)}</Descriptions.Item>}
      </Descriptions>

      <Divider />

      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Text strong>Front Image:</Text>
          <div style={{ marginTop: 8 }}>
            <Image
              width="100%"
              height={150}
              src={doc.frontImage}
              style={{ objectFit: 'cover' }}
              placeholder={<div style={{ height: 150, background: '#f0f0f0' }} />}
            />
          </div>
        </Col>
        {doc.backImage && (
          <Col xs={24} md={12}>
            <Text strong>Back Image:</Text>
            <div style={{ marginTop: 8 }}>
              <Image
                width="100%"
                height={150}
                src={doc.backImage}
                style={{ objectFit: 'cover' }}
                placeholder={<div style={{ height: 150, background: '#f0f0f0' }} />}
              />
            </div>
          </Col>
        )}
      </Row>
    </Card>
  );

  const renderVerificationHistory = () => (
    <Timeline>
      {kycData.verificationHistory.map((item, index) => (
        <Timeline.Item
          key={index}
          color={getStatusColor(item.status)}
          dot={
            item.status === 'approved' ? (
              <CheckCircleOutlined />
            ) : item.status === 'rejected' ? (
              <CloseCircleOutlined />
            ) : (
              <ExclamationCircleOutlined />
            )
          }
        >
          <div>
            <Space>
              <Tag color={getStatusColor(item.status)}>{item.status.toUpperCase()}</Tag>
              <Text type="secondary">{formatDate(item.reviewedAt)}</Text>
            </Space>
            <div style={{ marginTop: 4 }}>
              <Text strong>Reason:</Text> {item.reason}
            </div>
            {item.comments && (
              <div style={{ marginTop: 4 }}>
                <Text strong>Comments:</Text> {item.comments}
              </div>
            )}
          </div>
        </Timeline.Item>
      ))}
    </Timeline>
  );

  const tabItems = [
    {
      key: '1',
      label: 'Personal Information',
      children: (
        <Card>
          <Descriptions title="Personal Details" bordered column={{ xs: 1, sm: 2, lg: 3 }} items={personalInfoItems} />
        </Card>
      ),
    },
    {
      key: '2',
      label: 'Addresses',
      children: <Card title="Address Information">{renderAddresses()}</Card>,
    },
    {
      key: '3',
      label: 'Documents',
      children: (
        <div>
          <Row gutter={[16, 16]}>
            <Col xs={24} xl={12}>
              {renderDocument(kycData.primaryDocument, 'Primary Document')}
            </Col>
            {kycData.secondaryDocument && (
              <Col xs={24} xl={12}>
                {renderDocument(kycData.secondaryDocument, 'Secondary Document')}
              </Col>
            )}
          </Row>

          <Divider />

          <Card title="Selfie Verification">
            <Row justify="center">
              <Col>
                <Image
                  width={200}
                  height={200}
                  src={kycData.selfieImage}
                  style={{ borderRadius: '50%', objectFit: 'cover' }}
                />
              </Col>
            </Row>
          </Card>
        </div>
      ),
    },
    {
      key: '4',
      label: 'Verification History',
      children: <Card title="KYC Status Timeline">{renderVerificationHistory()}</Card>,
    },
  ];

  return (
    <div style={{ margin: '0 auto' }}>
      <Flex justify="space-between">
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)} className="flex items-center">
          Go Back
        </Button>
        <Space>
          {kycData.kycStatus === 'pending' || kycData.kycStatus === 'under_review' ? (
            <>
              <Button type="primary" icon={<CheckCircleOutlined />} onClick={() => handleAction('approve')}>
                Approve
              </Button>
              <Button danger icon={<CloseCircleOutlined />} onClick={() => handleAction('reject')}>
                Reject
              </Button>
            </>
          ) : (
            <Button icon={<EditOutlined />} onClick={() => handleAction('update')}>
              Update Status
            </Button>
          )}
          <Button icon={<EyeOutlined />} onClick={() => navigate(`/vendor/${kycData.vendor._id}`)}>
            View Full Profile
          </Button>
        </Space>
      </Flex>

      <Card style={{ marginBottom: 16, marginTop: 16 }}>
        <Row justify="space-between" align="middle">
          <Col>
            <Space size="large">
              <Avatar size={64} icon={<UserOutlined />} src={kycData?.selfieImage} />
              <div>
                <Title level={3} style={{ margin: 0 }}>
                  {`${kycData.firstName} ${kycData.lastName}`}
                </Title>
                <Text type="secondary">{kycData.email}</Text>
                <div style={{ marginTop: 8 }}>
                  <Space>
                    <Tag
                      color={getStatusColor(kycData.kycStatus)}
                      icon={
                        kycData.kycStatus === 'approved' ? (
                          <CheckCircleOutlined />
                        ) : kycData.kycStatus === 'rejected' ? (
                          <CloseCircleOutlined />
                        ) : (
                          <ExclamationCircleOutlined />
                        )
                      }
                    >
                      {kycData.kycStatus.toUpperCase()}
                    </Tag>
                    <Tag color={getRiskColor(kycData.riskLevel)}>
                      Risk: {kycData.riskLevel.toUpperCase()} ({kycData.riskScore})
                    </Tag>
                  </Space>
                </div>
              </div>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* Summary Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <CheckCircleOutlined style={{ fontSize: 24, color: '#52c41a' }} />
              <div style={{ marginTop: 8 }}>
                <Text strong>KYC Status</Text>
                <div>
                  <Tag color={getStatusColor(kycData.kycStatus)}>{kycData.kycStatus.toUpperCase()}</Tag>
                </div>
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <DollarOutlined style={{ fontSize: 24, color: '#1890ff' }} />
              <div style={{ marginTop: 8 }}>
                <Text strong>Payment</Text>
                <div>
                  <Tag color={kycData.isKYCPaymentVerified ? 'green' : 'red'}>₹{kycData.kycAmount}</Tag>
                </div>
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <CalendarOutlined style={{ fontSize: 24, color: '#722ed1' }} />
              <div style={{ marginTop: 8 }}>
                <Text strong>Submitted</Text>
                <div>
                  <Text type="secondary">{new Date(kycData.submittedAt).toLocaleDateString()}</Text>
                </div>
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <ExclamationCircleOutlined
                style={{
                  fontSize: 24,
                  color:
                    getRiskColor(kycData.riskLevel) === 'green'
                      ? '#52c41a'
                      : getRiskColor(kycData.riskLevel) === 'orange'
                        ? '#fa8c16'
                        : '#f5222d',
                }}
              />
              <div style={{ marginTop: 8 }}>
                <Text strong>Risk Level</Text>
                <div>
                  <Tag color={getRiskColor(kycData.riskLevel)}>{kycData.riskLevel.toUpperCase()}</Tag>
                </div>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Main Content */}
      <Card>
        <Tabs defaultActiveKey="1" items={tabItems} />
      </Card>

      <Modal
        title={`${actionType.charAt(0).toUpperCase() + actionType.slice(1)} KYC`}
        open={modalVisible}
        onOk={handleSubmitAction}
        onCancel={() => setModalVisible(false)}
        width={500}
        styles={{
          body: { padding: '0px 0px', border: '1px solid #f0f0f0' },
          header: { padding: '10px 16px', fontSize: '18px', fontWeight: 'bold' },
          footer: { display: 'flex', justifyContent: 'flex-end', padding: '10px 16px' },
        }}
      >
        <Space direction="vertical" style={{ width: '100%' }} className="p-4">
          <div>
            <Text strong>Status:</Text>
            <Select
              style={{ width: '100%', marginTop: 4 }}
              placeholder="Select status"
              value={formData?.status}
              onChange={(value) => setFormData({ ...formData, status: value })}
              options={[
                {
                  label: 'Approved',
                  value: 'approved',
                },
                {
                  label: 'Rejected',
                  value: 'rejected',
                },
                {
                  label: 'Pending',
                  value: 'pending',
                },
              ]}
            />
          </div>
          <div>
            <Text strong>
              Reason{' '}
              <span className={actionType === 'reject' ? 'text-red-500' : ''}>{actionType === 'reject' && '*'}</span>
            </Text>
            <Input
              style={{ marginTop: 4 }}
              placeholder="Enter reason for this action"
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
            />
          </div>
          <div>
            <Text strong>Comments:</Text>
            <TextArea
              style={{ marginTop: 4 }}
              rows={4}
              placeholder="Add any additional comments..."
              value={formData.comments}
              onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
            />
          </div>
        </Space>
      </Modal>
    </div>
  );
};

export default KYCAdminView;
