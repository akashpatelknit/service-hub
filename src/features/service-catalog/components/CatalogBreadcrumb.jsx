import PropTypes from 'prop-types';
import { Breadcrumb } from 'antd';
import { HomeOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { useCategory } from '../hooks/useCategories';
import { useSubcategory } from '../hooks/useSubcategories';
import { useServiceGroup } from '../hooks/useServiceGroups';

// Drill-down trail for the 4-level hierarchy: Categories > Category > Subcategory > ServiceGroup.
// Pass only the ids relevant to how deep the current page is — each level after the first
// is optional and progressively deeper (categoryId, then +subcategoryId, then +serviceGroupId).
const CatalogBreadcrumb = ({ categoryId, subcategoryId, serviceGroupId }) => {
  const { data: category } = useCategory(categoryId);
  const { data: subcategory } = useSubcategory(subcategoryId);
  const { data: serviceGroup } = useServiceGroup(serviceGroupId);

  const items = [
    { title: <Link to="/categories"><HomeOutlined /> Categories</Link> },
  ];

  if (categoryId) {
    items.push({
      title: subcategoryId ? <Link to={`/categories/${categoryId}`}>{category?.name ?? '...'}</Link> : category?.name ?? '...',
    });
  }
  if (subcategoryId) {
    items.push({
      title: serviceGroupId ? (
        <Link to={`/categories/${categoryId}/${subcategoryId}`}>{subcategory?.name ?? '...'}</Link>
      ) : (
        subcategory?.name ?? '...'
      ),
    });
  }
  if (serviceGroupId) {
    items.push({ title: serviceGroup?.name ?? '...' });
  }

  return <Breadcrumb items={items} className="mb-4" />;
};

CatalogBreadcrumb.propTypes = {
  categoryId: PropTypes.string,
  subcategoryId: PropTypes.string,
  serviceGroupId: PropTypes.string,
};

export default CatalogBreadcrumb;
