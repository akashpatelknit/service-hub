import { Card, Flex } from 'antd'
import React from 'react'
import VendorSettings from './modules/VendorSettings'

const Setting = () => {
    return (
        <Flex
            vertical
            gap={16}>
            <Card title="Vendor Settings">
                <VendorSettings />
            </Card>
            <Card title="Customer Settings"></Card>
            <Card title="Common Settings"></Card>
        </Flex>
    )
}

export default Setting
