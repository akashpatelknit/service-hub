import { Button, Card, DatePicker, Flex } from 'antd'
import React, { useState } from 'react'
import Chart from 'react-apexcharts'
import { BiCloudDownload } from 'react-icons/bi'

const { RangePicker } = DatePicker

const AreaChart = () => {
    const [chartData] = useState({
        series: [
            {
                name: 'Active Users',
                data: [150, 200, 180, 220, 260, 300, 290]
            },
            {
                name: 'Inactive Users',
                data: [80, 100, 90, 110, 130, 150, 140]
            }
        ],
        options: {
            chart: {
                height: 350,
                type: 'area',
                toolbar: {
                    show: false // Hides the toolbar
                }
            },
            dataLabels: {
                enabled: false // Disables data labels
            },
            stroke: {
                curve: 'smooth',
                colors: ['#4FD1C5', '#6B7A84']
            },
            fill: {
                type: 'gradient',
                gradient: {
                    shade: 'light',
                    type: 'vertical',
                    gradientToColors: ['#4FD1C5', '#6B7A84'],
                    stops: [0, 100],
                    opacityFrom: 0.7,
                    opacityTo: 0.1
                }
            },
            xaxis: {
                type: 'category',
                categories: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
            },
            tooltip: {
                x: {
                    format: 'dd/MM'
                }
            }
        }
    })

    return (
        <Card
            style={{
                borderColor: '#d9d9d9'
            }}
            bodyStyle={{
                padding: 16,
                paddingRight: 0,
                paddingBottom: 0
            }}
            size="small">
            <Flex
                justify="space-between"
                align="center">
                <span className="text-[#252C58] text-[18px] font-semibold">Total Revenue</span>
                <Flex
                    align="center"
                    style={{ marginRight: 16 }}
                    gap={5}>
                    <RangePicker />
                    <Button icon={<BiCloudDownload />}>View All</Button>
                </Flex>
            </Flex>
            <Chart
                options={chartData.options}
                series={chartData.series}
                type="area"
                height={350}
            />
        </Card>
    )
}

export default AreaChart
