import CategoryStates from '@/components/category/CategoryStates';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/table/DataTable';
import useCategoryContainer from '@/hooks/category/useCategoryContainer';
import { useCategories } from '@/hooks/queries/useCategory';
import { Button, Drawer, Space } from 'antd';
import { FilterOutlined } from '@ant-design/icons';
import CategoryForm from '@/components/forms/CategoryForm';

const CategoryContainer = ({ type }) => {
  const { columns, toggleModal, isOpen, selectedCategory, setSelectedCategory, getFilteredCategories, getStatistics } =
    useCategoryContainer();

  const { data, isLoading: loading } = useCategories({ level: 1, type });
  const categories = data?.categories || [];

  const tableData = getFilteredCategories(categories);
  const stats = getStatistics(categories);

  return (
    <div className="space-y-4">
      <PageHeader
        title="Category Management"
        subtitle={`Manage your ${type?.toLowerCase() || 'categories'}`}
        actions={
          <Space>
            <Button type="primary" onClick={toggleModal}>
              Add Category
            </Button>
            <Button icon={<FilterOutlined />}>Filter</Button>
          </Space>
        }
      />

      <CategoryStates stats={stats} />

      <DataTable tableData={tableData} columns={columns} loading={loading} isScroll={false} />

      <Drawer
        title={selectedCategory ? 'Edit Category' : 'Create New Category'}
        open={isOpen}
        onClose={() => {
          toggleModal();
        }}
        width={500}
      >
        <CategoryForm
          category={selectedCategory}
          onSuccess={() => {
            toggleModal();
          }}
          showFooter={true}
          className="p-4"
        />
      </Drawer>
    </div>
  );
};

export default CategoryContainer;
