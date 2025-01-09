import { Table } from 'antd'
import { devicesTableData } from '../../lib/data'
import { Button } from '../../components/ui/button'
import Time from '../../components/common/time/time'
import Example from '../../components/charts/line-chart'
import CustomTag from '../../components/ui/custom-tag'

const RealTime = () => {
    const shiftSummaryColumns = [
        {
            title: 'Device ID',
            dataIndex: 'deviceId'
        },
        {
            title: 'Device Type',
            dataIndex: 'deviceType'
        },
        {
            title: 'Assigned User',
            dataIndex: 'assignedUser'
        },
        {
            title: 'Status',
            dataIndex: 'status',
            filters: [
                { text: 'Online', value: 'Online' },
                { text: 'Offline', value: 'Offline' },
                { text: 'Null', value: null }
            ],
            onFilter: (value, record) => record.status === value,
            render: (value) => (
                <div className="flex items-center justify-center">
                    {value === null ? (
                        <Button
                            variant="primary-sm"
                            className="h-[17px]">
                            Assign Device
                        </Button>
                    ) : value === 'Online' ? (
                        <CustomTag color="blue">{value}</CustomTag>
                    ) : (
                        <CustomTag color="red">{value}</CustomTag>
                    )}
                </div>
            )
        },
        {
            title: 'Battery Status',
            dataIndex: 'batteryStatus'
        },
        {
            title: 'Connectivity',
            dataIndex: 'connectivity',
            filters: [
                { text: 'Good', value: 'Good' },
                { text: 'Weak', value: 'Weak' }
            ],
            onFilter: (value, record) => record.connectivity === value,
            render: (value) =>
                value === 'Disconnected' ? <span className="text-[16px] text-[#FC1C1C]">{value}</span> : <span className="text-[15px]">{value}</span>
        },
        {
            title: 'Sensor Reading',
            dataIndex: 'sensorReading',
            render: (value) =>
                value === 'Bad' ? <span className="text-[16px] text-[#FC1C1C]">{value}</span> : <span className="text-[15px]">{value}</span>
        },
        {
            title: "Device's Performance",
            dataIndex: 'devicePerformance',
            render: (value) => (
                <span className="w-full flex gap-5 whitespace-nowrap">
                    {value == 'Bad' ? <span className="text-[16px] text-[#FC1C1C]">{value}</span> : <span className="text-[15px]">Good</span>}
                </span>
            )
        }
    ]
    return (
        <div className="w-full flex flex-col gap-5">
            <div className="flex flex-col w-full">
                <Time />
                <div className="relative w-full">
                    <div className="w-full mx-auto relative py-10">
                        <div className="h-[400px]">
                            <Example />
                        </div>
                        {/* <div className="flex gap-3 w-full absolute top-5 left-5">
              <Button variant="primary-lg">Zone</Button>
              <Button variant="primary-lg">Create Zone</Button>
              <Button variant="primary-lg">Edit Zone</Button>
            </div> */}
                    </div>
                </div>
            </div>
            <div className="rounded-3xl overflow-hidden border">
                <Table
                    columns={shiftSummaryColumns}
                    dataSource={devicesTableData}
                    bordered
                    rowClassName="text-[#8F93A9] font-lexend text-[15px] rounded-3xl"
                    style={{
                        borderRadius: 0,
                        border: 'none'
                    }}
                    className="custom-ant-table-normal"
                    footer={null}
                />
            </div>
        </div>
    )
}

export default RealTime
