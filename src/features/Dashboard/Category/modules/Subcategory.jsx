import { useState } from 'react';
import { Table, Button, Card, Flex, Space, Avatar, Tag, Switch, message } from 'antd';

import { EditOutlined, EyeOutlined, PlusOutlined } from '@ant-design/icons';

import { useDashboardStore } from '../../../../store/index';
import { useNavigate, useParams } from 'react-router-dom';
import DeleteWithConfirmation from '../../../../components/DeleteWithConfirmation';
import AddSubCategoryModal from './AddSubCategoryModal';
import { useCategories, useCategoryById } from '../../../../hooks/queries/useCategory';
import { useDeleteCategory, useUpdateCategory } from '../../../../hooks/mutations/useCategoryMutation';

const Subcategory = () => {
  const navigate = useNavigate();
  const { categoryId } = useParams();
  const [category, setCategory] = useState(null);
  const [isSubCategoryModalVisible, setIsSubCategoryModalVisible] = useState(false);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);

  const { data, isLoading } = useCategories({ level: 2, type: 'service', parentCategory: categoryId });
  const { data: categoryData } = useCategoryById(categoryId);
  const { mutateAsync: editCategory, isPending: isUpdating } = useUpdateCategory();
  const { mutateAsync: deleteCategory } = useDeleteCategory();
  const subCategoriesData = data?.categories || [];

  const subCategoryColumns = [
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
      width: 700,
    },
    {
      title: 'Status',
      dataIndex: 'isActive',
      key: 'isActive',
      width: 100,
      render: (value, record) => (
        <Switch
          // checkedChildren="Active"
          // unCheckedChildren="Inactive"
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
          <Button
            size="small"
            icon={<EyeOutlined />}
            onClick={() => navigate(`/categories/${categoryId}/${record?._id}`)}
          />

          <Button
            size="small"
            onClick={() => {
              setSelectedSubCategory(record);
              setIsSubCategoryModalVisible(true);
            }}
            icon={<EditOutlined />}
          />

          <DeleteWithConfirmation onConfirm={() => deleteCategory(record._id)} />
        </Space>
      ),
    },
  ];

  return (
    <Card
      title={
        <Flex gap={8} align="center">
          <span>Subcategories</span>
          <Tag color="blue" bordered={false} style={{ padding: '4px' }}>
            {category?.name}
          </Tag>
        </Flex>
      }
      style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}
      styles={{ body: { padding: 0 } }}
      extra={
        <Flex gap={8}>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setSelectedSubCategory(null);
              setIsSubCategoryModalVisible(true);
            }}
          >
            Add Sub Category
          </Button>
        </Flex>
      }
    >
      <Table dataSource={subCategoriesData} columns={subCategoryColumns} bordered loading={isLoading} size="small" />
      <AddSubCategoryModal
        visible={isSubCategoryModalVisible}
        setIsModalVisible={setIsSubCategoryModalVisible}
        onCancel={() => setIsSubCategoryModalVisible(false)}
        selectedSubCategory={selectedSubCategory}
        parentCategory={categoryData?.category}
      />
    </Card>
  );
};

export default Subcategory;
