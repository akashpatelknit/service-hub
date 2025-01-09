import { devicesTableData } from '../../lib/data'
import { DatePicker, Table, Button, Popconfirm, Card, Flex, Input } from 'antd'
import AddDeviceModal from './components/add-device-modal'
import { useState } from 'react'
import { DeleteOutlined } from '@ant-design/icons'
import { AmountColumn, DateColumn, LocationColumn, OrderNumberColumn, ProductColumn, StatusColumn } from '../../components/common/Columns'

const { RangePicker } = DatePicker

const Orders = () => {
    const [selectedList, setSelectedPatient] = useState([])
    const [selectedRowKeys, setSelectedRowKeys] = useState([])

    const onSelectChange = (newSelectedRowKeys) => {
        setSelectedRowKeys(newSelectedRowKeys)
        setSelectedPatient(newSelectedRowKeys) // Assuming you want to store selected row keys in the state
    }

    const rowSelection = {
        selectedRowKeys,
        onChange: onSelectChange
    }

    const columns = [
        DateColumn(),
        OrderNumberColumn(),
        ProductColumn(),
        AmountColumn(),
        StatusColumn(),
        LocationColumn(),
        {
            title: 'Action',
            width: '15%',
            render: (value) => (
                <span className="w-full flex items-center gap-2 whitespace-nowrap">
                    <AddDeviceModal type="Edit" />
                    <Popconfirm
                        title="Delete device."
                        description="Are you sure to delete device?"
                        onConfirm={confirm}
                        // onCancel={cancel}
                        okText="Yes"
                        cancelText="No">
                        <Button
                            icon={<DeleteOutlined />}
                            variant="outline"
                            danger
                            className="h-7 w-fit px-2 gap-1 shadow-none">
                            Delete
                        </Button>
                    </Popconfirm>
                </span>
            )
        }
    ]

    return (
        <div className="w-full flex flex-col gap-3">
            <Card
                bodyStyle={{ padding: 0 }}
                title="Order List"
                extra={
                    <Flex gap={8}>
                        <Input.Search placeholder="Search" />
                        <RangePicker />
                    </Flex>
                }>
                <Table
                    columns={columns}
                    dataSource={Array(10).fill({
                        date: '2021-10-10',
                        orderNumber: '123456',
                        product: 'Product Name',
                        amount: '1000',
                        status: 'Pending',
                        location: 'Location'
                    })}
                    bordered
                    footer={null}
                />
            </Card>
        </div>
    )
}

export default Orders
