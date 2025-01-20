import React, { useEffect, useState } from 'react'
import { Table, Button, DatePicker, Popover, Space, Card, Flex, Input } from 'antd'
import { EditOutlined, DeleteOutlined, EyeOutlined, CrownOutlined, PlusOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { BiCloudDownload } from 'react-icons/bi'
import axios from 'axios'
import { AddressColumn, DateColumn, PhoneNoColumn, ProfileImageColumn, StatusColumn, VendorNameColumn } from '../../components/common/Columns'
import dayjs from 'dayjs'
import DateRange from '../../components/DateRange'
import api from '../../services/apiServices'
import StatusTag from '../../components/StatusTag'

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
        api.get(`/admin/vendor-kyc?gte=${dateRange[0]}&lte=${dateRange[1]}`)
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
                    ProfileImageColumn(),
                    DateColumn(),
                    VendorNameColumn(),
                    {
                        ...StatusColumn('KYC Status', 'kycStatus'),
                        render: (kycStatus) => <StatusTag status={kycStatus} />
                    },
                    AddressColumn(),
                    {
                        title: 'View',
                        dataIndex: 'action',
                        render: (_, record) => (
                            <Space size="small">
                                <Button
                                    icon={<EditOutlined />}
                                    onClick={() => navigate(`/kyc/edit/${record?._id}`)}
                                />
                                <Button
                                    icon={<EyeOutlined />}
                                    onClick={() => navigate(`/kyc/${record?._id}`)}
                                />
                            </Space>
                        )
                    }
                ]}
                // rowSelection={{
                //     type: 'checkbox',
                //     onChange: (selectedRowKeys, selectedRows) => {
                //         console.log(selectedRowKeys, selectedRows)
                //     }
                // }}
                bordered
                size="small"
                loading={loading}
                dataSource={tableData}
            />
        </Card>
    )
}

export default VendorList
