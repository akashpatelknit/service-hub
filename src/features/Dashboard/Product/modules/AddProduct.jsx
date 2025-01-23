import { Button, Flex } from 'antd'

import { LeftOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import ProductForm from './ProductForm'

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
