import { Button, Flex } from 'antd';

import { useNavigate } from 'react-router-dom';
import ProductAddForm from '../../../../components/product/ProductAddForm';

const AddProduct = () => {
  const navigate = useNavigate();
  return (
    <Flex vertical gap={16}>
      <Button onClick={() => navigate(-1)}>Back</Button>
      <ProductAddForm />
    </Flex>
  );
};

export default AddProduct;
