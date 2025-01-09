// import { Button } from "../../components/ui/button";
import { BlockOutlined, CloudDownloadOutlined, DeleteOutlined, EyeOutlined, ImportOutlined, StopOutlined } from '@ant-design/icons'
import CustomTag from '../../components/ui/custom-tag'
import { usersTableData } from '../../lib/data'
import { Button, Card, Flex, Popconfirm, Table } from 'antd'
import AddUserModal from './components/add-user-modal'
import AssignDeviceModal from './components/assign-device-modal'
import Time from '../../components/common/time/time'
import { useState } from 'react'
import ViewAlert from '../../components/ui/view-alert'
import { AddressColumn, DateColumn, PhoneNoColumn, ProfileImageColumn, StatusColumn, UserNameColumn } from '../../components/common/Columns'
import DeleteWithConfirmation from '../../components/DeleteWithConfirmation'
import { useNavigate } from 'react-router-dom'

const Users = () => {
    const navigate = useNavigate()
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

    const shiftSummaryColumns = [
        ProfileImageColumn(),
        DateColumn(),
        UserNameColumn(),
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

    return (
        <Card
            title="Users"
            bodyStyle={{ padding: 0 }}
            extra={
                <div className="flex items-center justify-center gap-3">
                    <AddUserModal />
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
                    <Button>
                        <ImportOutlined />
                        Imprt
                    </Button>
                    <Button disabled={selectedList.length === 0}>
                        <CloudDownloadOutlined />
                        Export
                    </Button>
                </div>
            }>
            <Table
                columns={shiftSummaryColumns}
                dataSource={Array(10).fill({
                    _id: 1,
                    name: 'User Name',
                    email: ''
                })}
                bordered
                rowSelection={rowSelection}
                footer={null}
            />
        </Card>
    )
}

export default Users
