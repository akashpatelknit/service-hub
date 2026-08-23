import { useState } from 'react';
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
  Typography,
  Avatar,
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
  BankOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  EyeOutlined,
  DollarOutlined,
  CalendarOutlined,
  ArrowLeftOutlined,
} from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';
import dayjs from 'dayjs';
import { useKycByVendor } from '@/hooks/queries/useKycQueries';
import { useApproveKyc, useRejectKyc } from '@/hooks/mutations/useKycMutations';
import { KYC_STATUS_COLORS, KYC_STATUS_LABELS, KYC_REJECTION_REASONS } from '@/constants/kycStatus';

const { Text, Title } = Typography;
const { TextArea } = Input;

// `params.id` is the VENDOR id throughout this screen — Kyc has a unique index on
// `vendor`, so vendorId is the natural key the admin list/detail/approve/reject
// endpoints all share (see features/auth/services/kyc.service.js).
const KYCAdminView = () => {
  const params = useParams();
  const navigate = useNavigate();
  const [modalVisible, setModalVisible] = useState(false);
  const [actionType, setActionType] = useState(''); // 'approve' | 'reject'
  const [reason, setReason] = useState(undefined);
  const [comments, setComments] = useState('');

  const { data: kyc, isLoading } = useKycByVendor(params?.id);
  const approveMutation = useApproveKyc();
  const rejectMutation = useRejectKyc();

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
        <div style={{ marginTop: '16px' }}>Loading KYC data...</div>
      </div>
    );
  }

  if (!kyc) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Empty description="No KYC record found for this vendor" />
      </div>
    );
  }

  const vendor = kyc.vendor || {};
  const info = kyc.info || {};
  const documents = kyc.documents || {};
  const bankDetails = kyc.bankDetails || {};
  const address = info.address;
  const fullName = [info.firstName || vendor.firstName, info.lastName || vendor.lastName].filter(Boolean).join(' ') || 'Unnamed vendor';
  const canReview = kyc.status === 'pending_verification';

  const openModal = (type) => {
    setActionType(type);
    setReason(undefined);
    setComments('');
    setModalVisible(true);
  };

  const handleSubmit = async () => {
    if (actionType === 'reject' && !reason) {
      message.error('A rejection reason is required');
      return;
    }
    try {
      if (actionType === 'approve') {
        await approveMutation.mutateAsync({ vendorId: kyc.vendor._id, comments });
        message.success('KYC approved');
      } else {
        await rejectMutation.mutateAsync({ vendorId: kyc.vendor._id, reason, comments });
        message.success('KYC rejected');
      }
      setModalVisible(false);
    } catch (error) {
      message.error(error?.response?.data?.message || error?.message || 'Action failed');
    }
  };

  const formatDate = (date) => (date ? dayjs(date).format('DD MMMM YYYY, hh:mm A') : '—');

  const personalInfoItems = [
    { key: 'name', label: 'Full Name', children: fullName, span: 2 },
    {
      key: 'email',
      label: 'Email',
      children: (
        <Space>
          <MailOutlined />
          {info.email || vendor.email || '—'}
        </Space>
      ),
    },
    {
      key: 'phone',
      label: 'Phone Number',
      children: (
        <Space>
          <PhoneOutlined />
          {info.phoneNumber || vendor.phoneNumber || '—'}
        </Space>
      ),
    },
    {
      key: 'dob',
      label: 'Date of Birth',
      children: (
        <Space>
          <CalendarOutlined />
          {info.dob ? dayjs(info.dob).format('DD MMMM, YYYY') : '—'}
        </Space>
      ),
    },
    { key: 'occupation', label: 'Occupation', children: info.occupation || '—' },
  ];

  const renderAddress = () => {
    if (!address) return <Empty description="No address on file — vendor hasn't completed the info step" />;
    return (
      <Card
        size="small"
        title={
          <Space>
            <HomeOutlined />
            {address.addressType ? address.addressType.charAt(0) + address.addressType.slice(1).toLowerCase() : 'Address'}
          </Space>
        }
      >
        <Descriptions column={1} size="small">
          <Descriptions.Item label="Address">{address.completeAddress || address.street}</Descriptions.Item>
          <Descriptions.Item label="City">{address.city}</Descriptions.Item>
          <Descriptions.Item label="State">{address.state}</Descriptions.Item>
          <Descriptions.Item label="Country">{address.country}</Descriptions.Item>
          <Descriptions.Item label="Pincode">{address.pinCode}</Descriptions.Item>
          {address.landmark && <Descriptions.Item label="Landmark">{address.landmark}</Descriptions.Item>}
        </Descriptions>
      </Card>
    );
  };

  const renderDocument = (doc, title) => (
    <Card title={<Space><FileTextOutlined />{title}</Space>}>
      <Descriptions column={1} size="small">
        <Descriptions.Item label="Type">{doc.type?.replace('_', ' ').toUpperCase()}</Descriptions.Item>
        <Descriptions.Item label="Number">{doc.number}</Descriptions.Item>
      </Descriptions>
      <Divider />
      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Text strong>Front Image:</Text>
          <div style={{ marginTop: 8 }}>
            <Image width="100%" height={150} src={doc.frontImage} style={{ objectFit: 'cover' }} />
          </div>
        </Col>
        {doc.backImage && (
          <Col xs={24} md={12}>
            <Text strong>Back Image:</Text>
            <div style={{ marginTop: 8 }}>
              <Image width="100%" height={150} src={doc.backImage} style={{ objectFit: 'cover' }} />
            </div>
          </Col>
        )}
      </Row>
    </Card>
  );

  const renderHistory = () => (
    <Timeline>
      {(kyc.history || []).map((item, index) => (
        <Timeline.Item
          key={index}
          color={KYC_STATUS_COLORS[item.status]}
          dot={
            item.status === 'verified' ? <CheckCircleOutlined /> : item.status === 'rejected' ? <CloseCircleOutlined /> : <ExclamationCircleOutlined />
          }
        >
          <Space>
            <Tag color={KYC_STATUS_COLORS[item.status]}>{KYC_STATUS_LABELS[item.status] || item.status}</Tag>
            <Text type="secondary">{formatDate(item.at)}</Text>
          </Space>
          {item.note && <div style={{ marginTop: 4 }}><Text strong>Note:</Text> {item.note}</div>}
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
    { key: '2', label: 'Address', children: renderAddress() },
    {
      key: '3',
      label: 'Documents',
      children: documents.primaryDocument ? (
        <div>
          <Row gutter={[16, 16]}>
            <Col xs={24} xl={12}>{renderDocument(documents.primaryDocument, 'Primary Document')}</Col>
            {documents.secondaryDocument && <Col xs={24} xl={12}>{renderDocument(documents.secondaryDocument, 'Secondary Document')}</Col>}
          </Row>
          <Divider />
          {documents.selfieImage && (
            <Card title="Selfie Verification">
              <Row justify="center">
                <Col>
                  <Image width={200} height={200} src={documents.selfieImage} style={{ borderRadius: '50%', objectFit: 'cover' }} />
                </Col>
              </Row>
            </Card>
          )}
        </div>
      ) : (
        <Empty description="No documents submitted yet" />
      ),
    },
    {
      key: '4',
      label: 'Bank Details',
      children: bankDetails.accountNumber ? (
        <Card>
          <Descriptions column={{ xs: 1, sm: 2 }} bordered>
            <Descriptions.Item label="Account Holder">{bankDetails.accountHolderName}</Descriptions.Item>
            <Descriptions.Item label="Account Number">{bankDetails.accountNumber}</Descriptions.Item>
            <Descriptions.Item label="IFSC Code">{bankDetails.ifscCode}</Descriptions.Item>
            <Descriptions.Item label="Bank Name">{bankDetails.bankName || '—'}</Descriptions.Item>
            <Descriptions.Item label="Branch">{bankDetails.branchName || '—'}</Descriptions.Item>
          </Descriptions>
        </Card>
      ) : (
        <Empty description="No bank details submitted yet" />
      ),
    },
    { key: '5', label: 'Status History', children: <Card title="KYC Status Timeline">{renderHistory()}</Card> },
  ];

  return (
    <div style={{ margin: '0 auto' }}>
      <Flex justify="space-between">
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>
          Go Back
        </Button>
        <Space>
          {canReview && (
            <>
              <Button type="primary" icon={<CheckCircleOutlined />} onClick={() => openModal('approve')}>
                Approve
              </Button>
              <Button danger icon={<CloseCircleOutlined />} onClick={() => openModal('reject')}>
                Reject
              </Button>
            </>
          )}
          <Button icon={<EyeOutlined />} onClick={() => navigate(`/vendor/${vendor._id}`)}>
            View Full Profile
          </Button>
        </Space>
      </Flex>

      <Card style={{ marginBottom: 16, marginTop: 16 }}>
        <Row justify="space-between" align="middle">
          <Col>
            <Space size="large">
              <Avatar size={64} icon={<UserOutlined />} src={documents.selfieImage} />
              <div>
                <Title level={3} style={{ margin: 0 }}>{fullName}</Title>
                <Text type="secondary">{info.email || vendor.email}</Text>
                <div style={{ marginTop: 8 }}>
                  <Tag color={KYC_STATUS_COLORS[kyc.status]}>{KYC_STATUS_LABELS[kyc.status] || kyc.status}</Tag>
                  {kyc.rejectionReason && <Tag color="red">Reason: {kyc.rejectionReason.replace('_', ' ')}</Tag>}
                </div>
              </div>
            </Space>
          </Col>
        </Row>
      </Card>

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={12} lg={8}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <DollarOutlined style={{ fontSize: 24, color: '#1890ff' }} />
              <div style={{ marginTop: 8 }}>
                <Text strong>Payment</Text>
                <div>
                  {kyc.paymentRef ? (
                    <Tag color={kyc.paymentRef.status === 'success' ? 'green' : 'orange'}>
                      ₹{kyc.paymentRef.amount} · {kyc.paymentRef.status}
                    </Tag>
                  ) : (
                    <Tag>Not paid</Tag>
                  )}
                </div>
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={8}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <CalendarOutlined style={{ fontSize: 24, color: '#722ed1' }} />
              <div style={{ marginTop: 8 }}>
                <Text strong>Submitted</Text>
                <div><Text type="secondary">{formatDate(kyc.createdAt)}</Text></div>
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={8}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <BankOutlined style={{ fontSize: 24, color: '#13c2c2' }} />
              <div style={{ marginTop: 8 }}>
                <Text strong>Reviewed By</Text>
                <div>
                  <Text type="secondary">
                    {kyc.reviewedBy ? `${kyc.reviewedBy.firstName} ${kyc.reviewedBy.lastName}` : '—'}
                  </Text>
                </div>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      <Card>
        <Tabs defaultActiveKey="1" items={tabItems} />
      </Card>

      <Modal
        title={`${actionType === 'approve' ? 'Approve' : 'Reject'} KYC`}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        confirmLoading={approveMutation.isPending || rejectMutation.isPending}
        width={480}
      >
        <Space direction="vertical" style={{ width: '100%' }}>
          {actionType === 'reject' && (
            <div>
              <Text strong>
                Reason <span className="text-red-500">*</span>
              </Text>
              <Select
                style={{ width: '100%', marginTop: 4 }}
                placeholder="Select a rejection reason"
                value={reason}
                onChange={setReason}
                options={KYC_REJECTION_REASONS}
              />
            </div>
          )}
          <div>
            <Text strong>Comments:</Text>
            <TextArea
              style={{ marginTop: 4 }}
              rows={4}
              placeholder="Add any additional comments (optional)..."
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              maxLength={1000}
            />
          </div>
        </Space>
      </Modal>
    </div>
  );
};

export default KYCAdminView;
