import React, { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import dayjs from 'dayjs'

// Initial data points for Air Quality and Health Status over time
const initialData = [
    {
        time: dayjs().format('HH:mm:ss'),
        airQuality: 50, // Example AQI value
        healthStatus: 80 // Health status level
    },
    {
        time: dayjs().add(1, 'minute').format('HH:mm:ss'),
        airQuality: 55,
        healthStatus: 78
    },
    {
        time: dayjs().add(2, 'minute').format('HH:mm:ss'),
        airQuality: 60,
        healthStatus: 75
    }
    // Add more initial data points if needed
]

const RealTimeMonitoring = () => {
    const [data, setData] = useState(initialData)

    // Function to simulate real-time updates
    useEffect(() => {
        const interval = setInterval(() => {
            const newData = {
                time: dayjs().format('HH:mm:ss'),
                airQuality: Math.floor(Math.random() * 50) + 50, // Random AQI value between 50-100
                healthStatus: Math.floor(Math.random() * 30) + 70 // Random health status between 70-100
            }
            setData((prevData) => [...prevData, newData].slice(-10)) // Keep only the last 10 data points
        }, 5000) // Updates every 2 seconds

        return () => clearInterval(interval) // Cleanup interval on component unmount
    }, [])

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
                    dataKey="airQuality"
                    stroke="#8884d8"
                    activeDot={{ r: 8 }}
                    name="Air Quality Index (AQI)"
                    strokeWidth={3}
                />
                <Line
                    type="monotone"
                    dataKey="healthStatus"
                    stroke="#82ca9d"
                    name="Health Status"
                    strokeWidth={3}
                />
            </LineChart>
        </ResponsiveContainer>
    )
}

export default RealTimeMonitoring
