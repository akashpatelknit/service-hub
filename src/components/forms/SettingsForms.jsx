import { useEffect, useState, useCallback } from 'react';
import {
  Form,
  Input,
  InputNumber,
  Select,
  Switch,
  Button,
  Flex,
  message,
  Spin,
  Card,
  Tabs,
  Divider,
  Row,
  Col,
} from 'antd';
import {
  SaveOutlined,
  ReloadOutlined,
  DollarOutlined,
  SettingOutlined,
  BellOutlined,
  SafetyOutlined,
  GlobalOutlined,
} from '@ant-design/icons';
import { useDataFetch } from '@/hooks/useData';
import { ENDPOINTS } from '@/apis/endpoints';
import { useMutate } from '@/hooks/useMutate';

const { TextArea } = Input;

const PAYOUT_CYCLES = [
  { label: 'Daily', value: 'daily' },
  { label: 'Weekly', value: 'weekly' },
  { label: 'Bi-weekly', value: 'biweekly' },
  { label: 'Monthly', value: 'monthly' },
];

const CURRENCIES = [
  { label: 'INR - Indian Rupee', value: 'INR' },
  { label: 'USD - US Dollar', value: 'USD' },
  { label: 'EUR - Euro', value: 'EUR' },
];

const LANGUAGES = [
  { label: 'English', value: 'en' },
  { label: 'Hindi', value: 'hi' },
  { label: 'Tamil', value: 'ta' },
  { label: 'Telugu', value: 'te' },
];

const SettingsForm = ({ onSuccess, onError, onCancel, disabled = false }) => {
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('1');

  const { data, refetch } = useDataFetch(ENDPOINTS.SETTINGS.INDEX);
  const { mutate } = useMutate('PUT', {
    onSuccess: () => {
      message.success('Settings updated successfully');
      refetch();
    },
    onError: (error) => {
      message.error(`Failed to updated settings`);
    },
  });

  const settings = data;

  console.log('data', data);

  const isEditMode = Boolean(settings?._id);

  // Initialize form with settings data
  useEffect(() => {
    if (isEditMode && settings) {
      form.setFieldsValue({
        // KYC & Verification
        kycPrice: settings.kycPrice || 500,

        // Commission Structure
        commissionPerServiceBooking: settings.commissionPerServiceBooking || 0,
        commissionPerBilling: settings.commissionPerBilling || 0,
        platformFee: settings.platformFee || 0,

        // Booking Settings
        bookingCancellationTime: settings.bookingCancellationTime || 24,

        // Cancellation Charges
        customerCancellationWithinFree: settings.customerCancellationCharge?.withinFreeWindow || 0,
        customerCancellationLessThan24: settings.customerCancellationCharge?.lessThan24Hours || 0,
        customerCancellationLessThan2: settings.customerCancellationCharge?.lessThan2Hours || 0,

        vendorCancellationFirst: settings.vendorCancellationPenalty?.firstCancellation || 0,
        vendorCancellationSecond: settings.vendorCancellationPenalty?.secondCancellation || 0,
        vendorCancellationThird: settings.vendorCancellationPenalty?.thirdCancellation || 0,

        // Payment Settings
        paymentMethodCash: settings.paymentMethods?.cash ?? true,
        paymentMethodOnline: settings.paymentMethods?.online ?? true,
        paymentMethodWallet: settings.paymentMethods?.wallet ?? true,
        minimumWalletBalance: settings.minimumWalletBalance || 0,
        vendorPayoutCycle: settings.vendorPayoutCycle || 'weekly',
        minimumPayoutAmount: settings.minimumPayoutAmount || 0,

        // Rating & Review
        minimumRatingRequired: settings.minimumRatingRequired || 3.5,
        reviewMandatory: settings.reviewMandatory ?? true,
        autoSuspendBelowRating: settings.autoSuspendBelowRating || 3.0,

        // Customer Settings
        referralBonusReferrer: settings.referralBonus?.referrer || 0,
        referralBonusReferee: settings.referralBonus?.referee || 0,
        firstBookingDiscount: settings.firstBookingDiscount || 0,
        loyaltyPointsPerBooking: settings.loyaltyPointsPerBooking || 0,

        // Service Settings
        serviceTaxRate: settings.serviceTaxRate || 0,

        // Notifications
        notificationEmail: settings.notifications?.email ?? true,
        notificationSms: settings.notifications?.sms ?? true,
        notificationPush: settings.notifications?.push ?? true,
        notificationWhatsapp: settings.notifications?.whatsapp ?? false,

        // Support
        supportEmail: settings.supportEmail || 'support@yourcompany.com',
        supportPhone: settings.supportPhone || '+91-1800-XXX-XXXX',
        chatSupportEnabled: settings.chatSupportEnabled ?? true,

        // Maintenance
        maintenanceModeUser: settings.maintenanceModeUser ?? false,
        maintenanceModeVendor: settings.maintenanceModeVendor ?? false,
        maintenanceMessage:
          settings.maintenanceMessage || 'We are currently under maintenance. Please check back soon.',

        // Localization
        defaultCurrency: settings.defaultCurrency || 'INR',
        defaultLanguage: settings.defaultLanguage || 'en',

        // Analytics
        analyticsEnabled: settings.analyticsEnabled ?? true,
      });
    } else {
      form.resetFields();
    }
  }, [settings, isEditMode, form]);

  const handleSubmit = useCallback(
    async (values) => {
      setIsLoading(true);
      try {
        const settingsData = {
          kycPrice: values.kycPrice,
          commissionPerServiceBooking: values.commissionPerServiceBooking,
          commissionPerBilling: values.commissionPerBilling,
          platformFee: values.platformFee,
          bookingCancellationTime: values.bookingCancellationTime,

          customerCancellationCharge: {
            withinFreeWindow: values.customerCancellationWithinFree,
            lessThan24Hours: values.customerCancellationLessThan24,
            lessThan2Hours: values.customerCancellationLessThan2,
          },

          vendorCancellationPenalty: {
            firstCancellation: values.vendorCancellationFirst,
            secondCancellation: values.vendorCancellationSecond,
            thirdCancellation: values.vendorCancellationThird,
          },

          paymentMethods: {
            cash: values.paymentMethodCash,
            online: values.paymentMethodOnline,
            wallet: values.paymentMethodWallet,
          },

          minimumWalletBalance: values.minimumWalletBalance,
          vendorPayoutCycle: values.vendorPayoutCycle,
          minimumPayoutAmount: values.minimumPayoutAmount,
          minimumRatingRequired: values.minimumRatingRequired,
          reviewMandatory: values.reviewMandatory,
          autoSuspendBelowRating: values.autoSuspendBelowRating,

          referralBonus: {
            referrer: values.referralBonusReferrer,
            referee: values.referralBonusReferee,
          },

          firstBookingDiscount: values.firstBookingDiscount,
          loyaltyPointsPerBooking: values.loyaltyPointsPerBooking,
          serviceTaxRate: values.serviceTaxRate,

          notifications: {
            email: values.notificationEmail,
            sms: values.notificationSms,
            push: values.notificationPush,
            whatsapp: values.notificationWhatsapp,
          },

          supportEmail: values.supportEmail,
          supportPhone: values.supportPhone,
          chatSupportEnabled: values.chatSupportEnabled,
          maintenanceModeUser: values.maintenanceModeUser,
          maintenanceModeVendor: values.maintenanceModeVendor,
          maintenanceMessage: values.maintenanceMessage,
          defaultCurrency: values.defaultCurrency,
          defaultLanguage: values.defaultLanguage,
          analyticsEnabled: values.analyticsEnabled,
        };

        // Call your API here
        // Example: await updateSettings(settingsData);

        mutate({
          endpoint: ENDPOINTS.SETTINGS.INDEX,
          data: settingsData,
        });
      } catch (error) {
        console.error('Settings operation failed:', error);
        message.error(error.message || 'Failed to save settings');

        if (onError) {
          onError(error, isEditMode);
        }
      } finally {
        setIsLoading(false);
      }
    },
    [isEditMode, onSuccess, onError]
  );

  const handleReset = useCallback(() => {
    form.resetFields();
    message.info('Form has been reset');
  }, [form]);

  const handleCancel = useCallback(() => {
    if (onCancel) {
      onCancel();
    }
  }, [onCancel]);

  const tabItems = [
    {
      key: '1',
      label: (
        <span>
          <DollarOutlined /> Financial
        </span>
      ),
      children: (
        <>
          <Card title="KYC & Verification" className="mb-4">
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="kycPrice"
                  label="KYC Price"
                  rules={[{ required: true, message: 'KYC price is required' }]}
                >
                  <InputNumber prefix="₹" style={{ width: '100%' }} min={0} placeholder="Enter KYC price" />
                </Form.Item>
              </Col>
            </Row>
          </Card>

          <Card title="Commission Structure" className="mb-4">
            <Row gutter={16}>
              <Col span={8}>
                <Form.Item
                  name="commissionPerServiceBooking"
                  label="Commission Per Service (%)"
                  rules={[{ required: true, message: 'Commission is required' }]}
                >
                  <InputNumber suffix="%" style={{ width: '100%' }} min={0} max={100} placeholder="Enter commission" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="commissionPerBilling"
                  label="Commission Per Billing (%)"
                  rules={[{ required: true, message: 'Commission is required' }]}
                >
                  <InputNumber suffix="%" style={{ width: '100%' }} min={0} max={100} placeholder="Enter commission" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="platformFee" label="Platform Fee (₹)">
                  <InputNumber prefix="₹" style={{ width: '100%' }} min={0} placeholder="Enter platform fee" />
                </Form.Item>
              </Col>
            </Row>
          </Card>

          {/* <Card title="Customer Cancellation Charges" className="mb-4">
            <Row gutter={16}>
              <Col span={8}>
                <Form.Item name="customerCancellationWithinFree" label="Within Free Window (₹)">
                  <InputNumber prefix="₹" style={{ width: '100%' }} min={0} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="customerCancellationLessThan24" label="Less Than 24 Hours (%)">
                  <InputNumber suffix="%" style={{ width: '100%' }} min={0} max={100} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="customerCancellationLessThan2" label="Less Than 2 Hours (%)">
                  <InputNumber suffix="%" style={{ width: '100%' }} min={0} max={100} />
                </Form.Item>
              </Col>
            </Row>
          </Card> */}

          {/* <Card title="Vendor Cancellation Penalty" className="mb-4">
            <Row gutter={16}>
              <Col span={8}>
                <Form.Item name="vendorCancellationFirst" label="First Cancellation (₹)">
                  <InputNumber prefix="₹" style={{ width: '100%' }} min={0} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="vendorCancellationSecond" label="Second Cancellation (₹)">
                  <InputNumber prefix="₹" style={{ width: '100%' }} min={0} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="vendorCancellationThird" label="Third Cancellation (₹)">
                  <InputNumber prefix="₹" style={{ width: '100%' }} min={0} />
                </Form.Item>
              </Col>
            </Row>
          </Card> */}

          <Card title="Service Tax" className="mb-4">
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item name="serviceTaxRate" label="Service Tax Rate (%)">
                  <InputNumber suffix="%" style={{ width: '100%' }} min={0} max={100} />
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </>
      ),
    },
    {
      key: '2',
      label: (
        <span>
          <DollarOutlined /> Payment
        </span>
      ),
      children: (
        <>
          <Card title="Payment Methods" className="mb-4">
            <Row gutter={16}>
              <Col span={8}>
                <Form.Item name="paymentMethodCash" label="Cash Payment" valuePropName="checked">
                  <Switch checkedChildren="Enabled" unCheckedChildren="Disabled" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="paymentMethodOnline" label="Online Payment" valuePropName="checked">
                  <Switch checkedChildren="Enabled" unCheckedChildren="Disabled" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="paymentMethodWallet" label="Wallet Payment" valuePropName="checked">
                  <Switch checkedChildren="Enabled" unCheckedChildren="Disabled" />
                </Form.Item>
              </Col>
            </Row>
          </Card>

          <Card title="Wallet Settings" className="mb-4">
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item name="minimumWalletBalance" label="Minimum Wallet Balance (₹)">
                  <InputNumber prefix="₹" style={{ width: '100%' }} min={0} />
                </Form.Item>
              </Col>
            </Row>
          </Card>

          <Card title="Vendor Payout" className="mb-4">
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item name="vendorPayoutCycle" label="Payout Cycle">
                  <Select options={PAYOUT_CYCLES} placeholder="Select payout cycle" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="minimumPayoutAmount" label="Minimum Payout Amount (₹)">
                  <InputNumber prefix="₹" style={{ width: '100%' }} min={0} />
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </>
      ),
    },
    {
      key: '3',
      label: (
        <span>
          <SettingOutlined /> Booking & Rating
        </span>
      ),
      children: (
        <>
          {/* <Card title="Booking Settings" className="mb-4">
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item name="bookingCancellationTime" label="Free Cancellation Time (hours)">
                  <InputNumber style={{ width: '100%' }} min={0} placeholder="Hours before booking" />
                </Form.Item>
              </Col>
            </Row>
          </Card> */}

          {/* <Card title="Rating & Review Settings" className="mb-4">
            <Row gutter={16}>
              <Col span={8}>
                <Form.Item name="minimumRatingRequired" label="Minimum Rating Required">
                  <InputNumber style={{ width: '100%' }} min={0} max={5} step={0.1} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="autoSuspendBelowRating" label="Auto Suspend Below Rating">
                  <InputNumber style={{ width: '100%' }} min={0} max={5} step={0.1} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="reviewMandatory" label="Review Mandatory" valuePropName="checked">
                  <Switch checkedChildren="Yes" unCheckedChildren="No" />
                </Form.Item>
              </Col>
            </Row>
          </Card> */}

          <Card title="Customer Rewards" className="mb-4">
            <Row gutter={16}>
              <Col span={8}>
                <Form.Item name="referralBonusReferrer" label="Referrer Bonus (₹)">
                  <InputNumber prefix="₹" style={{ width: '100%' }} min={0} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="referralBonusReferee" label="Referee Bonus (₹)">
                  <InputNumber prefix="₹" style={{ width: '100%' }} min={0} />
                </Form.Item>
              </Col>
              {/* <Col span={8}>
                <Form.Item name="firstBookingDiscount" label="First Booking Discount (%)">
                  <InputNumber suffix="%" style={{ width: '100%' }} min={0} max={100} />
                </Form.Item>
              </Col> */}
            </Row>
            <Row gutter={16}>
              {/* <Col span={12}>
                <Form.Item name="loyaltyPointsPerBooking" label="Loyalty Points Per Booking">
                  <InputNumber style={{ width: '100%' }} min={0} />
                </Form.Item>
              </Col> */}
            </Row>
          </Card>
        </>
      ),
    },
    {
      key: '4',
      label: (
        <span>
          <BellOutlined /> Notifications
        </span>
      ),
      children: (
        <Card title="Notification Channels" className="mb-4">
          <Row gutter={16}>
            <Col span={6}>
              <Form.Item name="notificationEmail" label="Email" valuePropName="checked">
                <Switch checkedChildren="Enabled" unCheckedChildren="Disabled" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="notificationSms" label="SMS" valuePropName="checked">
                <Switch checkedChildren="Enabled" unCheckedChildren="Disabled" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="notificationPush" label="Push" valuePropName="checked">
                <Switch checkedChildren="Enabled" unCheckedChildren="Disabled" />
              </Form.Item>
            </Col>
            {/* <Col span={6}>
              <Form.Item name="notificationWhatsapp" label="WhatsApp" valuePropName="checked">
                <Switch checkedChildren="Enabled" unCheckedChildren="Disabled" />
              </Form.Item>
            </Col> */}
          </Row>
        </Card>
      ),
    },
    {
      key: '5',
      label: (
        <span>
          <SafetyOutlined /> Support & System
        </span>
      ),
      children: (
        <>
          <Card title="Support Contact" className="mb-4">
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="supportEmail"
                  label="Support Email"
                  rules={[
                    { required: true, message: 'Support email is required' },
                    { type: 'email', message: 'Please enter a valid email' },
                  ]}
                >
                  <Input placeholder="support@yourcompany.com" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="supportPhone"
                  label="Support Phone"
                  rules={[{ required: true, message: 'Support phone is required' }]}
                >
                  <Input placeholder="+91-1800-XXX-XXXX" />
                </Form.Item>
              </Col>
            </Row>
            {/* <Row gutter={16}>
              <Col span={12}>
                <Form.Item name="chatSupportEnabled" label="Chat Support" valuePropName="checked">
                  <Switch checkedChildren="Enabled" unCheckedChildren="Disabled" />
                </Form.Item>
              </Col>
            </Row> */}
          </Card>

          <Card title="Maintenance Mode" className="mb-4">
            <Row gutter={16}>
              <Col span={24}>
                <Form.Item name="maintenanceModeUser" label="Maintenance Mode User" valuePropName="checked">
                  <Switch checkedChildren="Active" unCheckedChildren="Inactive" />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item name="maintenanceModeVendor" label="Maintenance Mode Vendor" valuePropName="checked">
                  <Switch checkedChildren="Active" unCheckedChildren="Inactive" />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item name="maintenanceMessage" label="Maintenance Message">
                  <TextArea rows={3} placeholder="Maintenance message to display to users" />
                </Form.Item>
              </Col>
            </Row>
          </Card>

          {/* <Card title="Analytics" className="mb-4">
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item name="analyticsEnabled" label="Analytics" valuePropName="checked">
                  <Switch checkedChildren="Enabled" unCheckedChildren="Disabled" />
                </Form.Item>
              </Col>
            </Row>
          </Card> */}
        </>
      ),
    },
    // {
    //   key: '6',
    //   label: (
    //     <span>
    //       <GlobalOutlined /> Localization
    //     </span>
    //   ),
    //   children: (
    //     <Card title="Currency & Language" className="mb-4">
    //       <Row gutter={16}>
    //         <Col span={12}>
    //           <Form.Item
    //             name="defaultCurrency"
    //             label="Default Currency"
    //             rules={[{ required: true, message: 'Currency is required' }]}
    //           >
    //             <Select options={CURRENCIES} placeholder="Select currency" />
    //           </Form.Item>
    //         </Col>
    //         <Col span={12}>
    //           <Form.Item
    //             name="defaultLanguage"
    //             label="Default Language"
    //             rules={[{ required: true, message: 'Language is required' }]}
    //           >
    //             <Select options={LANGUAGES} placeholder="Select language" />
    //           </Form.Item>
    //         </Col>
    //       </Row>
    //     </Card>
    //   ),
    // },
  ];

  return (
    <Spin spinning={isLoading} tip="Saving settings...">
      <Form
        form={form}
        layout="vertical"
        name="settingsForm"
        requiredMark={false}
        disabled={disabled || isLoading}
        onFinish={handleSubmit}
        initialValues={{
          kycPrice: 500,
          commissionPerServiceBooking: 0,
          commissionPerBilling: 0,
          platformFee: 0,
          bookingCancellationTime: 24,
          paymentMethodCash: true,
          paymentMethodOnline: true,
          paymentMethodWallet: true,
          minimumRatingRequired: 3.5,
          reviewMandatory: true,
          autoSuspendBelowRating: 3.0,
          vendorPayoutCycle: 'weekly',
          notificationEmail: true,
          notificationSms: true,
          notificationPush: true,
          notificationWhatsapp: false,
          chatSupportEnabled: true,
          maintenanceModeVendor: false,
          maintenanceModeUser: false,
          defaultCurrency: 'INR',
          defaultLanguage: 'en',
          analyticsEnabled: true,
        }}
      >
        <Tabs activeKey={activeTab} onChange={setActiveTab} items={tabItems} />

        <Divider />

        <Form.Item className="mb-0">
          <Flex gap="middle" justify="end">
            {/* {onCancel && (
              <Button onClick={handleCancel} disabled={isLoading}>
                Cancel
              </Button>
            )}

            <Button onClick={handleReset} disabled={isLoading} icon={<ReloadOutlined />}>
              Reset
            </Button> */}

            <Button type="primary" htmlType="submit" loading={isLoading} icon={<SaveOutlined />}>
              {isEditMode ? 'Update Settings' : 'Save Settings'}
            </Button>
          </Flex>
        </Form.Item>
      </Form>
    </Spin>
  );
};

export default SettingsForm;
