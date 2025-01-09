import React from 'react'
import ReactECharts from 'echarts-for-react'

const BarChartWithVisualMap = () => {
    const getOption = () => {
        return {
            dataset: {
                source: [
                    ['score', 'amount', 'product'],
                    [89.3, 212, 'Critical', '#000'],
                    [57.1, 254, 'Normal'],
                    [32.4, 132, 'Good']
                ]
            },
            grid: { containLabel: true },
            xAxis: { name: '' },
            yAxis: { type: 'category' },
            visualMap: {
                orient: 'horizontal',
                left: 'center',
                min: 10,
                max: 100,
                text: ['Critical', 'Good'],
                dimension: 0,
                inRange: {
                    color: ['#00FF00', '#FFCE34', '#FF0000'] // Green to Red gradient
                }
            },
            series: [
                {
                    type: 'bar',
                    encode: {
                        x: 'amount', // X-axis maps to 'amount'
                        y: 'product' // Y-axis maps to 'product'
                    },
                    label: {
                        show: true, // Enable labels
                        position: 'inside', // Position the label inside the bar
                        color: '#ffffff', // Text color
                        fontWeight: 'bold',
                        formatter: '{c}' // Display the value of each bar
                    }
                }
            ]
        }
    }

    return (
        <ReactECharts
            option={getOption()}
            style={{ height: '250px', width: '100%' }}
        />
    )
}

export default BarChartWithVisualMap
