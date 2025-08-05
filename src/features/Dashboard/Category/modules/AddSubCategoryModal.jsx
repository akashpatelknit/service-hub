import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Button, Modal, Form, Input, Flex, Divider, message, Select } from 'antd';
import { useParams } from 'react-router-dom';
import KeywordsInput from './KeywordsInput';
import { useCreateCategory, useUpdateCategory } from '../../../../hooks/mutations/useCategoryMutation';
import { AvatarUpload } from '../../../../components/AntdImageUploader';

import { PlusOutlined, EditOutlined } from '@ant-design/icons';

const { TextArea } = Input;

const AddSubCategoryModal = ({ visible, onCancel, setIsModalVisible, selectedSubCategory, parentCategory }) => {
  const { categoryId } = useParams();
  const [form] = Form.useForm();
  const [image, setImage] = useState('');
  const [keywords, setKeywords] = useState([]);

  const { mutateAsync: createCategory, isPending: isCreating } = useCreateCategory();
  const { mutateAsync: editCategory, isPending: isUpdating } = useUpdateCategory();

  const isLoading = isCreating || isUpdating;
  const isEditMode = Boolean(selectedSubCategory?._id);

  const modalConfig = useMemo(
    () => ({
      title: isEditMode ? 'Update Sub Category' : 'Add Sub Category',
      icon: isEditMode ? <EditOutlined /> : <PlusOutlined />,
      submitText: isEditMode ? 'Update' : 'Create',
      successMessage: isEditMode ? 'Sub Category updated successfully' : 'Sub Category created successfully',
      errorMessage: isEditMode ? 'Failed to update sub category' : 'Failed to create sub category',
    }),
    [isEditMode]
  );

  const handleSubmit = useCallback(async () => {
    try {
      const values = await form.validateFields();
      const categoryData = { ...values, image, level: 2, type: 'service' };

      if (isEditMode) {
        await editCategory({ categoryData, categoryId: selectedSubCategory._id });
        handleCancel();
      } else {
        await createCategory({ ...categoryData, parentCategory: categoryId });
      }

      message.success(modalConfig.successMessage);
      setIsModalVisible(false);
      form.resetFields();
      setImage('');
    } catch (error) {
      if (error.errorFields) {
        message.error('Please fix the validation errors');
        return;
      }
      console.error('Category operation failed:', error);
      message.error(error.message);
    }
  }, [form, image, isEditMode, editCategory, createCategory, modalConfig, setIsModalVisible]);

  useEffect(() => {
    if (selectedSubCategory?._id && isEditMode) {
      form.setFieldsValue({
        name: selectedSubCategory.name,
        description: selectedSubCategory.description,
        type: selectedSubCategory.type,
      });
      setImage(selectedSubCategory.image);
      if (selectedSubCategory.keywords) {
        setKeywords(selectedSubCategory?.keywords);
      }
    } else {
      form.resetFields();
      setImage('');
      setKeywords([]);
    }
  }, [selectedSubCategory, visible]);

  const handleAvatarUpload = (url) => {
    setImage(url);
  };

  const handleCancel = useCallback(() => {
    form.resetFields();
    setImage('');
    onCancel();
    console.log('Modal cancelled');
  }, [form, onCancel]);

  return (
    <Modal
      title={<span className="px-5 font-medium">{modalConfig.title}</span>}
      open={visible}
      onCancel={onCancel}
      width={400}
      centered
      footer={[
        <Flex className="px-4 justify-end gap-3" key="footer">
          <Button key="back" onClick={onCancel}>
            Cancel
          </Button>
          <Button key="submit" type="primary" loading={isLoading} disabled={isLoading} onClick={handleSubmit}>
            {modalConfig.submitText}
          </Button>
        </Flex>,
      ]}
    >
      <Divider style={{ margin: '10px 0px' }} />
      <Form form={form} layout="vertical" name="form_in_modal" className="p-4">
        <Form.Item
          label="Category"
          rules={[{ required: true, message: 'Please input the category name!' }]}
          className="mb-3"
        >
          <Input disabled placeholder={isEditMode ? selectedSubCategory?.parentCategory?.name : parentCategory?.name} />
        </Form.Item>
        <Form.Item
          name="name"
          label="Name"
          rules={[{ required: true, message: 'Please input the category name!' }]}
          className="mb-3"
        >
          <Input placeholder="Enter name" />
        </Form.Item>
        <Form.Item
          name="description"
          label="Description"
          rules={[{ required: true, message: 'Please input the description!' }]}
          className="mb-3"
        >
          <TextArea autoSize placeholder="Enter description." rows={2} />
        </Form.Item>
        <KeywordsInput keywords={keywords} setKeywords={setKeywords} />
        <Flex className="mt-3">
          <AvatarUpload onUploadSuccess={handleAvatarUpload} />
        </Flex>
      </Form>
      <Divider style={{ margin: '10px 0px' }} />
    </Modal>
  );
};

export default AddSubCategoryModal;
