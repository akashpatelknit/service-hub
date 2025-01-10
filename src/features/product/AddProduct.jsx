import { Button, Flex } from 'antd'
import ProductForm from '../../components/product/ProductForm'

import { LeftOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'

const AddProduct = () => {
    const navigate = useNavigate()
    return (
        <Flex
            vertical
            gap={16}>
            <Button
                className="w-fit"
                icon={<LeftOutlined />}
                onClick={() => navigate(-1)}>
                Back
            </Button>
            <ProductForm />
        </Flex>
    )
}

export default AddProduct
