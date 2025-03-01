import React, { useEffect, useState } from 'react';
import ProductTable from '../../../components/product/ProductTable';
import dayjs from 'dayjs';
import { fetchAllProducts } from '../../../components/product/apis';
import { productStats } from './utils/heplers/contants';
import { Flex } from 'antd';
import StatsCards from '../../../components/common/StatsCards';
import useGetOptions from '../../../utils/hooks/useGetOption';

const Product = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statsItems, setStatsItems] = useState(productStats);
  const [filterOptions, setFilterOptions] = useState([]);

  const [dateRange, setDateRange] = useState([
    dayjs(new Date().setHours(0, 0, 0)),
    dayjs(new Date().setHours(23, 59, 59)),
  ]);

  const handleFetchProducts = () => {
    fetchAllProducts(setProducts, setStatsItems, filterOptions, setLoading);
  };

  useEffect(() => {
    handleFetchProducts();
  }, [filterOptions]);

  return (
    <Flex vertical gap={16}>
      <StatsCards statsItems={statsItems} />
      <ProductTable
        dateRange={dateRange}
        setDateRange={setDateRange}
        tableData={products}
        handleFetchProducts={handleFetchProducts}
        loading={loading}
        setFilterOptions={setFilterOptions}
      />
    </Flex>
  );
};

export default Product;
