import React, { useEffect, useState } from 'react';
import { Form, Input, InputNumber, Select, Button, Switch, Card, message, Divider } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import { useDashboardStore } from '../../../store';
import { fetchServiceById, searchVendor } from '../../../services/api';
import {
  addService,
  fetchAllChildrenCategoryById,
  fetchCategories,
  fetchSubCategoryById,
  updateService,
} from '../apis';
import { useServiceStore } from '../store';

const AddServiceForm = () => {
  const { setSearchedVendors, searchVendors } = useDashboardStore();

  const {
    serviceDetail,
    setServiceDetail,
    categories,
    subCategories,
    childrenCategories,
    setCategories,
    setSubCategories,
    setChildrenCategories,
  } = useServiceStore();

  const { id } = useParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [selectedVendor, setSelectedVendor] = useState('');
  const [loading, setLoading] = useState(false);
  const [subcategoriesLoading, setSubcategoriesLoading] = useState(false);
  const [childrenCategoriesLoading, setChildrenCategoriesLoading] = useState(false);
  const [subcategoriesOptions, setSubcategoriesOptions] = useState([]);

  const handleChangeCategory = (value) => {
    const selectedCategory = categories.find((item) => item._id === value);
    setSubcategoriesOptions(selectedCategory?.subcategories);
  };

  const onFinish = (values) => {
    if (id) {
      updateService(id, { ...values, vendor: selectedVendor }).then((res) => {
        message.success('Service added successfully');
        fetchServiceById(id, setserviceDetail);
      });
    } else {
      addService({ ...values, vendor: selectedVendor }).then((res) => {
        message.success('Service updated successfully');
        form.resetFields();
        selectedVendor('');
      });
    }
  };

  useEffect(() => {
    if (serviceDetail) {
      setSelectedVendor(serviceDetail?.vendor);
    }
  }, [serviceDetail]);

  useEffect(() => {
    fetchCategories(setCategories, 'service');
    searchVendor(setSearchedVendors);
  }, []);

  useEffect(() => {
    if (id) {
      fetchServiceById(id, setServiceDetail);
    } else {
      setServiceDetail({});
      form.resetFields();
      setSelectedVendor('');
    }
  }, [id]);

  const handleCategoryChange = (value) => {
    setSubcategoriesLoading(true);
    fetchSubCategoryById(value, setSubCategories).finally(() => setSubcategoriesLoading(false));
  };

  const handleSubCategoryChange = (value) => {
    setChildrenCategoriesLoading(true);
    fetchAllChildrenCategoryById(value, setChildrenCategories).finally(() => setChildrenCategoriesLoading(false));
  };

  return (
    <>
      <Card
        className="w-full mx-auto bg-white  border-[#d9d9d9]"
        title={`${id ? 'Edit' : 'Add'} Service Request`}
        styles={{ body: { padding: 0 }, header: { padding: 16 } }}
      >
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 16,
              padding: 16,
            }}
          >
            <Form.Item
              label="Service Category"
              name="serviceCategory"
              rules={[{ required: true, message: 'Please select a category!' }]}
            >
              <Select
                options={categories.map((item) => ({
                  value: item._id,
                  label: item.name,
                }))}
                allowClear
                showSearch
                placeholder="Select Service Category"
                onChange={(value) => handleCategoryChange(value)}
              />
            </Form.Item>
            <Form.Item
              label="Service Sub Category"
              name="serviceSubCategory"
              rules={[{ required: true, message: 'Please select a category!' }]}
            >
              <Select
                options={subCategories?.map((item) => ({
                  value: item._id,
                  label: item.name,
                }))}
                allowClear
                showSearch
                placeholder="Select Service Category"
                loading={subcategoriesLoading}
                onChange={(value) => handleSubCategoryChange(value)}
              />
            </Form.Item>
            <Form.Item
              label="Service Children Category"
              name="serviceChildrenCategory"
              rules={[{ required: true, message: 'Please select a category!' }]}
            >
              <Select
                options={childrenCategories?.map((item) => ({
                  value: item._id,
                  label: item.name,
                }))}
                allowClear
                showSearch
                placeholder="Select Service Category"
                loading={childrenCategoriesLoading}
              />
            </Form.Item>

            <Form.Item label="Vendor" name="vendor" rules={[{ required: true, message: 'Please select a vendor!' }]}>
              <Select
                options={searchVendors}
                showSearch
                placeholder="Select Vendor"
                onSelect={(value) => setSelectedVendor(value)}
              />
            </Form.Item>
            {/* <Form.Item
              label="Service Price"
              name="price"
              rules={[{ required: true, message: 'Please input the price!' }]}
            >
              <InputNumber min={0} placeholder="Service price" className="w-full" />
            </Form.Item> */}
            {/* <Form.Item label="Discount Price" name="discountPrice">
              <InputNumber min={0} className="w-full" placeholder="Discount price" />
            </Form.Item> */}
          </div>
          <Form.Item>
            <Button type="primary" htmlType="submit" className="w-fit ml-4">
              {id ? 'Update' : 'Submit'} Request
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </>
  );
};

export default AddServiceForm;
