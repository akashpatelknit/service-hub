import React, { useEffect, useState } from 'react';
import { Table, Button, Card, Flex, Space, message, Avatar, Tag, Popover } from 'antd';

import { EditOutlined, EyeOutlined, PlusOutlined, RightOutlined } from '@ant-design/icons';

import { useDashboardStore } from '../../../../store/index';
import {
  deleteSubCategory,
  fetchAllChildrenCategory,
  fetchAllChildrenCategoryById,
  fetchCategories,
  fetchCategoryById,
  fetchSubCategories,
  fetchSubCategoryById,
} from '../apis';
import { useNavigate, useParams } from 'react-router-dom';
import DeleteWithConfirmation from '../../../../components/DeleteWithConfirmation';
import AddSubCategoryModal from './AddSubCategoryModal';
import AddChildrenCategoryModal from './AddChildrenCategory';
import { colors } from '../../../../utils/ui/tagColors';

const ChildrenCategory = () => {
  const { categoryId, subcategoryId } = useParams();
  const { childrenCategories, setChildrenCategories } = useDashboardStore();
  const [category, setCategory] = useState(null);
  const [subCategory, setSubCategory] = useState(null);
  const [isSubCategoryModalVisible, setIsSubCategoryModalVisible] = useState(false);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchAllChildrenCategoryById(subcategoryId, setChildrenCategories).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchCategoryById(categoryId, setCategory).finally(() => setLoading(false));
    setLoading(true);
    fetchSubCategoryById(subcategoryId, setSubCategory).finally(() => setLoading(false));
  }, [categoryId, subcategoryId]);

  const subCategoryColumns = [
    {
      dataIndex: `image`,
      width: 80,
      render: (value) => <Avatar src={value} size={40} />,
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      width: 300,
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      width: 200,
      render: (value) => `₹ ${value}`,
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
      key: 'description',
      width: 100,
      render: (value) => <Tag color={value ? 'green' : 'red'}>{value ? 'Active' : 'Inactive'}</Tag>,
    },
    {
      title: 'Keywords',
      dataIndex: 'keywords',
      key: 'description',
      width: 400,
      render: (keywords) => {
        if (!keywords || keywords.length === 0) return '-';

        const visibleKeywords = keywords.slice(0, 3);
        const hiddenKeywords = keywords.slice(3);

        return (
          <div>
            <Flex wrap="wrap" gap={8}>
              {visibleKeywords.map((keyword, index) => (
                <Tag key={index} className="w-fit mr-0" color={colors[index % colors.length]}>
                  {keyword}
                </Tag>
              ))}
            </Flex>
            {hiddenKeywords.length > 0 && (
              <Popover
                content={
                  <Flex wrap="wrap" gap={8} className="w-[400px]">
                    {hiddenKeywords.map((keyword, index) => (
                      <Tag key={index} className="w-fit mr-0" color={colors[(index + 3) % colors.length]}>
                        {keyword}
                      </Tag>
                    ))}
                  </Flex>
                }
                title="More Keywords"
                placement="left"
              >
                <div>
                  <Tag className=" cursor-pointer mt-2 text-blue-600">See More</Tag>
                </div>
              </Popover>
            )}
          </div>
        );
      },
    },
    {
      title: 'Action',
      width: 100,
      render: (_, record) => (
        <Space size="small">
          <Button
            size="small"
            onClick={() => {
              setSelectedSubCategory(record);
              setIsSubCategoryModalVisible(true);
            }}
            icon={<EditOutlined />}
          />
          <DeleteWithConfirmation
            onConfirm={() =>
              deleteSubCategory(record.parentId, record._id).then(() => {
                // fetchCategories(setSubCategories)
                message.success('Sub Category deleted successfully');
              })
            }
          />
        </Space>
      ),
    },
  ];

  return (
    <Card
      title={
        <Flex gap={8} align="center">
          <span>Available Services </span>
          <Tag color="blue" bordered={false} style={{ padding: '4px' }}>
            {category?.name}
          </Tag>
          <RightOutlined />
          <Tag color="orange" bordered={false} style={{ padding: '4px' }}>
            {subCategory?.name}
          </Tag>
        </Flex>
      }
      style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}
      bodyStyle={{
        padding: 0,
      }}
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
      <Table dataSource={childrenCategories} columns={subCategoryColumns} bordered loading={loading} size="small" />
      <AddChildrenCategoryModal
        visible={isSubCategoryModalVisible}
        setIsModalVisible={setIsSubCategoryModalVisible}
        onCancel={() => setIsSubCategoryModalVisible(false)}
        setLoading={setLoading}
        loading={loading}
        selectedSubCategory={selectedSubCategory}
        modalType={selectedSubCategory ? 'Edit' : 'Add'}
      />
    </Card>
  );
};

export default ChildrenCategory;
