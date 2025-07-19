import React, { useEffect, useState } from 'react';
import { Table, Button, Card, Flex, Space, message, Avatar, Tag } from 'antd';

import { EditOutlined, EyeOutlined, PlusOutlined } from '@ant-design/icons';

import AddCategoryModal from './modules/AddCategoryModal';
import api from '../../../services/apiServices';
import DeleteWithConfirmation from '../../../components/DeleteWithConfirmation';
import { useDashboardStore } from '../../../store/index';
import { deleteSubCategory, fetchCategories } from './apis';
import AddSubCategoryModal from './modules/AddSubCategoryModal';
import { useNavigate } from 'react-router-dom';
import { useCategories } from '../../../hooks/queries/useCategory';

const Category = () => {
  const navigate = useNavigate();
  // const { setCategories, categories } = useDashboardStore();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isSubCategoryModalVisible, setIsSubCategoryModalVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);

  const { data, isLoading: loading } = useCategories({ level: 1, type: 'service' });
  const categories = data?.categories || [];

  const columns = [
    {
      dataIndex: `image`,
      width: 80,
      render: (value) => <Avatar src={value} size={35} />,
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      width: 300,
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      width: 500,
    },
    {
      title: 'Category Type',
      dataIndex: 'type',
      key: 'description',
      width: 200,
      render: (value) => <Tag color={value === 'service' ? 'blue' : 'green'}>{value}</Tag>,
    },
    {
      title: 'Sub Categories',
      dataIndex: 'totalSubcategories',
      width: 200,
      sorter: (a, b) => a.totalSubcategories - b.totalSubcategories,
    },
    {
      title: 'Action',
      width: 100,
      render: (_, record) => (
        <Space size="small">
          <Button size="small" icon={<EyeOutlined />} onClick={() => navigate(`/categories/${record._id}`)} />

          <Button
            size="small"
            onClick={() => {
              setSelectedCategory(record);
              setIsModalVisible(true);
            }}
            icon={<EditOutlined />}
          />

          <DeleteWithConfirmation
            onConfirm={() =>
              api.delete(`/category/delete/${record._id}`).then(() => {
                fetchCategories(setCategories);
                message.success('Category deleted successfully');
              })
            }
          />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Card
        title="Services Categories"
        style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}
        styles={{ body: { padding: 0 } }}
        extra={
          <Flex gap={8}>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                setSelectedCategory(null);
                setIsModalVisible(true);
              }}
            >
              Add Category
            </Button>
          </Flex>
        }
      >
        <Table dataSource={categories} columns={columns} bordered loading={loading} />
      </Card>

      <AddCategoryModal
        visible={isModalVisible}
        setIsModalVisible={setIsModalVisible}
        onCancel={() => setIsModalVisible(false)}
        setLoading={() => {}}
        loading={loading}
        onAdd={(newCategory) => {
          setCategories([...categories, { key: String(categories.length + 1), ...newCategory }]);
          setIsModalVisible(false);
        }}
        selectedCategory={selectedCategory}
        modalType={selectedCategory ? 'Edit' : 'Add'}
      />

      <AddSubCategoryModal
        visible={isSubCategoryModalVisible}
        setIsModalVisible={setIsSubCategoryModalVisible}
        onCancel={() => setIsSubCategoryModalVisible(false)}
        setLoading={() => {}}
        loading={loading}
        selectedSubCategory={selectedSubCategory}
        modalType={selectedSubCategory ? 'Edit' : 'Add'}
      />
    </div>
  );
};

export default Category;
