import { useEffect } from 'react';
import { Form, Select, Card, Row, Col, Button, Space, Tooltip, Divider, Alert, message } from 'antd';
import {
  TagOutlined,
  GiftOutlined,
  InfoCircleOutlined,
  ShoppingOutlined,
  CustomerServiceOutlined,
  SaveOutlined,
} from '@ant-design/icons';
import { useMutate } from '@/hooks/useMutate';
import { ENDPOINTS } from '@/apis/endpoints';
import { useDataFetch } from '@/hooks/useData';

const { Option } = Select;

const AssignItemToCouponForm = ({ onSubmitSuccess, initialValues = {} }) => {
  const [form] = Form.useForm();

  const { mutateAsync: assignItems } = useMutate('POST', {
    onSuccess: () => {
      onSubmitSuccess();
      message.success('Item assigned successfully');
    },
  });

  const { data: services, isLoading } = useDataFetch(ENDPOINTS.OPTIONS.SERVICES);
  const { data: products, isLoading: productLoading } = useDataFetch(ENDPOINTS.OPTIONS.PRODUCT);

  const loading = isLoading || productLoading;

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue(initialValues);
    }
  }, [initialValues]);

  const handleSubmit = async (values) => {
    try {
      console.log('values', values);
      await assignItems({
        endpoint: ENDPOINTS.COUPON.ASSIGN_ITEMS,
        data: {
          couponId: initialValues._id,
          items: values.items,
        },
      });
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  return (
    <Form
      layout="vertical"
      form={form}
      onFinish={handleSubmit}
      size="middle"
      initialValues={{
        appliesTo: 'Product',
        items: initialValues?.applicableItems,
      }}
    >
      <Row gutter={[16, 0]}>
        {/* Select Coupon */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <GiftOutlined />
                Selected Coupon
              </Space>
            }
            size="small"
            className="mb-4"
          >
            {initialValues?.code}
          </Card>
        </Col>

        {/* Applies To Section */}
        <Col span={24} className="mb-4">
          <Card
            title={
              <Space>
                <TagOutlined />
                Assign Applicable Items
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              {/* Select Applies To */}
              <Col xs={24} md={12}>
                <Form.Item
                  name="appliesTo"
                  label="Applies To"
                  rules={[{ required: true, message: 'Please select type of items' }]}
                >
                  <Select placeholder="Select type" disabled>
                    <Option value="Product">
                      <Space>
                        <ShoppingOutlined className="text-blue-500" />
                        Products
                      </Space>
                    </Option>
                    <Option value="ServiceTemplate">
                      <Space>
                        <CustomerServiceOutlined className="text-purple-500" />
                        Services
                      </Space>
                    </Option>
                  </Select>
                </Form.Item>
              </Col>

              {/* Dynamic Item Selector */}
              <Col span={24}>
                <Form.Item dependencies={['appliesTo']}>
                  {({ getFieldValue }) => {
                    const appliesTo = getFieldValue('appliesTo');
                    const items = appliesTo === 'Product' ? products : services;

                    return (
                      <Form.Item
                        name="items"
                        label={
                          <Space>
                            Select {appliesTo}s
                            <Tooltip title={`Leave empty to apply to ALL ${appliesTo.toLowerCase()}s`}>
                              <InfoCircleOutlined />
                            </Tooltip>
                          </Space>
                        }
                      >
                        <Select
                          mode="multiple"
                          placeholder={`Select ${appliesTo}s`}
                          allowClear
                          showSearch
                          filterOption={(input, option) => option.children.toLowerCase().includes(input.toLowerCase())}
                          options={items}
                          loading={loading}
                        />
                      </Form.Item>
                    );
                  }}
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Warning */}
        <Col span={24}>
          <Alert
            type="info"
            showIcon
            message="Assigning applicable items restricts where this coupon can be used."
            description="If you do not select any items, the coupon applies to all items of this type."
          />
        </Col>

        {/* Actions */}
        <Col span={24}>
          <Divider />
          <div className="flex justify-end">
            <Space>
              <Button type="primary" htmlType="submit" loading={loading} icon={<SaveOutlined />}>
                Assign Items
              </Button>
            </Space>
          </div>
        </Col>
      </Row>
    </Form>
  );
};

export default AssignItemToCouponForm;
