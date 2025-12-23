import { useEffect, useState, useCallback, useMemo } from 'react';
import { Form, Input, Select, Switch, Button, Flex, message, Spin, InputNumber } from 'antd';
import { SaveOutlined, ReloadOutlined } from '@ant-design/icons';
import SingleImageUploader from '@/components/common/time/SingleImageUploader';
import { useMutate } from '@/hooks/useMutate';
import { ENDPOINTS } from '@/apis/endpoints';

const { TextArea } = Input;

const CATEGORY_TYPES = [
  { label: 'Service', value: 'service' },
  { label: 'Product', value: 'product' },
];

const FORM_VALIDATION_RULES = {
  name: [
    { required: true, message: 'Category name is required' },
    { min: 2, message: 'Category name must be at least 2 characters' },
    { max: 50, message: 'Category name cannot exceed 50 characters' },
  ],
  description: [
    { required: true, message: 'Description is required' },
    { min: 10, message: 'Description must be at least 10 characters' },
    { max: 200, message: 'Description cannot exceed 200 characters' },
  ],
  type: [{ required: true, message: 'Please select a category type' }],
  sortOrder: [{ required: true, message: 'Please select a sort order' }],
};

const CategoryForm = ({
  category = null,
  onSuccess,
  onError,
  onCancel,
  showFooter = true,
  layout = 'vertical',
  disabled = false,
}) => {
  const [form] = Form.useForm();
  const [image, setImage] = useState('');

  const { mutateAsync: createCategory, isPending: isCreating } = useMutate('POST', {
    invalidateKeys: ['categories'],
    onSuccess: () => {
      message.success('Category created successfully');
    },
  });

  const { mutateAsync: editCategory, isPending: isUpdating } = useMutate('PUT', {
    invalidateKeys: ['categories'],
    onSuccess: () => {
      message.success('Category updated successfully');
    },
  });

  const { mutateAsync: uploadProductImage } = useMutate('POST', { invalidateKeys: ['service-templates'] });
  const isLoading = isCreating || isUpdating;
  const isEditMode = Boolean(category?._id);

  useEffect(() => {
    if (isEditMode && category) {
      form.setFieldsValue({
        name: category.name || '',
        description: category.description || '',
        type: category.type || '',
        isActive: category.isActive ?? true,
        sortOrder: category.sortOrder || 0,
      });
      setImage(category.image || '');
    } else {
      form.resetFields();
      setImage('');
    }
  }, [category, isEditMode, form]);

  const modalConfig = useMemo(
    () => ({
      submitText: isEditMode ? 'Update Category' : 'Create Category',
      successMessage: isEditMode ? 'Category updated successfully' : 'Category created successfully',
      errorMessage: isEditMode ? 'Failed to update category' : 'Failed to create category',
    }),
    [isEditMode]
  );

  const handleSubmit = useCallback(
    async (values) => {
      try {
        const categoryData = { ...values, image };

        let result;
        if (isEditMode) {
          result = await editCategory({
            endpoint: ENDPOINTS.CATEGORIES.UPDATE_CATEGORY(category._id),
            data: { ...categoryData, categoryId: category._id },
          });
        } else {
          result = await createCategory({
            endpoint: ENDPOINTS.CATEGORIES.CREATE_CATEGORY,
            data: categoryData,
          });
        }

        if (!isEditMode) {
          form.resetFields();
          setImage('');
        }

        if (onSuccess) {
          onSuccess(result, isEditMode);
        }
      } catch (error) {
        console.error('Category operation failed:', error);
        const errorMsg = error.message || modalConfig.errorMessage;
        message.error(errorMsg);

        if (onError) {
          onError(error, isEditMode);
        }
      }
    },
    [image, isEditMode, editCategory, createCategory, category?._id, modalConfig, form, onSuccess, onError]
  );

  const handleReset = useCallback(() => {
    form.resetFields();
    setImage('');
    message.info('Form has been reset');
  }, [form]);

  const handleCancel = useCallback(() => {
    if (onCancel) {
      onCancel();
    }
  }, [onCancel]);

  const handleFinish = useCallback(
    (values) => {
      handleSubmit(values);
    },
    [handleSubmit]
  );

  const handleFinishFailed = useCallback((errorInfo) => {
    console.log('Failed:', errorInfo);
    message.error('Please fix the validation errors');
  }, []);

  return (
    <Spin spinning={isLoading} tip="Processing...">
      <Form
        form={form}
        layout={layout}
        name="categoryForm"
        requiredMark={false}
        preserve={false}
        disabled={disabled || isLoading}
        onFinish={handleFinish}
        onFinishFailed={handleFinishFailed}
        initialValues={{
          isActive: true,
        }}
      >
        <Form.Item name="name" label="Category Name" rules={FORM_VALIDATION_RULES.name}>
          <Input placeholder="Enter category name" maxLength={50} showCount />
        </Form.Item>

        <Form.Item name="description" label="Description" rules={FORM_VALIDATION_RULES.description}>
          <TextArea placeholder="Enter category description" rows={3} maxLength={200} showCount />
        </Form.Item>

        <Form.Item name="type" label="Category Type" rules={FORM_VALIDATION_RULES.type}>
          <Select placeholder="Select category type" options={CATEGORY_TYPES} showSearch optionFilterProp="label" />
        </Form.Item>

        <Form.Item name="sortOrder" label="Sort Order" rules={FORM_VALIDATION_RULES.sortOrder}>
          <InputNumber placeholder="Enter sort order" min={0} max={100} />
        </Form.Item>

        <Form.Item
          name="isActive"
          label="Status"
          valuePropName="checked"
          tooltip="Toggle to activate/deactivate this category"
        >
          <Switch checkedChildren="Active" unCheckedChildren="Inactive" defaultChecked={true} />
        </Form.Item>

        <Form.Item label="Category Image">
          <SingleImageUploader
            existingImage={image}
            onUpload={(formData) =>
              uploadProductImage({
                endpoint: ENDPOINTS.IMAGES.UPLOAD_SINGLE,
                data: formData,
              })
            }
            onChangeImage={(updated) => {
              console.log(updated);
              setImage(updated);
            }}
          />
        </Form.Item>

        {showFooter && (
          <Form.Item className="mb-0 fixed bottom-4 right-4">
            <Flex gap="middle" justify="end" className="mt-6">
              {onCancel && (
                <Button onClick={handleCancel} disabled={isLoading}>
                  Cancel
                </Button>
              )}

              <Button onClick={handleReset} disabled={isLoading} icon={<ReloadOutlined />}>
                Reset
              </Button>

              <Button type="primary" htmlType="submit" loading={isLoading} icon={<SaveOutlined />}>
                {modalConfig.submitText}
              </Button>
            </Flex>
          </Form.Item>
        )}
      </Form>
    </Spin>
  );
};

export default CategoryForm;
