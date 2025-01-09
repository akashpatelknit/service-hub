import { Button, Card, Flex, Table } from 'antd'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const VendorServiceTable = () => {
    const navigate = useNavigate()
    return (
        <Card
            title="Vendor Services"
            style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}
            bodyStyle={{
                padding: 0
            }}
            extra={
                <Flex gap={8}>
                    <Button
                        type="primary"
                        onClick={() => navigate('/vendor/1/service/add')}>
                        Add Service
                    </Button>
                    <Button>View All </Button>
                </Flex>
            }>
            <Table
                columns={[
                    {
                        title: 'Name',
                        dataIndex: 'name',
                        key: 'name'
                    },
                    {
                        title: 'Service',
                        dataIndex: 'service',
                        key: 'service'
                    },
                    {
                        title: 'Location',
                        dataIndex: 'price',
                        key: 'price'
                    }
                ]}
                bordered
                dataSource={Array(5).fill({
                    key: '1',
                    profile: '',
                    name: 'John Doe',
                    service: 'Service Name',
                    price: 'Location'
                })}
                pagination={false}
            />
        </Card>
    )
}

export default VendorServiceTable
