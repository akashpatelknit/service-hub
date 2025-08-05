import { useEffect, useState } from 'react';
import { capitalize } from 'lodash';
import { useNavigate } from 'react-router-dom';

import { EditOutlined, EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { Table, Button, Card, Flex, Space, Avatar, Tag, Switch, message } from 'antd';

import AddCategoryModal from './modules/AddCategoryModal';
import DeleteWithConfirmation from '../../../components/DeleteWithConfirmation';

import { useCategories } from '../../../hooks/queries/useCategory';
import { useDeleteCategory, useUpdateCategory } from '../../../hooks/mutations/useCategoryMutation';

const Category = () => {
  const navigate = useNavigate();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const { data, isLoading: loading } = useCategories({ level: 1, type: 'service' });
  const { mutateAsync: editCategory, isPending: isUpdating, reset } = useUpdateCategory(selectedCategory?._id);
  const { mutateAsync: deleteCategory } = useDeleteCategory();
  const categories = data?.categories || [];

  const columns = [
    {
      title: 'Icon',
      dataIndex: `image`,
      render: (value) => <Avatar src={value} shape="square" size={35} />,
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
      render: (value) => <Tag color={value === 'service' ? 'blue' : 'green'}>{capitalize(value)}</Tag>,
    },
    {
      title: 'Status',
      dataIndex: 'isActive',
      key: 'isActive',
      width: 100,
      render: (value, record) => (
        <Switch
          defaultChecked={value}
          disabled={isUpdating}
          onChange={(checked) =>
            editCategory({ categoryData: { isActive: checked }, categoryId: record._id }).then(() =>
              message.success('Status updated successfully')
            )
          }
        />
      ),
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
          <DeleteWithConfirmation onConfirm={() => deleteCategory(record._id)} />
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
        <Table dataSource={categories} columns={columns} bordered loading={loading} size="small" />
      </Card>

      <AddCategoryModal
        visible={isModalVisible}
        setIsModalVisible={setIsModalVisible}
        onCancel={() => {
          setIsModalVisible(false);
          setSelectedCategory(null);
          reset();
        }}
        selectedCategory={selectedCategory}
      />
    </div>
  );
};

export default Category;
