import { Form, Input, Button, Select, Switch, message, Card, Space, Tag } from 'antd';
import { UserOutlined, MailOutlined, LockOutlined } from '@ant-design/icons';
import { useMutate } from '@/hooks/useMutate';
import { ENDPOINTS } from '@/apis/endpoints';
import { useEffect } from 'react';

const { Option } = Select;

const AdminForm = ({ initialValues, mode, onSubmit }) => {
  const [form] = Form.useForm();

  const { mutate: createAdmin, isPending: isCreating } = useMutate('POST', {
    invalidateKeys: ['admins'],
    onSuccess: () => {
      message.success('Sub-admin created successfully');
      form.resetFields();
      onSubmit?.();
    },
    onError: (error) => {
      message.error(`Failed to create admin: ${error.message}`);
    },
  });

  const { mutate: updateAdmin, isPending: isUpdating } = useMutate('PATCH', {
    invalidateKeys: ['admins'],
    onSuccess: () => {
      message.success('Admin updated successfully');
      onSubmit?.();
    },
    onError: (error) => {
      message.error(`Failed to update admin: ${error.message}`);
    },
  });

  useEffect(() => {
    if (initialValues && mode === 'edit') {
      form.setFieldsValue({
        fullName: initialValues.fullName,
        username: initialValues.username,
        email: initialValues.email,
        assignedLocations: initialValues.assignedLocations || [],
        hasAllLocationAccess: initialValues.hasAllLocationAccess || false,
        permissions: initialValues.permissions || {},
      });
    }
  }, [initialValues, mode, form]);

  const handleSubmit = (values) => {
    console.log('Form Values:', values);
    if (mode === 'create') {
      createAdmin({
        endpoint: ENDPOINTS.ADMIN.CREATE,
        data: {
          ...values,
          role: 'sub_admin',
        },
      });
    } else {
      updateAdmin({
        endpoint: ENDPOINTS.ADMIN.UPDATE(initialValues._id),
        data: values,
      });
    }
  };

  // Available permissions per resource
  const permissionOptions = {
    products: ['READ', 'CREATE', 'UPDATE', 'DELETE'],
    vendors: ['READ', 'CREATE', 'UPDATE', 'DELETE', 'BLOCK'],
    kyc: ['READ', 'APPROVE', 'REJECT'],
    users: ['READ', 'CREATE', 'UPDATE', 'DELETE', 'BLOCK'],
    bookings: ['READ', 'CREATE', 'UPDATE', 'DELETE', 'APPROVE'],
    reports: ['READ', 'EXPORT'],
    settings: ['READ', 'UPDATE'],
    coupons: ['READ', 'CREATE', 'UPDATE', 'DELETE'],
    banner: ['READ', 'CREATE', 'UPDATE', 'DELETE'],
    serviceTemplate: ['READ', 'CREATE', 'UPDATE', 'DELETE'],
    addOns: ['READ', 'CREATE', 'UPDATE', 'DELETE'],
    categories: ['READ', 'CREATE', 'UPDATE', 'DELETE'],
    membership: ['READ', 'CREATE', 'UPDATE', 'DELETE'],
    plans: ['READ', 'CREATE', 'UPDATE', 'DELETE'],
    orders: ['READ', 'UPDATE', 'DELETE'],
    wallets: ['READ', 'UPDATE', 'DELETE'],
  };

  return (
    <Form form={form} layout="vertical" onFinish={handleSubmit} autoComplete="off" requiredMark="optional">
      {/* Basic Information */}
      <Card title="Basic Information" size="small" className="mb-4">
        <Form.Item name="fullName" label="Full Name" rules={[{ required: true, message: 'Please enter full name' }]}>
          <Input prefix={<UserOutlined />} placeholder="John Doe" size="large" />
        </Form.Item>

        <Form.Item
          name="username"
          label="Username"
          rules={[
            { required: true, message: 'Please enter username' },
            { pattern: /^[a-z0-9_]+$/, message: 'Only lowercase letters, numbers, and underscores' },
          ]}
        >
          <Input prefix={<UserOutlined />} placeholder="johndoe" size="large" disabled={mode === 'edit'} />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Please enter email' },
            { type: 'email', message: 'Please enter valid email' },
          ]}
        >
          <Input prefix={<MailOutlined />} placeholder="john@example.com" size="large" />
        </Form.Item>

        {mode === 'create' && (
          <Form.Item
            name="password"
            label="Password"
            rules={[
              { required: true, message: 'Please enter password' },
              { min: 6, message: 'Password must be at least 6 characters' },
            ]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Enter password" size="large" />
          </Form.Item>
        )}
      </Card>

      {/* Location Access */}
      {/* <Card title="Location Access" size="small" className="mb-4">
        <Form.Item name="hasAllLocationAccess" label="All Location Access" valuePropName="checked">
          <Switch checkedChildren="Enabled" unCheckedChildren="Disabled" />
        </Form.Item>

        <Form.Item
          noStyle
          shouldUpdate={(prevValues, currentValues) =>
            prevValues.hasAllLocationAccess !== currentValues.hasAllLocationAccess
          }
        >
          {({ getFieldValue }) =>
            !getFieldValue('hasAllLocationAccess') && (
              <Form.Item
                name="assignedLocations"
                label="Assigned Locations"
                rules={[
                  {
                    required: !getFieldValue('hasAllLocationAccess'),
                    message: 'Please select at least one location',
                  },
                ]}
              >
                <Select
                  mode="multiple"
                  placeholder="Select locations"
                  size="large"
                  showSearch
                  filterOption={(input, option) => option.children.toLowerCase().includes(input.toLowerCase())}
                >
                  {availableLocations.map((location) => (
                    <Option key={location} value={location}>
                      {location}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            )
          }
        </Form.Item>
      </Card> */}

      {/* Permissions */}
      <Card title="Resource Permissions" size="small" className="mb-4">
        <div className="space-y-4">
          {Object.entries(permissionOptions).map(([resource, actions]) => (
            <div key={resource}>
              <Form.Item
                name={['permissions', resource]}
                label={
                  <Space>
                    <span className="capitalize font-medium">{resource}</span>
                    <Tag color="blue" size="small">
                      {actions.length} actions
                    </Tag>
                  </Space>
                }
              >
                <Select mode="multiple" placeholder={`Select ${resource} permissions`} size="middle" allowClear>
                  {actions.map((action) => (
                    <Option key={action} value={action}>
                      {action}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </div>
          ))}
        </div>
      </Card>

      {/* Submit Button */}
      <Form.Item>
        <Space className="w-full justify-end">
          <Button size="large" onClick={() => form.resetFields()}>
            Reset
          </Button>
          <Button type="primary" htmlType="submit" size="large" loading={isCreating || isUpdating}>
            {mode === 'create' ? 'Create Sub-Admin' : 'Update Admin'}
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );
};

export default AdminForm;
