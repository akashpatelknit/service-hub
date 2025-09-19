import CategoryStates from '@/components/category/CategoryStates';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/table/DataTable';
import useCategoryContainer from '@/hooks/category/useCategoryContainer';
import { useCategories } from '@/hooks/queries/useCategory';
import { Button, Drawer } from 'antd';

import { FilterOutlined } from '@ant-design/icons';
import React from 'react';

const CategoryContainer = ({ type }) => {
  const { columns, toggleModal, isOpen, selectedCategory, getFilteredCategories, getStatistics } =
    useCategoryContainer();
  const { data, isLoading: loading } = useCategories({ level: 1, type });
  const categories = data?.categories || [];
  const tableData = getFilteredCategories(categories);
  const stats = getStatistics(categories);
  return (
    <div className="space-y-4">
      <PageHeader
        title="Banner Management"
        subtitle="Manage your banners"
        actions={
          <div className="space-x-2">
            <Button type="primary" onClick={toggleModal}>
              Add Category
            </Button>
            <Button icon={<FilterOutlined />}>Filter</Button>
          </div>
        }
      />
      <CategoryStates stats={stats} />
      <DataTable tableData={tableData} columns={columns} loading={loading} isScroll={false} />

      <Drawer
        title="Create New Product"
        open={isOpen}
        onClose={() => {
          selectedCategory(null);
          toggleModal();
        }}
        width={820}
      >
        {/* <BannerForm /> */}
      </Drawer>
    </div>
  );
};

export default CategoryContainer;
