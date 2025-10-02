import CategoryStats from '@/components/stats/CategoryStats';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/table/DataTable';
import useCategoryContainer from '@/hooks/category/useCategoryContainer';
import { Button, Drawer, Space } from 'antd';
import { FilterOutlined, PlusOutlined } from '@ant-design/icons';
import CategoryForm from '@/components/forms/CategoryForm';
import { useParams } from 'react-router-dom';
import { useDataFetch } from '@/hooks/useData';
import { ENDPOINTS } from '@/apis/endpoints';

const SubCategoryContainer = ({ type }) => {
  const { categoryId } = useParams();

  const {
    data,
    isLoading: loading,
    refetch,
  } = useDataFetch(ENDPOINTS.CATEGORIES.ALL_CATEGORIES, {
    params: {
      level: 2,
      type: 'service',
      parentCategory: categoryId,
    },
  });

  const { columns, toggleModal, isOpen, selectedCategory, getStatistics, setSelectedCategory } =
    useCategoryContainer(refetch);

  const categories = data?.categories || [];

  const stats = getStatistics(categories);

  return (
    <div className="space-y-4">
      <PageHeader
        title={<span className="capitalize">{type} Subcategory Management</span>}
        subtitle={`Manage your ${type?.toLowerCase() || 'categories'}`}
        actions={
          <Space>
            <Button icon={<FilterOutlined />}>Filter</Button>
            <Button type="primary" onClick={toggleModal}>
              <PlusOutlined /> Add Category
            </Button>
          </Space>
        }
      />

      <CategoryStats stats={stats} />

      <DataTable tableData={categories} columns={columns} loading={loading} isScroll={false} />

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
            setSelectedCategory(null);
            refetch();
          }}
          showFooter={true}
          className="p-4"
        />
      </Drawer>
    </div>
  );
};

export default SubCategoryContainer;
