import { Button, Card, Flex, Table } from 'antd'
import React from 'react'

const VendorProductTable = () => {
    return (
        <Card
            title="Vendor Products"
            extra={
                <Flex gap={8}>
                    <Button type="primary">Add Product</Button>
                    <Button>View All </Button>
                </Flex>
            }
            style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}
            bodyStyle={{
                padding: 0
            }}>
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

export default VendorProductTable
