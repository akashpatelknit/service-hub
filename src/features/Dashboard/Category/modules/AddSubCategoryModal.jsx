import React, { useEffect, useState } from 'react';
import { Button, Modal, Form, Input, Flex, Divider, message, Select } from 'antd';
import { useDashboardStore } from '../../../../store/index';
import { addSubCategory, editSubCategory, fetchSubCategories } from '../apis';
import ImageUploader from '../../../../components/UploadImage';
import { useGlobalStore } from '../../../../store/store';
import { useParams } from 'react-router-dom';
import KeywordsInput from './KeywordsInput';

const { TextArea } = Input;

const AddSubCategoryModal = ({ visible, onCancel, setIsModalVisible, modalType, selectedSubCategory }) => {
  const [form] = Form.useForm();
  const { categoryId } = useParams();
  const { setSubCategories } = useDashboardStore();
  const { categories } = useGlobalStore();
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);
  const [keywords, setKeywords] = useState([]);
  const handleOk = () => {
    form
      .validateFields()
      .then((values) => {
        setLoading(true);
        {
          selectedSubCategory?._id
            ? editSubCategory(selectedSubCategory?._id, { ...values, image, keywords })
                .then(() => {
                  fetchSubCategories(categoryId, setSubCategories);
                  message.success('Category updated successfully');
                  setIsModalVisible(false);
                })
                .finally(() => setLoading(false))
            : addSubCategory({ ...values, image, categoryId, keywords })
                .then(() => {
                  fetchSubCategories(categoryId, setSubCategories);
                  message.success('Category added successfully');
                  setIsModalVisible(false);
                })
                .finally(() => setLoading(false));
        }
      })
      .catch((info) => {
        console.log('Validate Failed:', info);
      });
  };

  useEffect(() => {
    if (selectedSubCategory?._id && modalType === 'Edit') {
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
      form.setFieldValue('categoryId', categoryId);
    }
  }, [selectedSubCategory, visible]);

  return (
    <Modal
      title={<span className="px-5 font-medium">{modalType} Sub Category</span>}
      open={visible}
      onOk={handleOk}
      onCancel={onCancel}
      width={400}
      centered
      footer={[
        <Flex className="px-4 justify-end gap-3" key="footer">
          <Button key="back" onClick={onCancel}>
            Cancel
          </Button>
          <Button key="submit" type="primary" loading={loading} disabled={loading} onClick={handleOk}>
            {selectedSubCategory?._id ? 'Update' : 'Add'}
          </Button>
        </Flex>,
      ]}
    >
      <Divider style={{ margin: '10px 0px' }} />
      <Form form={form} layout="vertical" name="form_in_modal" className="p-4">
        <Form.Item
          name="categoryId"
          label="Category"
          rules={[{ required: true, message: 'Please input the category name!' }]}
          className="mb-3"
        >
          <Select
            value={categoryId}
            options={categories.map((category) => ({
              label: category.name,
              value: category._id,
            }))}
            placeholder="Select category"
            disabled={categoryId}
          />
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
        {/* <Form.Item
                    name="type"
                    label="Category Type"
                    rules={[{ required: true, message: 'Please input the services IDs!' }]}>
                    <Select
                        style={{ width: '100%' }}
                        placeholder="Select services"
                        options={[
                            {
                                label: 'Service',
                                value: 'service'
                            },
                            {
                                label: 'Product',
                                value: 'product'
                            }
                        ]}
                        disabled={selectedSubCategory?._id}
                    />
                </Form.Item> */}

        <KeywordsInput keywords={keywords} setKeywords={setKeywords} />
        <Flex className="mt-3">
          <ImageUploader imageUrl={image} setImageUrl={setImage} />
        </Flex>
      </Form>
      <Divider style={{ margin: '10px 0px' }} />
    </Modal>
  );
};

export default AddSubCategoryModal;
