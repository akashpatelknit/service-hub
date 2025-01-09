import React, { useEffect, useRef } from 'react'
import ReactECharts from 'echarts-for-react'
import * as echarts from 'echarts'

const PieChartAssetsStatus = () => {
    const chartRef = useRef(null)

    const getOption = () => {
        return {
            title: {
                text: 'Assets Status Breakdown',
                left: 'left',
                show: false
            },
            tooltip: {
                trigger: 'item'
            },
            legend: {
                orient: 'vertical',
                show: false
            },

            series: [
                {
                    name: 'Access From',
                    type: 'pie',
                    radius: '50%',
                    data: [
                        { value: 735, name: 'In Maintenance' },
                        { value: 580, name: 'Unactive ' },
                        { value: 4048, name: 'Active' }
                    ],
                    color: ['#3354F4', '#FCCF11', '#5FD85B'],
                    startAngle: 300,
                    emphasis: {
                        itemStyle: {
                            shadowBlur: 10,
                            shadowOffsetX: 0,
                            shadowColor: 'rgba(0, 0, 0, 0.5)'
                        },
                        label: {
                            show: true,
                            formatter: '{d}%',
                            fontSize: '17',
                            fontWeight: 'bold'
                        },
                        labelLine: {
                            show: false,
                            length: 10,
                            length2: 10,
                            lineStyle: {
                                width: 2,
                                type: 'solid'
                            }
                        }
                    }
                }
            ]
        }
    }

    // Resize chart on window resize
    useEffect(() => {
        const chartInstance = echarts.getInstanceByDom(chartRef.current)
        const handleResize = () => {
            if (chartInstance) {
                chartInstance.resize()
            }
        }
        window.addEventListener('resize', handleResize)
        return () => {
            window.removeEventListener('resize', handleResize)
        }
    }, [])

    return (
        <ReactECharts
            ref={chartRef}
            option={getOption()}
            style={{ height: '400px', width: '100%' }} // You can adjust this style as needed
        />
    )
}

export default PieChartAssetsStatus
