import { useState } from 'react'
import { Divider, Radio, Table } from 'antd'

const data = [
    {
        key: '1',
        name: 'John Brown',
        age: 32,
        address: 'New York No. 1 Lake Park'
    },
    {
        key: '2',
        name: 'Jim Green',
        age: 42,
        address: 'London No. 1 Lake Park'
    },
    {
        key: '3',
        name: 'Joe Black',
        age: 32,
        address: 'Sydney No. 1 Lake Park'
    },
    {
        key: '4',
        name: 'Disabled User',
        age: 99,
        address: 'Sydney No. 1 Lake Park'
    }
]

// rowSelection object indicates the need for row selection
const rowSelection = {
    onChange: (selectedRowKeys, selectedRows) => {
        console.log(`selectedRowKeys: ${selectedRowKeys}`, 'selectedRows: ', selectedRows)
    },
    getCheckboxProps: (record) => ({
        disabled: record.name === 'Disabled User',
        // Column configuration not to be checked
        name: record.name
    })
}
const FileTable = ({ columns }) => {
    const [selectionType, setSelectionType] = useState('checkbox')
    return (
        <div>
            <Table
                columns={columns}
                dataSource={data}
                bordered
                rowSelection={{
                    type: selectionType,
                    ...rowSelection
                }}
                rowClassName="text-[#8F93A9] font-lexend text-[14px] rounded-3xl"
                style={{
                    borderRadius: 0,
                    border: 'none'
                }}
                className="custom-ant-table"
                footer={null}
            />
        </div>
    )
}
export default FileTable
