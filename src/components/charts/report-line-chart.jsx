import React, { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import dayjs from 'dayjs'

// Initial data points for Air Quality, Device Report, and Environmental Report over time
const initialData = [
    {
        time: dayjs().format('HH:mm:ss'),
        userReport: 50, // Starting value
        deviceReport: 80, // Starting value
        environmentalReport: 70 // Starting value
    },
    {
        time: dayjs().add(1, 'minute').format('HH:mm:ss'),
        userReport: 90, // Increase by 40
        deviceReport: 30, // Decrease by 50
        environmentalReport: 120 // Increase by 50
    },
    {
        time: dayjs().add(2, 'minute').format('HH:mm:ss'),
        userReport: 40, // Decrease by 50
        deviceReport: 80, // Increase by 50
        environmentalReport: 70 // Decrease by 50
    },
    {
        time: dayjs().add(3, 'minute').format('HH:mm:ss'),
        userReport: 80, // Increase by 40
        deviceReport: 30, // Decrease by 50
        environmentalReport: 120 // Increase by 50
    },
    {
        time: dayjs().add(4, 'minute').format('HH:mm:ss'),
        userReport: 40, // Decrease by 40
        deviceReport: 90, // Increase by 60
        environmentalReport: 60 // Decrease by 60
    },
    {
        time: dayjs().add(5, 'minute').format('HH:mm:ss'),
        userReport: 70, // Increase by 30
        deviceReport: 30, // Decrease by 60
        environmentalReport: 110 // Increase by 50
    },
    {
        time: dayjs().add(6, 'minute').format('HH:mm:ss'),
        userReport: 120, // Increase by 50
        deviceReport: 80, // Increase by 50
        environmentalReport: 70 // Decrease by 40
    },
    {
        time: dayjs().add(7, 'minute').format('HH:mm:ss'),
        userReport: 70, // Decrease by 50
        deviceReport: 30, // Decrease by 50
        environmentalReport: 90 // Increase by 20
    },
    {
        time: dayjs().add(8, 'minute').format('HH:mm:ss'),
        userReport: 110, // Increase by 40
        deviceReport: 80, // Increase by 50
        environmentalReport: 50 // Decrease by 40
    },
    {
        time: dayjs().add(9, 'minute').format('HH:mm:ss'),
        userReport: 60, // Decrease by 50
        deviceReport: 30, // Decrease by 50
        environmentalReport: 100 // Increase by 50
    }
]

const ReportLineChart = ({ range }) => {
    const [data, setData] = useState(initialData)
    useEffect(() => {
        if (range > 0) {
            let arr = []
            for (let i = 0; i < range; i++) {
                const newData = {
                    time: dayjs().format('HH:mm:ss'),
                    userReport: Math.floor(Math.random() * 50) + 50, // Random value between 50-100
                    deviceReport: Math.floor(Math.random() * 30) + 70, // Random value between 70-100
                    environmentalReport: Math.floor(Math.random() * 30) + 70 // Random value between 70-100
                }
                arr.push(newData)
            }
            setData(arr)
        } else {
            setData(initialData)
        }
    }, [range])

    console.log('daata', data)

    return (
        <ResponsiveContainer
            width="100%"
            height={400}>
            <LineChart
                data={data}
                margin={{
                    top: 10,
                    right: 30,
                    left: 20,
                    bottom: 5
                }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                    type="monotone"
                    dataKey="userReport"
                    stroke="#8884d8"
                    activeDot={{ r: 8 }}
                    name="User Report"
                    strokeWidth={3}
                />
                <Line
                    type="monotone"
                    dataKey="deviceReport"
                    stroke="#82ca9d"
                    name="Device Report"
                    strokeWidth={3}
                />
                <Line
                    type="monotone"
                    dataKey="environmentalReport"
                    stroke="#ff7300"
                    name="Environmental Report"
                    strokeWidth={3}
                />
            </LineChart>
        </ResponsiveContainer>
    )
}

export default ReportLineChart
