import { RadialBarChart, RadialBar, Legend, Tooltip } from 'recharts'

const CO2LevelIndicator = ({ co2Level }) => {
    const data = [
        {
            name: 'Safe',
            value: co2Level >= 0 && co2Level <= 400 ? co2Level : 0,
            fill: '#5FD85B'
        },
        {
            name: 'Moderate',
            value: co2Level > 400 && co2Level <= 800 ? co2Level : 0,
            fill: '#FFCE34'
        },
        { name: 'Bad', value: co2Level > 800 ? co2Level : 0, fill: '#FF0000' }
    ]

    return (
        <div
            className="w-full h-full flex justify-center items-start"
            style={{ textAlign: 'center', fontSize: '14px' }}>
            <RadialBarChart
                width={200}
                height={250}
                innerRadius="10%"
                outerRadius="90%"
                data={data}
                startAngle={180}
                endAngle={0}>
                <RadialBar
                    minAngle={15}
                    background
                    clockWise
                    dataKey="value"
                />
                <Legend
                    iconSize={10}
                    layout="horizontal"
                    verticalAlign="top"
                    align="center"
                />
                <Tooltip formatter={(value) => `${value} ppm`} />
            </RadialBarChart>
        </div>
    )
}

const App = ({ co2Level }) => {
    return (
        // <div className="w-full h-full flex justify-center items-start">
        <CO2LevelIndicator co2Level={co2Level} />
        // </div>
    )
}

export default App
