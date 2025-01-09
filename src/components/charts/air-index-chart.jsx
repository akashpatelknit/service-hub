import React from 'react'

const AirQualityChart = () => {
    return (
        <div className="w-full p-5 bg-white rounded-lg">
            <div className="flex justify-around mt-5">
                <div className="text-center flex flex-col items-center justify-center">
                    <div className="w-8 h-8 bg-[#5FD85B] rounded-full"></div>
                    <p className="mt-2 text-sm">Good</p>
                </div>
                <div className="text-center flex flex-col items-center justify-center">
                    <div className="w-8 h-8 bg-[#FCCF11] rounded-full"></div>
                    <p className="mt-2 text-sm">Normal</p>
                </div>
                <div className="text-center flex flex-col items-center justify-center">
                    <div className="w-8 h-8 bg-[#FF3352] rounded-full"></div>
                    <p className="mt-2 text-sm">Critical</p>
                </div>
            </div>
        </div>
    )
}

export default AirQualityChart
