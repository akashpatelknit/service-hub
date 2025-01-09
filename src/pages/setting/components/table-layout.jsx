import { Avatar, Button } from 'antd'
import FileTable from './table'
import AddModal from './add-modal'

const TableLayout = ({ tableName }) => {
    const columns = {
        company: [
            {
                title: 'Company',
                dataIndex: 'company'
            },
            {
                title: 'Phone No.',
                dataIndex: 'company'
            },
            {
                title: 'Email Address',
                dataIndex: 'email'
            }
        ],
        branch: [
            {
                title: 'Branch Name',
                dataIndex: 'branch'
            },
            {
                title: 'Company',
                dataIndex: 'company'
            },
            {
                title: 'Address',
                dataIndex: 'email'
            },
            {
                title: 'Phone No.',
                dataIndex: 'company'
            },
            {
                title: 'Email Address',
                dataIndex: 'email'
            }
        ],
        department: [
            {
                title: 'Department Name',
                dataIndex: 'company'
            },
            {
                title: 'Branch Name',
                dataIndex: 'branch'
            },
            {
                title: 'Department Head EmailID',
                dataIndex: 'email'
            }
        ],
        designation: [
            {
                title: 'Designation Name',
                dataIndex: 'company'
            },
            {
                title: 'Branch Name',
                dataIndex: 'branch'
            },
            {
                title: 'Description',
                dataIndex: 'email'
            }
        ],
        employee: [
            {
                title: '',
                dataIndex: 'company',
                render: () => {
                    ;<Avatar
                        style={{
                            backgroundColor: 'green',
                            verticalAlign: 'middle'
                        }}
                        size="large">
                        Akash
                    </Avatar>
                }
            },
            {
                title: 'Employee Name',
                dataIndex: 'company'
            },
            {
                title: 'Designation',
                dataIndex: 'email'
            },
            {
                title: 'Department',
                dataIndex: 'company'
            },
            {
                title: 'Branch',
                dataIndex: 'email'
            },
            {
                title: 'Card No',
                dataIndex: 'email'
            },
            {
                title: 'Emp ID',
                dataIndex: 'email'
            },
            {
                title: 'Salary Setup',
                dataIndex: 'email'
            }
        ]
    }

    return (
        <div>
            <div className="rounded-3xl overflow-hidden border">
                <div className="custom-table-title flex items-center justify-between text-[17px] font-medium py-3 pl-5">
                    {tableName}
                    <div className="flex items-center gap-3 mr-3">
                        <AddModal tableName={tableName} />
                        <Button
                            type="primary"
                            danger>
                            Delete
                        </Button>
                    </div>
                </div>
                <FileTable columns={columns[tableName.toLowerCase()]} />
            </div>
        </div>
    )
}

export default TableLayout
