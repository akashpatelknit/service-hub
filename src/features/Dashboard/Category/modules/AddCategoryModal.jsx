import { useEffect, useState, useCallback, useMemo } from 'react';
import { Button, Modal, Form, Input, Flex, Divider, message, Select, Switch } from 'antd';
import { PlusOutlined, EditOutlined } from '@ant-design/icons';
import { useCreateCategory, useUpdateCategory } from '../../../../hooks/mutations/useCategoryMutation';
import { AvatarUpload } from '../../../../components/AntdImageUploader';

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
};

const AddCategoryModal = ({ visible, onCancel, setIsModalVisible, selectedCategory }) => {
  const [form] = Form.useForm();
  const [image, setImage] = useState('');

  const { mutateAsync: createCategory, isPending: isCreating } = useCreateCategory();
  const { mutateAsync: editCategory, isPending: isUpdating } = useUpdateCategory();

  const isLoading = isCreating || isUpdating;
  const isEditMode = Boolean(selectedCategory?._id);

  console.log('selectedCategory', selectedCategory, isEditMode); // Debugging line

  useEffect(() => {
    if (isEditMode && selectedCategory) {
      form.setFieldsValue({
        name: selectedCategory.name || '',
        description: selectedCategory.description || '',
        type: selectedCategory.type || '',
        isActive: selectedCategory.isActive ?? true,
      });
      setImage(selectedCategory.image || '');
    } else {
      form.resetFields();
      setImage('');
    }
  }, [selectedCategory, isEditMode, form, visible]);

  const modalConfig = useMemo(
    () => ({
      title: isEditMode ? 'Update Category' : 'Add Category',
      icon: isEditMode ? <EditOutlined /> : <PlusOutlined />,
      submitText: isEditMode ? 'Update' : 'Create',
      successMessage: isEditMode ? 'Category updated successfully' : 'Category created successfully',
      errorMessage: isEditMode ? 'Failed to update category' : 'Failed to create category',
    }),
    [isEditMode]
  );

  const handleSubmit = useCallback(async () => {
    try {
      const values = await form.validateFields();
      const categoryData = { ...values, image };

      console.log('Submitting category data:', categoryData);

      if (isEditMode) {
        await editCategory({ categoryData, categoryId: selectedCategory._id });
        handleCancel();
      } else {
        await createCategory(categoryData);
      }
      setIsModalVisible(false);
      form.resetFields();
      setImage('');
    } catch (error) {
      if (error.errorFields) {
        message.error('Please fix the validation errors');
        return;
      }

      console.error('Category operation failed:', error);
      message.error(error.message || modalConfig.errorMessage);
    }
  }, [form, image, isEditMode, editCategory, createCategory, modalConfig, setIsModalVisible]);

  const handleCancel = useCallback(() => {
    form.resetFields();
    setImage('');
    onCancel();
    console.log('Modal cancelled');
  }, [form, onCancel]);

  const handleAvatarUpload = (url) => {
    setImage(url);
  };

  const modalFooter = useMemo(
    () => [
      <Flex key="footer" className="px-4 justify-end gap-3">
        <Button key="cancel" onClick={handleCancel} disabled={isLoading}>
          Cancel
        </Button>
        <Button key="submit" type="primary" loading={isLoading} onClick={handleSubmit} icon={modalConfig.icon}>
          {modalConfig.submitText}
        </Button>
      </Flex>,
    ],
    [handleCancel, handleSubmit, isLoading, modalConfig]
  );

  return (
    <Modal
      title={
        <Flex align="center" gap={8} className="px-5 font-medium">
          {modalConfig.title}
        </Flex>
      }
      open={visible}
      onOk={handleSubmit}
      onCancel={handleCancel}
      onClose={handleCancel}
      width={480}
      centered
      maskClosable={false}
      destroyOnClose
      footer={modalFooter}
    >
      <Divider style={{ margin: '12px 0' }} />

      <Form form={form} layout="vertical" name="categoryForm" className="p-4" requiredMark={false} preserve={false}>
        <Form.Item name="name" label="Category Name" rules={FORM_VALIDATION_RULES.name}>
          <Input placeholder="Enter category name" maxLength={50} showCount />
        </Form.Item>

        <Form.Item name="description" label="Description" rules={FORM_VALIDATION_RULES.description}>
          <TextArea placeholder="Enter category description" rows={3} maxLength={200} showCount />
        </Form.Item>

        <Form.Item name="type" label="Category Type" rules={FORM_VALIDATION_RULES.type}>
          <Select placeholder="Select category type" options={CATEGORY_TYPES} showSearch optionFilterProp="label" />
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
          <AvatarUpload onUploadSuccess={handleAvatarUpload} />
        </Form.Item>
      </Form>

      <Divider style={{ margin: '12px 0' }} />
    </Modal>
  );
};

export default AddCategoryModal;
