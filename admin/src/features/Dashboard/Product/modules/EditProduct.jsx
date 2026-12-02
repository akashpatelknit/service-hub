import { useEffect, useState } from 'react';
import { Button, Flex } from 'antd';

import { useNavigate, useNavigation, useParams } from 'react-router-dom';

import ProductAddForm from '../../../../components/product/ProductAddForm';
import { fetchProductById } from '../../../../components/product/apis';
import { ArrowLeftOutlined } from '@ant-design/icons';

const EditProduct = () => {
  const params = useParams();
  const navigate = useNavigate();
  const [productDetails, setProductDetails] = useState(null);

  useEffect(() => {
    fetchProductById(params.id, setProductDetails);
  }, [params.id]);

  const refetchFormData = () => {
    fetchProductById(params.id, setProductDetails);
  };

  return (
    <Flex vertical gap={16}>
      <Button onClick={() => navigate(-1)} className="w-fit" icon={<ArrowLeftOutlined />}>
        Back
      </Button>
      <ProductAddForm productDetails={productDetails} type="update" refetchFormData={refetchFormData} />
    </Flex>
  );
};

export default EditProduct;
