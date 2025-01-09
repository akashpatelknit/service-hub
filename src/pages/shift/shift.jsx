import Time from '../../components/common/time/time'
import { Table, Button, DatePicker, Select } from 'antd'
import TableDim from '../../components/ui/table-dim'
import { attendanceData, clockInOutData, shiftData } from '../../lib/data'
import Icon from '../../lib/Icon'
import { MdModeEditOutline } from 'react-icons/md'

import { CloudDownloadOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import { useState } from 'react'

const { RangePicker } = DatePicker

const Shift = () => {
    const [range, setRange] = useState([])
    const [dateDiffrence, setDateDiffrence] = useState(0)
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
    // const shiftColumns = [
    //   {
    //     title: "In-Progress",
    //     dataIndex: "shiftId",
    //     render: (value) => <span className="text-[14px]">{value}</span>,
    //   },
    //   {
    //     title: "Up-coming",
    //     dataIndex: "upComing",
    //     render: (value) => <span className="text-[14px]">Shift-36</span>,
    //   },
    //   {
    //     title: "Compleated",
    //     dataIndex: "status",
    //     render: (value) => <span className="text-[14px]">Shift-10</span>,
    //   },
    //   {
    //     title: "more...",
    //     dataIndex: "department",
    //     render: (value) => (
    //       <div className="flex items-center gap-3">
    //         <span className="text-green-500 text-xs">View Details</span>
    //         <Button variant="primary" className="gap-1 px-2">
    //           <Icon type="edit" /> Edit
    //         </Button>
    //       </div>
    //     ),
    //   },
    // ];

    const Columns2 = [
        {
            title: 'Name',
            dataIndex: 'name'
        },
        {
            title: 'Clock in',
            dataIndex: 'clockIn'
        },
        {
            title: 'Clock out',
            dataIndex: 'clockOut'
        },
        {
            title: 'Discrepancy',
            dataIndex: 'department',
            render: (value) => <span className="text-green-500 text-sm">Fix the missings</span>
        }
    ]

    // const Columns3 = [
    //   {
    //     title: "Name",
    //     dataIndex: "name",
    //     render: (value) => <span className="text-[14px]">{value}</span>,
    //   },
    //   {
    //     title: "Present",
    //     dataIndex: "present",
    //     render: (value) => <span className="text-[14px]">{value}</span>,
    //   },
    //   {
    //     title: "Absent",
    //     dataIndex: "absent",
    //     render: (value) => <span className="text-[14px]">{value}</span>,
    //   },
    //   {
    //     title: "Late to shift",
    //     dataIndex: "lateToShift",
    //     render: (value) => <span className="text-[14px]">{value}</span>,
    //   },
    // ];

    const shiftColumns = [
        {
            title: 'Name',
            dataIndex: 'shiftId',
            render: (value) => <span className="text-[14px]">{value}</span>,
            filters: [
                { text: 'John Doe', value: 'John Doe' },
                { text: 'Jane Smith', value: 'Jane Smith' },
                { text: 'Robert Williams', value: 'Robert Williams' },
                { text: 'Emily Johnson', value: 'Emily Johnson' },
                { text: 'Michael Brown', value: 'Michael Brown' }
            ],
            onFilter: (value, record) => record.shiftId.indexOf(value) === 0
        },
        {
            title: 'Present',
            dataIndex: 'present',
            render: (value) => <span className="text-[14px]">{value}</span>,
            filters: [
                { text: 'Yes', value: 'Yes' },
                { text: 'No', value: 'No' }
            ],
            onFilter: (value, record) => record.present === value
        },
        {
            title: 'In-Progress',
            dataIndex: 'upComing',
            render: (value) => <span className="text-[14px]">Shift-36</span>
        },
        {
            title: 'Up-coming',
            dataIndex: 'upComing',
            render: (value) => <span className="text-[14px]">Shift-36</span>
        },
        {
            title: 'Completed',
            dataIndex: 'status',
            render: (value) => <span className="text-[14px]">Shift-10</span>
        },
        {
            title: 'Late to shift',
            dataIndex: 'lateToShift',
            render: (value) => <span className="text-[14px]">{value}</span>,
            filters: [
                { text: 'Yes', value: 'Yes' },
                { text: 'No', value: 'No' }
            ],
            onFilter: (value, record) => record.lateToShift === value
        },
        {
            title: 'Clock in',
            dataIndex: 'clockIn'
        },
        {
            title: 'Clock out',
            dataIndex: 'clockOut'
        },
        {
            title: 'Total Hours/Days',
            dataIndex: 'totalHoursDays'
        }
    ]

    const rangePresets = [
        // Daily
        {
            label: 'Today',
            value: [dayjs().startOf('day'), dayjs().endOf('day')]
        },
        // Monthly
        {
            label: 'This Month',
            value: [dayjs().startOf('month'), dayjs().endOf('month')]
        },
        {
            label: 'Last Month',
            value: [dayjs().subtract(1, 'month').startOf('month'), dayjs().subtract(1, 'month').endOf('month')]
        },

        // Yearly
        {
            label: 'This Year',
            value: [dayjs().startOf('year'), dayjs().endOf('year')]
        },
        {
            label: 'Last Year',
            value: [dayjs().subtract(1, 'year').startOf('year'), dayjs().subtract(1, 'year').endOf('year')]
        }
    ]

    return (
        <div className="w-full flex flex-col gap-3">
            <div className="flex w-full">
                <Time />
            </div>
            <div className="flex items-start gap-5 w-full">
                <div className="w-[100%] bg-cardbg  rounded-3xl">
                    <div className="rounded-3xl overflow-hidden border">
                        <div className="custom-table-title text-[17px] flex items-center justify-between font-medium py-3 p-5">
                            Shift Summary
                            <div className="flex items-center gap-3">
                                <Select placeholder="Select Department" />
                                <Select placeholder="Select Branch" />
                                <RangePicker
                                    presets={rangePresets}
                                    // onChange={dateFilter}
                                    value={range}
                                />
                                <Button className="shadow-none px-2">
                                    <CloudDownloadOutlined /> Export
                                </Button>
                            </div>
                        </div>
                        <Table
                            columns={shiftColumns}
                            dataSource={shiftData}
                            bordered
                            rowSelection={rowSelection}
                            rowClassName="text-[#8F93A9] font-lexend text-[14px] rounded-3xl"
                            style={{
                                borderRadius: 0,
                                border: 'none'
                            }}
                            className="custom-ant-table"
                            footer={null}
                        />
                    </div>
                </div>

                {/* <div className="w-[40%]">
          <div className="w-full flex flex-col gap-5 justify-between">
            <div className="rounded-3xl overflow-hidden border">
              <div className="custom-table-title text-[17px] font-medium py-3 pl-5">
                Clock in/out Data
              </div>
              <Table
                columns={Columns2}
                dataSource={clockInOutData}
                bordered
                rowClassName="text-[#8F93A9] font-lexend text-[14px] rounded-3xl"
                style={{
                  borderRadius: 0,
                  border: "none",
                }}
                className="custom-ant-table"
                footer={null}
                pagination={{
                  pageSize: 4,
                  className: "border-green-500 text-green-500",
                  style:{
                    color: "green"
                  }
                }}
              />
            </div>
            <div className="rounded-3xl overflow-hidden border">
              <div className="custom-table-title text-[17px] font-medium py-3 pl-5">
                Attendance Tracking
              </div>
              <Table
                columns={Columns3}
                dataSource={attendanceData}
                bordered
                rowClassName="text-[#8F93A9] font-lexend text-[14px] rounded-3xl"
                style={{
                  borderRadius: 0,
                  border: "none",
                }}
                className="custom-ant-table"
                footer={null}
                pagination={{
                  pageSize: 4,
                }}
              />
            </div>
          </div>
        </div> */}
            </div>
        </div>
    )
}

export default Shift
