import React from 'react'

const Time = () => {
    return (
        <div className="flex items-center gap-6 h-full w-full">
            <div className="w-24 h-24 rounded-full bg-cardbg flex items-center justify-center border">
                <span className="text-4xl">17</span>
            </div>
            <div>
                <p className="text-black font-medium">
                    Monday, <br /> October 2027
                </p>
            </div>
            <div className="min-h-[50px] h-full border-l"></div>
        </div>
    )
}

export default Time
