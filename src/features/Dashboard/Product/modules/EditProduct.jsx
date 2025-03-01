import { useEffect, useState } from 'react';
import { Flex } from 'antd';

import { useParams } from 'react-router-dom';

import ProductAddForm from '../../../../components/product/ProductAddForm';
import { fetchProductById } from '../../../../components/product/apis';

const EditProduct = () => {
  const params = useParams();
  const [productDetails, setProductDetails] = useState(null);

  useEffect(() => {
    fetchProductById(params.id, setProductDetails);
  }, [params.id]);

  return (
    <Flex vertical gap={16}>
      <ProductAddForm productDetails={productDetails} type="update" />
    </Flex>
  );
};

export default EditProduct;
