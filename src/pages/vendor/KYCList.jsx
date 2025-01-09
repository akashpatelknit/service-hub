import React, { useEffect, useState } from 'react'
import { Table, Button, DatePicker, Popover, Space, Card, Flex, Input } from 'antd'
import { EditOutlined, DeleteOutlined, EyeOutlined, CrownOutlined, PlusOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { BiCloudDownload } from 'react-icons/bi'
import axios from 'axios'
import { AddressColumn, DateColumn, StatusColumn, VendorNameColumn } from '../../components/common/Columns'
import dayjs from 'dayjs'
import DateRange from '../../components/DateRange'

const { RangePicker } = DatePicker

const VendorList = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState([])
    const [tableData, setTableData] = useState([])
    const [search, setSearch] = useState('')
    const [dateRange, setDateRange] = useState([dayjs(new Date().setHours(0, 0, 0)), dayjs(new Date().setHours(23, 59, 59))])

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

    console.log('tableData', tableData)

    const handleGetKYCList = () => {
        setLoading(true)
        axios
            .get(`/vendor/vendor-kyc?gte=${dateRange[0]}&lte=${dateRange[1]}`)
            .then((res) => {
                console.log(res.data)
                setData(res.data)
                setTableData(res.data)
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
            title="KYC Request List"
            extra={
                <Flex
                    align="center"
                    gap={8}>
                    <Input.Search
                        placeholder="Search Vendor"
                        style={{ width: '250px' }}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <DateRange
                        dateRange={dateRange}
                        setDateRange={setDateRange}
                    />
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={() => navigate('/kyc/add')}>
                        Add Vendor KYC
                    </Button>
                </Flex>
            }
            bodyStyle={{ padding: 0 }}
            style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}>
            <Table
                columns={[
                    {
                        title: 'Profile',
                        width: '5%',
                        dataIndex: 'selfieImage',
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
                    DateColumn(),
                    VendorNameColumn(),
                    {
                        title: 'Phone Number',
                        dataIndex: 'phoneNumber'
                    },
                    StatusColumn(),
                    AddressColumn(),
                    {
                        title: 'View',
                        dataIndex: 'action',
                        render: (_, record) => (
                            <Flex>
                                <Button
                                    icon={<EditOutlined />}
                                    onClick={() => navigate(`/kyc/edit/${record?._id}`)}
                                />
                                <Button
                                    icon={<EyeOutlined />}
                                    onClick={() => navigate(`/kyc/${record?._id}`)}
                                />
                            </Flex>
                        )
                    }
                ]}
                rowSelection={{
                    type: 'checkbox',
                    onChange: (selectedRowKeys, selectedRows) => {
                        console.log(selectedRowKeys, selectedRows)
                    }
                }}
                bordered
                size="small"
                // pagination={false}
                loading={loading}
                dataSource={tableData}
            />
        </Card>
    )
}

export default VendorList
