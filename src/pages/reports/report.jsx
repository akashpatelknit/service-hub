import Time from '../../components/common/time/time'
import { Checkbox, Table, Button, DatePicker } from 'antd'

import Icon from '../../lib/Icon'
import { customAlerData, devicetData, environmentalTable, userReportTable } from '../../lib/data'
import CustomTag from '../../components/ui/custom-tag'
import dayjs from 'dayjs'

import ReportLineChart from '../../components/charts/report-line-chart'
import { useEffect, useState } from 'react'
import { CloudDownloadOutlined } from '@ant-design/icons'

const { RangePicker } = DatePicker

const Reports = () => {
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
    // Inside your component
    useEffect(() => {
        console.log('Updated Date Difference:', dateDiffrence)
    }, [dateDiffrence, range])

    const dateFilter = async (date, dateString) => {
        const difference = dayjs(dateString[1]).diff(dayjs(dateString[0]), 'day')
        console.log('dff', difference)
        setDateDiffrence(difference || 0)
        if (dateString[0] === '' || dateString[1] === '') {
            setRange([])
            return
        }
        const localDate = [date[0], date[1]]
        setRange(localDate)
    }

    const userReportColumns = [
        {
            title: 'Worker Name',
            dataIndex: 'userId',
            render: (value) => <span className="text-[14px]">{value}</span>
        },
        {
            title: 'Activity',
            dataIndex: 'activity',
            filters: [
                { text: 'Normal', value: 'Normal' },
                { text: 'Good', value: 'Good' },
                { text: 'Better', value: 'Better' },
                { text: 'Bad', value: 'Bad' }
            ],
            onFilter: (value, record) => record.activity === value,
            render: (value) =>
                value === 'Bad' ? <span className=" text-[#FF5B5B] text-[15px]">{value}</span> : <span className="text-[14px]">{value}</span>
        },
        {
            title: 'Health Trends',
            dataIndex: 'healthTrends',
            filters: [
                { text: 'Normal', value: 'Normal' },
                { text: 'High Body Temp', value: 'High Body Temp' },
                { text: 'Fatigues', value: 'Fatigues' },
                { text: 'High Heart Rate', value: 'High Heart Rate' }
            ],
            onFilter: (value, record) => record.healthTrends === value,
            render: (value) =>
                value === 'High Body Temp' || value === 'High Heart Rate' ? (
                    <span className=" text-[#FF5B5B] text-[15px]">{value}</span>
                ) : (
                    <span className="text-[14px]">{value}</span>
                )
        },
        {
            title: 'Overall Performance',
            dataIndex: 'overallPerformance',
            filters: [
                { text: 'Normal', value: 'Normal' },
                { text: 'Better', value: 'Better' },
                { text: 'Good', value: 'Good' },
                { text: 'Bad', value: 'Bad' }
            ],
            onFilter: (value, record) => record.overallPerformance === value,
            render: (value) =>
                value === 'Bad' ? <span className=" text-[#FF5B5B] text-[15px]">{value}</span> : <span className="text-[14px]">{value}</span>
        }
        // {
        //   title: "",
        //   render: (value) => (
        //     <div className="flex items-center justify-center whitespace-normal text-[14px]">
        //       see more...
        //     </div>
        //   ),
        // },
    ]

    // const deviceColumns = [
    //   {
    //     title: "Device ID",
    //     dataIndex: "deviceId",
    //     filters: [
    //       { text: "Wearable098", value: "Wearable098" },
    //       { text: "Tracker002", value: "Tracker002" },
    //       { text: "Sensor004", value: "Sensor004" },
    //       { text: "Wearable076", value: "Wearable076" },
    //       { text: "Tracker003", value: "Tracker003" },
    //       { text: "Wearable022", value: "Wearable022" },
    //     ],
    //     onFilter: (value, record) => record.deviceId === value,
    //     render: (value) => <span className="text-[14px]">{value}</span>,
    //   },
    //   {
    //     title: "Device Status",
    //     dataIndex: "deviceStatus",
    //     filters: [
    //       { text: "Online", value: "Online" },
    //       { text: "Offline", value: "Offline" },
    //     ],
    //     onFilter: (value, record) => record.deviceStatus === value,
    //     render: (value) => (
    //       <div className="flex items-center justify-center">
    //         {value === "Online" ? (
    //           <CustomTag color="blue">{value}</CustomTag>
    //         ) : (
    //           <CustomTag color="red">{value}</CustomTag>
    //         )}
    //       </div>
    //     ),
    //   },
    //   {
    //     title: "Uptime",
    //     dataIndex: "uptime",
    //     filters: [
    //       { text: "1 hour", value: "1 hour" },
    //       { text: "2 hours", value: "2 hours" },
    //       { text: "3 hours", value: "3 hours" },
    //       { text: "4 hours", value: "4 hours" },
    //       { text: "9 hours", value: "9 hours" },
    //     ],
    //     onFilter: (value, record) => record.uptime === value,
    //     render: (value) => <span className="text-[14px]">{value}</span>,
    //   },
    //   {
    //     title: "Low Alert",
    //     dataIndex: "lastAlert",
    //     filters: [
    //       { text: "No Alert", value: "No Alert" },
    //       {
    //         text: "24-09-30 14:30 (Low Battery)",
    //         value: "24-09-30 14:30 (Low Battery)",
    //       },
    //     ],
    //     onFilter: (value, record) => record.lastAlert === value,
    //     render: (value) =>
    //       value === "24-09-30 14:30 (Low Battery)" ? (
    //         <span className=" text-green-500 text-[14px] flex items-center justify-center flex-col">
    //           <span>24-09-30 14:30 </span>
    //           <span className="text-xs text-[#8F93A9]">(Low battery)</span>
    //         </span>
    //       ) : (
    //         <span className="text-[14px]">{value}</span>
    //       ),
    //   },
    //   {
    //     title: "Location",
    //     dataIndex: "location",
    //     filters: [
    //       { text: "Zone 1", value: "Zone 1" },
    //       { text: "Zone 2", value: "Zone 2" },
    //       { text: "Zone 3", value: "Zone 3" },
    //       { text: "Zone 4", value: "Zone 4" },
    //     ],
    //     onFilter: (value, record) => record.location === value,
    //     render: (value) => <span className="text-[14px]">{value}</span>,
    //   },
    //   // {
    //   //   title: "",
    //   //   render: () => (
    //   //     <div className="flex items-center justify-center whitespace-normal text-[14px]">
    //   //       see more...
    //   //     </div>
    //   //   ),
    //   // },
    // ];

    // const envColumns = [
    //   {
    //     title: "Zones",
    //     dataIndex: "zone",
    //   },
    //   {
    //     title: "Over Time",
    //     dataIndex: "overTime",
    //     filters: [
    //       { text: "0-4 hours", value: "0-4 hours" },
    //       { text: "4-8 hours", value: "4-8 hours" },
    //       { text: "8-12 hours", value: "8-12 hours" },
    //       { text: "12-16 hours", value: "12-16 hours" },
    //       { text: "16-20 hours", value: "16-20 hours" },
    //     ],
    //     onFilter: (value, record) => record.overTime === value,
    //   },
    //   {
    //     title: "Air Quality",
    //     dataIndex: "airQuality",
    //     filters: [
    //       { text: "80% - Good", value: "80% - Good" },
    //       { text: "Normal", value: "Normal" },
    //       { text: "40% - Low", value: "40% - Low" },
    //       { text: "75% - Normal", value: "75% - Normal" },
    //     ],
    //     onFilter: (value, record) => record.airQuality === value,
    //     render: (value) =>
    //       value === "40% - Low" ? (
    //         <span className="text-[#FF5B5B] text-[15px] flex items-center justify-center">
    //           {value}
    //         </span>
    //       ) : (
    //         <span>{value}</span>
    //       ),
    //   },
    //   {
    //     title: "Water Quality",
    //     dataIndex: "waterQuality",
    //     filters: [
    //       { text: "70% - Good", value: "70% - Good" },
    //       { text: "61% - Normal", value: "61% - Normal" },
    //       { text: "77% - Low", value: "77% - Low" },
    //     ],
    //     onFilter: (value, record) => record.waterQuality === value,
    //     render: (value) =>
    //       value === "77% - Low" ? (
    //         <span className="text-[#FF5B5B] text-[15px] flex items-center justify-center">
    //           {value}
    //         </span>
    //       ) : (
    //         <span>{value}</span>
    //       ),
    //   },
    //   {
    //     title: "Efficiency",
    //     dataIndex: "efficiency",
    //     filters: [
    //       { text: "87%", value: "87%" },
    //       { text: "40%", value: "40%" },
    //       { text: "50%", value: "50%" },
    //       { text: "55%", value: "55%" },
    //       { text: "71%", value: "71%" },
    //     ],
    //     onFilter: (value, record) => record.efficiency === value,
    //   },
    //   // {
    //   //   title: "",
    //   //   render: () => (
    //   //     <div className="flex items-center justify-center whitespace-normal text-[14px]">
    //   //       see more...
    //   //     </div>
    //   //   ),
    //   // },
    // ];

    const customAlertTable = [
        {
            title: '',
            dataIndex: 'first',
            render: (value) => (
                <div className="flex items-center gap-5">
                    <Checkbox
                        className=""
                        style={{ color: 'red' }}
                    />{' '}
                    {value}
                </div>
            )
        },
        {
            title: '',
            dataIndex: 'second',
            render: (value) => (
                <div className="flex items-center gap-5">
                    <Checkbox /> {value}
                </div>
            )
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
                <div className="flex gap-3 w-full justify-end items-end overflow-hidden">
                    <div className="flex items-center justify-center gap-3">
                        <RangePicker
                            presets={rangePresets}
                            onChange={dateFilter}
                            value={range}
                        />
                    </div>
                </div>
            </div>
            <div className="relative w-full">
                <div className="w-full mx-auto relative py-10">
                    <div className="h-[400px]">
                        <ReportLineChart range={dateDiffrence} />
                    </div>
                </div>
            </div>
            <div className="flex items-start justify-between gap-3 gap-x-5">
                <div className="rounded-3xl overflow-hidden border w-[70%]">
                    <div className="custom-table-title text-[17px] flex items-center justify-between font-medium py-3 p-5">
                        User Report
                        <div className="flex items-center gap-3">
                            <Button className="shadow-none px-2">
                                <CloudDownloadOutlined /> Export
                            </Button>
                        </div>
                    </div>
                    <Table
                        columns={userReportColumns}
                        dataSource={userReportTable}
                        bordered
                        rowClassName="text-[#8F93A9] font-lexend text-[14px] rounded-3xl"
                        style={{
                            borderRadius: 0,
                            border: 'none'
                        }}
                        className="custom-ant-table"
                        rowSelection={rowSelection}
                        footer={null}
                        pagination={{
                            pageSize: 5
                        }}
                    />
                </div>
                {/* <div className="rounded-3xl overflow-hidden border">
          <div className="custom-table-title flex items-center justify-between text-[17px] font-medium py-3 p-5">
            Device Report
            <div className="flex items-center gap-3">
              <Button type="primary" className="shadow-none px-2">
                <Icon type="download" /> Export
              </Button>
            </div>
          </div>
          <Table
            columns={deviceColumns}
            dataSource={devicetData}
            bordered
            rowClassName="text-[#8F93A9] font-lexend text-[14px] rounded-3xl"
            style={{
              borderRadius: 0,
              border: "none",
            }}
            className="custom-ant-table"
            footer={null}
            pagination={{
              pageSize: 7,
            }}
          />
        </div> */}

                {/* <div className="rounded-3xl overflow-hidden border">
          <div className="custom-table-title flex items-center justify-between text-[17px] font-medium py-3 p-5">
            Environmental Report
            <div className="flex items-center gap-3">
              <Button type="primary" className="shadow-none px-2">
                <Icon type="download" /> Export
              </Button>
            </div>
          </div>
          <Table
            columns={envColumns}
            dataSource={environmentalTable}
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
        </div> */}

                <div className="rounded-3xl overflow-hidden border w-[30%]">
                    <div className="custom-table-title flex items-center justify-between text-[17px] font-medium py-3 p-5">
                        Custom Alert
                        <div className="flex items-center gap-3">
                            <Button className="shadow-none px-2">
                                <CloudDownloadOutlined /> Export
                            </Button>
                        </div>
                    </div>
                    <Table
                        columns={customAlertTable}
                        dataSource={customAlerData}
                        rowClassName="text-[#8F93A9] font-lexend text-[14px] rounded-3xl"
                        style={{
                            borderRadius: 0,
                            border: 'none'
                        }}
                        showHeader={false}
                        className="custom-ant-table"
                        footer={null}
                        pagination={false}
                    />
                </div>
            </div>
        </div>
    )
}

export default Reports
