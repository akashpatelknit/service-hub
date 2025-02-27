import { Button, Flex } from 'antd';

import { useNavigate } from 'react-router-dom';
import ProductForm from './ProductForm';
import ProductAddForm from '../../../../components/product/ProductAddForm';

const AddProduct = () => {
  const navigate = useNavigate();
  return (
    <Flex vertical gap={16}>
      <ProductAddForm />
    </Flex>
  );
};

export default AddProduct;
