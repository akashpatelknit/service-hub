import PieChartAssetsStatus from './pie'
import PieChartZoneBasedAirQuality from './pie-zone-based'
import BarChartWithVisualMap from './BarChartWithVisualMap'
import CO2BarChartWithVisualMap from './co2'
import { Button, Popover, Select, Tooltip } from 'antd'

import { ExclamationCircleOutlined } from '@ant-design/icons'

const items = [
    {
        title: 'CO₂',
        value: 650,
        popupTitle: 'CO2 (Carbon Dioxide)',
        desc: 'Monitors the level of carbon dioxide, which can indicate ventilation quality in indoor spaces.'
    },
    {
        title: 'TVOC',
        value: 400,
        popupTitle: 'TVOC (Total Volatile Organic Compounds)',
        desc: 'Detects a range of organic chemicals in the air, such as those from cleaning products, paints, and fuels, which can impact indoor air quality.'
    },
    {
        title: 'HCHO',
        value: 500,
        popupTitle: 'HCHO (Formaldehyde)',
        desc: ' Measures the concentration of formaldehyde, a VOC that can come from building materials and furnishings.'
    },
    {
        title: 'PM2.5',
        value: 900,
        popupTitle: 'PM2.5 (Particulate Matter)',
        desc: 'Measures fine particulate matter that is 2.5 micrometers or smaller. PM2.5 particles can be harmful when inhaled.'
    },
    {
        title: 'Temperature',
        value: 500,
        popupTitle: 'Temperature',
        desc: 'Provides the ambient air temperature, important for understanding environmental conditions.'
    },
    {
        title: 'Humidity',
        value: 5660,
        popupTitle: 'Humidity',
        desc: 'Measures the relative humidity level, which affects comfort and air quality.'
    }
]

const Charts = () => {
    return (
        <div className="flex flex-col gap-5">
            <div className="flex gap-3 items-center justify-between w-full border px-3 py-2 rounded-2xl">
                <span className=" font-lexend font-medium">Air Quality</span>
                <Select
                    className="w-[180px]"
                    placeholder="Select zone.."
                />
            </div>
            <div className="flex gap-3 justify-between w-full">
                {items.map((item, index) => (
                    <LevelIndicator
                        key={index}
                        {...item}
                    />
                ))}
            </div>
            <div className="flex items-start gap-5 ">
                <div className="w-[70%] flex flex-col gap-5">
                    <div className="h-[400px] w-full flex items-center bg-cardbg rounded-3xl gap-3 border overflow-hidden">
                        <div className="flex justify-center flex-col w-[50%]">
                            <div className="p-5 text-center">
                                <p className="text-[17px] font-medium">Assets Status Breakdown</p>
                            </div>
                            <div className="mb-5 h-[320px] w-full flex items-center justify-center">
                                <PieChartAssetsStatus />
                            </div>
                        </div>
                        <div className="border-l self-stretch max-h-[300px] mt-14"></div>
                        <div className="flex justify-center flex-col w-[50%]">
                            <div className="p-5 text-center">
                                <p className="text-[17px] font-medium whitespace-nowrap">Zone-Based Air Quality Distribution</p>
                            </div>
                            <div className="mb-5 h-[320px] w-full flex items-center justify-center">
                                <PieChartZoneBasedAirQuality />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-[30%] h-full flex flex-col gap-5">
                    <div className="w-full border rounded-3xl h-[400px]">
                        <div className="flex items-center justify-between px-3 py-2 font-medium bg-cardbg rounded-tl-3xl rounded-tr-3xl border-b">
                            <span>Air Quality Indication </span>
                            <Select
                                className="w-[180px]"
                                placeholder="Select zone.."
                            />
                        </div>
                        <div className="w-[100%] h-full flex items-start gap-5">
                            <BarChartWithVisualMap />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Charts

const LevelIndicator = ({ title, value, popupTitle, desc }) => {
    return (
        <div className="bg-cardbg  rounded-3xl border pb-3 h-[168px] w-full">
            <div className="flex items-center justify-between px-3 py-2 font-medium text-sm bg-cardbg rounded-tl-3xl rounded-tr-3xl border-b">
                <span>{title}</span>
                <Popover
                    content={
                        <div className="max-w-[300px]">
                            <span className="text-gray-600">{desc}</span>
                        </div>
                    }
                    title={popupTitle}>
                    <Button
                        type="secondary"
                        className="h-0">
                        <ExclamationCircleOutlined className="text-gray-500" />
                    </Button>
                </Popover>
            </div>
            <div className="w-[100%] h-full flex items-start">
                <CO2BarChartWithVisualMap co2Level={value} />
            </div>
        </div>
    )
}
