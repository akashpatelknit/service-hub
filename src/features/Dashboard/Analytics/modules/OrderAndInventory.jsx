import React from 'react'
import { Card, Row, Col } from 'antd'
import { Pie, Column } from '@ant-design/plots'

const OrderInventoryAnalytics = () => {
    // Order Status Data (for Pie Chart)
    const orderData = [
        { type: 'Pending', value: 40 },
        { type: 'Shipped', value: 25 },
        { type: 'Delivered', value: 90 },
        { type: 'Canceled', value: 10 }
    ]

    // Inventory Stock Data (for Bar Chart)
    const stockData = [
        { product: 'Product A', stock: 150 },
        { product: 'Product B', stock: 90 },
        { product: 'Product C', stock: 60 },
        { product: 'Product D', stock: 30 }
    ]

    // Pie Chart Configuration
    const orderConfig = {
        appendPadding: 10,
        data: orderData,
        angleField: 'value',
        colorField: 'type',
        radius: 0.5,
        label: {
            type: 'inner',
            offset: '-30%',
            content: ({ percent }) => `${(percent * 100).toFixed(0)}%`,
            style: { fontSize: 14, textAlign: 'center' }
        },
        interactions: [{ type: 'element-active' }]
    }

    // Bar Chart Configuration
    const stockConfig = {
        data: stockData,
        xField: 'product',
        yField: 'stock',
        columnWidthRatio: 0.6,
        label: { position: 'middle', style: { fill: '#FFFFFF' } }
    }

    return (
        <Row gutter={16}>
            {/* Order Status Chart */}
            <Col span={12}>
                <Card title="Order Status Overview">
                    <Pie {...orderConfig} />
                </Card>
            </Col>

            {/* Inventory Stock Chart */}
            <Col span={12}>
                <Card title="Inventory Stock Levels">
                    <Column {...stockConfig} />
                </Card>
            </Col>
        </Row>
    )
}

export default OrderInventoryAnalytics
