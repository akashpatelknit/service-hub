import { Button, Card, Input, Space, Table } from 'antd';
import { ProductColumn, ProductImageColumn } from '../../components/common/Columns';
import DeleteWithConfirmation from '../../components/DeleteWithConfirmation';
import { useNavigate } from 'react-router-dom';
import DateRange from '../../components/DateRange';
import { deleteProduct } from './apis';

import { CloudDownloadOutlined, EditOutlined, EyeOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import useGetOptions from '../../utils/hooks/useGetOption';
import InputField from '../common/InputField';
import { useMemo, useState } from 'react';

const ProductTable = ({ dateRange, setDateRange, tableData, handleFetchProducts, loading, setFilterOptions }) => {
  const navigate = useNavigate();
  const { productCategoryOptions } = useGetOptions();
  const [searchText, setSearchText] = useState('');

  const columns = [
    ProductImageColumn(),
    ProductColumn(),
    {
      title: 'Brand',
      dataIndex: 'manufacturer',
      key: 'manufacturer',
      render: (manufacturer) => manufacturer?.name,
    },
    {
      title: 'Price',
      dataIndex: 'price',
      render: (price) => `₹ ${price}`,
      sorter: (a, b) => a.price - b.price,
    },
    {
      title: 'Stock',
      dataIndex: 'stock',
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      render: (category) => category?.name,
    },
    {
      title: 'Total Sold',
      dataIndex: 'totalSold',
      key: 'totalSold',
      sorter: (a, b) => a.totalSold - b.totalSold,
    },
    {
      title: 'Rating',
      dataIndex: 'totalRatings',
      key: 'totalRatings',
      sorter: (a, b) => a.totalRatings - b.totalRatings,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space size="small">
          <Button icon={<EyeOutlined />} size="small" onClick={() => navigate(`/products/${record._id}`)} />
          <Button icon={<EditOutlined />} size="small" onClick={() => navigate(`/products/edit/${record._id}`)} />
          <DeleteWithConfirmation
            title="product"
            onConfirm={() => deleteProduct(record?._id).then(() => handleFetchProducts())}
          />
        </Space>
      ),
      width: '10%',
    },
  ];

  const filteredData = useMemo(() => {
    if (!tableData) return [];
    if (!searchText) return tableData;
    return tableData.filter((item) => {
      return (
        item?.name.toLowerCase().includes(searchText.toLowerCase()) ||
        item?.manufacturer?.name.toLowerCase().includes(searchText.toLowerCase())
      );
    });
  }, [tableData, searchText]);

  return (
    <div>
      <Card
        title="Product List"
        extra={
          <Space size="middle">
            <Input
              placeholder="Search Product by name"
              style={{ width: 250 }}
              prefix={<SearchOutlined className="text-[#b2b2b2]" />}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <InputField
              fieldType="select"
              name="category"
              options={productCategoryOptions}
              className="mb-0 w-[180px]"
              label=""
              onChange={(value) => setFilterOptions((prev) => ({ ...prev, category: value }))}
            />
            <DateRange dateRange={dateRange} setDateRange={setDateRange} />
            <Button icon={<CloudDownloadOutlined />} onClick={() => navigate('/products')}>
              Export
            </Button>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/products/add')}>
              Add Product
            </Button>
          </Space>
        }
        styles={{ body: { padding: 0 }, header: { padding: 16 } }}
        className="border-[#d9d9d9] overflow-hidden"
      >
        <Table columns={columns} dataSource={filteredData} size="small" bordered loading={loading} />
      </Card>
    </div>
  );
};

export default ProductTable;
