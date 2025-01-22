import { useEffect, useState } from 'react'
import { Button, Card, Flex, Popconfirm, Table } from 'antd'

import { useNavigate } from 'react-router-dom'

import { BlockOutlined, CloudDownloadOutlined, DeleteOutlined, EyeOutlined, ImportOutlined, StopOutlined } from '@ant-design/icons'

import AddUserModal from './components/add-user-modal'
import {
    AddressColumn,
    CommonColumns,
    DateColumn,
    PhoneNoColumn,
    ProfileImageColumn,
    StatusColumn,
    UserNameColumn,
    VendorNameColumn
} from '../../components/common/Columns'
import DeleteWithConfirmation from '../../components/DeleteWithConfirmation'
import axios from 'axios'
import api from '../../services/apiServices'

const UserPage = () => {
    const navigate = useNavigate()
    const [selectedList, setSelectedPatient] = useState([])
    const [selectedRowKeys, setSelectedRowKeys] = useState([])
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState([])
    const [tableData, setTableData] = useState([])

    const onSelectChange = (newSelectedRowKeys) => {
        setSelectedRowKeys(newSelectedRowKeys)
        setSelectedPatient(newSelectedRowKeys)
    }

    const rowSelection = {
        selectedRowKeys,
        onChange: onSelectChange
    }

    useEffect(() => {
        handleGetAllCustomers()
    }, [])

    const shiftSummaryColumns = [
        ProfileImageColumn(),
        { ...DateColumn(), width: '10%' },
        UserNameColumn(),
        VendorNameColumn('Full Name'),
        PhoneNoColumn(),
        StatusColumn(),
        AddressColumn(),
        {
            title: 'Action',
            key: 'action',
            width: '15%',
            render: (_, record) => (
                <Flex gap={5}>
                    <Button
                        icon={<EyeOutlined />}
                        size="small"
                        onClick={() => navigate(`/users/${record?._id}`)}>
                        View
                    </Button>
                    <DeleteWithConfirmation
                        title="User"
                        type="Delete"
                    />
                    <DeleteWithConfirmation
                        title="User"
                        type="Block"
                    />
                </Flex>
            )
        }
    ]

    const handleGetAllCustomers = () => {
        setLoading(true)
        api.get('/admin/users')
            .then((res) => {
                setTableData(res.data)
                setData(res.data)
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
            title="Users"
            bodyStyle={{ padding: 0 }}
            extra={
                <div className="flex items-center justify-center gap-3">
                    {/* <AddUserModal /> */}
                    <Popconfirm
                        title="Delete selected users."
                        description="Are you sure to delete selected users?"
                        onConfirm={confirm}
                        // onCancel={cancel}
                        okText="Yes"
                        cancelText="No">
                        <Button
                            type="primary"
                            danger
                            disabled={selectedList.length === 0}>
                            Delete
                        </Button>
                    </Popconfirm>
                    {/* <Button>
                        <ImportOutlined />
                        Imprt
                    </Button> */}
                    <Button disabled={selectedList.length === 0}>
                        <CloudDownloadOutlined />
                        Export
                    </Button>
                </div>
            }>
            <Table
                columns={shiftSummaryColumns}
                dataSource={tableData}
                bordered
                rowSelection={rowSelection}
                footer={null}
                loading={loading}
            />
        </Card>
    )
}

export default UserPage
