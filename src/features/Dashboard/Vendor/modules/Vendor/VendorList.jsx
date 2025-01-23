import React, { useEffect, useState } from 'react'
import { Table, Button, DatePicker, Popover, Space, Card, Flex, Input } from 'antd'
import { EditOutlined, DeleteOutlined, EyeOutlined, PlusOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { DateColumn, PhoneNoColumn, ProfileImageColumn, StatusColumn, VendorNameColumn } from '../../../../../components/common/Columns'

import dayjs from 'dayjs'
import api from '../../../../../services/apiServices'
import DateRange from '../../../../../components/DateRange'
import StatusTag from '../../../../../components/StatusTag'
import { useVendorStore } from '../../store'
import { fetchVendors } from '../../apis'

const VendorList = () => {
    const navigate = useNavigate()
    const { vendors, setVendors, loading, setLoading } = useVendorStore()
    const [data, setData] = useState([])
    const [tableData, setTableData] = useState([])
    const [search, setSearch] = useState('')
    const [dateRange, setDateRange] = useState([dayjs().subtract(6, 'day').startOf('day'), dayjs().endOf('day')])

    useEffect(() => {
        if (search.length > 0) {
            const filteredData = data.filter((item) => {
                return item.firstName.toLowerCase().includes(search.toLowerCase())
            })
            setTableData(filteredData)
        } else {
            fetchVendors(dateRange[0], dateRange[1], setVendors, setLoading)
        }
    }, [search, dateRange])

    return (
        <Card
            title="Vendor List"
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
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={() => navigate('/vendor/add')}>
                        Add Vendor
                    </Button>
                </Flex>
            }
            bodyStyle={{ padding: 0 }}
            style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}>
            <Table
                columns={[
                    ProfileImageColumn(),
                    DateColumn(),
                    VendorNameColumn(),
                    {
                        title: 'Service',
                        dataIndex: 'service',
                        key: 'service'
                    },
                    {
                        ...StatusColumn('Account Status', 'isVerified'),
                        render: (isVerified) => <StatusTag status={isVerified ? 'verified' : 'unverified'} />
                    },
                    {
                        ...StatusColumn('KYC Status', 'kycStatus'),
                        render: (kycStatus) => <StatusTag status={kycStatus} />
                    },
                    {
                        title: 'Action',
                        dataIndex: 'action',
                        width: '15%',
                        render: (_, record) => (
                            <Flex gap={8}>
                                <Button
                                    icon={<EyeOutlined />}
                                    onClick={() => navigate(`/vendor/${record._id}`)}
                                />
                                <Button
                                    icon={<EditOutlined />}
                                    onClick={() => navigate(`/vendor/edit/${record?._id}`)}
                                />
                                <Button
                                    danger
                                    icon={<DeleteOutlined />}
                                />
                            </Flex>
                        )
                    }
                ]}
                bordered
                size="small"
                dataSource={vendors}
                loading={loading}
            />
        </Card>
    )
}

export default VendorList
