import React, { useEffect, useState } from 'react'
import { Table, Button, DatePicker, Popover, Space, Card, Flex, Input } from 'antd'
import { EditOutlined, DeleteOutlined, EyeOutlined, PlusOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { DateColumn, PhoneNoColumn, ProfileImageColumn, StatusColumn, VendorNameColumn } from '../../components/common/Columns'
import axios from 'axios'
import dayjs from 'dayjs'
import DateRange from '../../components/DateRange'
import StatusTag from '../../components/StatusTag'
import api from '../../services/apiServices'

const { RangePicker } = DatePicker

const VendorList = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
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
            handleGetKYCList()
        }
    }, [search, dateRange])

    const handleGetKYCList = () => {
        setLoading(true)
        api.get(`/vendor?gte=${dateRange[0]}&lte=${dateRange[1]}`)
            .then((res) => {
                setData(res.data.data)
                setTableData(res.data.data)
            })
            .catch((err) => {
                console.log(err)
            })
            .finally(() => {
                setLoading(false)
            })
    }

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
                dataSource={tableData}
                loading={loading}
            />
        </Card>
    )
}

export default VendorList
