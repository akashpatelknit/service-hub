import React, { useEffect, useState } from 'react'
import { Table, Button, DatePicker, Popover, Space, Card, Flex, Input, Popconfirm } from 'antd'
import { EditOutlined, DeleteOutlined, EyeOutlined, PlusOutlined, SendOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import dayjs from 'dayjs'
import DateRange from '../DateRange'
import AddNotificationModal from '../../features/notification/modules/AddNotificationModal'
import { DateColumn } from '../common/Columns'

const { RangePicker } = DatePicker

const NotificationTable = ({ column }) => {
    const navigate = useNavigate()
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(false)
    const [tableData, setTableData] = useState([])
    const [dateRange, setDateRange] = useState([dayjs().subtract(6, 'day').startOf('day'), dayjs().endOf('day')])

    useEffect(() => {
        handleGetNotification()
    }, [])

    const handleGetNotification = async () => {
        setLoading(true)
        try {
            const res = await axios.get('/admin/notification')
            setTableData(res.data)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <Card
            title="Notification List"
            extra={
                <Flex
                    align="center"
                    gap={8}>
                    <Input.Search
                        placeholder="Search Vendor"
                        style={{ width: 300 }}
                    />
                    <DateRange
                        dateRange={dateRange}
                        setDateRange={setDateRange}
                    />
                    <AddNotificationModal handleGetNotification={handleGetNotification} />
                </Flex>
            }
            bodyStyle={{ padding: 0 }}
            style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}>
            <Table
                columns={[
                    {
                        width: '5%',
                        dataIndex: 'image',
                        render: (value) => (
                            <img
                                src={value}
                                style={{
                                    width: 40,
                                    height: 40,
                                    borderRadius: '50%'
                                }}
                            />
                        )
                    },
                    ...column,
                    DateColumn(),
                    {
                        title: 'Actions',
                        dataIndex: 'actions',
                        key: 'actions',
                        width: 100,
                        render: (_, record) => (
                            <Space size="small">
                                <Popconfirm
                                    title="Delete Notification"
                                    description={`Are you sure you want to delete ${record?.type} notification?`}
                                    trigger="click">
                                    <Button
                                        type="primary"
                                        danger
                                        icon={<DeleteOutlined />}
                                        size="small"
                                        onClick={() => {}}
                                    />
                                </Popconfirm>
                                <Popconfirm
                                    title="Send Notification"
                                    description={`Are you sure you want to send ${record?.type} notification?`}
                                    trigger="click">
                                    <Button
                                        type="primary"
                                        icon={<SendOutlined />}
                                        size="small"
                                        onClick={() => {}}
                                    />
                                </Popconfirm>
                            </Space>
                        )
                    }
                ]}
                bordered
                size="small"
                dataSource={tableData}
                loading={loading}
            />
        </Card>
    )
}

export default NotificationTable
