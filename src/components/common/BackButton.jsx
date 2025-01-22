import { Button } from 'antd'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { LeftOutlined } from '@ant-design/icons'

const BackButton = () => {
    const navigate = useNavigate()
    return (
        <Button
            icon={<LeftOutlined />}
            onClick={() => navigate(-1)}>
            Back
        </Button>
    )
}

export default BackButton
