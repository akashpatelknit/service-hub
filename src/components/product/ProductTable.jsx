import { Button, Card, message, Select, Space, Table } from 'antd';
import React, { useEffect, useState } from 'react';
import { TiPlusOutline } from 'react-icons/ti';
import dayjs from 'dayjs';
import {
  AmountColumn,
  BrandColumn,
  ProductCategoryColumn,
  ProductColumn,
  ProductIDColumn,
  ProductImageColumn,
  StockColumn,
} from '../../components/common/Columns';
import DeleteWithConfirmation from '../../components/DeleteWithConfirmation';
import { useNavigate } from 'react-router-dom';
import DateRange from '../../components/DateRange';
import { fetchAllProducts } from './apis';
import { useProductStore } from './store';

import { CloudDownloadOutlined, EditOutlined, EyeFilled, EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { CloudDownload } from 'lucide-react';

const ProductTable = () => {
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState([
    dayjs(new Date().setHours(0, 0, 0)),
    dayjs(new Date().setHours(23, 59, 59)),
  ]);
  const [tableData, setTableData] = useState([]);
  const [data, setData] = useState([]);
  const { products, setProducts, loading, setLoading } = useProductStore();

  useEffect(() => {
    fetchAllProducts(setProducts, setLoading);
  }, []);

  const handleDeleteProduct = (id) => {
    axios
      .delete(`/product/delete/${id}`)
      .then((res) => {
        message.success('Product deleted successfully');
        fetchAllProducts(setProducts, setLoading);
      })
      .catch((err) => {
        console.error('Error deleting product: ', err);
      });
  };

  const columns = [
    ProductImageColumn(),
    ProductColumn(),
    BrandColumn(),
    AmountColumn(),
    StockColumn(),
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
    },
    {
      title: 'Total Sold',
      dataIndex: 'totalSold',
      key: 'totalSold',
      sorter: (a, b) => a.totalSold - b.totalSold,
    },
    {
      title: 'Rating',
      dataIndex: 'rating',
      key: 'rating',
      sorter: (a, b) => a.rating - b.rating,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space size="small">
          <Button icon={<EyeOutlined />} size="small" onClick={() => navigate(`/products/${record._id}`)} />
          <Button icon={<EditOutlined />} size="small" onClick={() => navigate(`/products/edit/${record._id}`)} />
          <DeleteWithConfirmation title="product" onConfirm={() => handleDeleteProduct(record?._id)} />
        </Space>
      ),
      width: '10%',
    },
  ];

  return (
    <div>
      <Card
        title="Product List"
        extra={
          <Space size="middle">
            <Select placeholder="Select Category" />
            <Select placeholder="Select Brand" />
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
        <Table columns={columns} dataSource={products} size="small" bordered loading={loading} />
      </Card>
    </div>
  );
};

export default ProductTable;
