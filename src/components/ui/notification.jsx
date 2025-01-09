import React, { useState } from 'react'
import { Badge, Button, Drawer } from 'antd'
import { FaRegBell } from 'react-icons/fa'
import ViewAlert from './view-alert'
import { alertData1 } from '../../lib/data'
import { alert } from '../../assets'

const NotificationDrawer = () => {
    const [open, setOpen] = useState(false)

    const showDrawer = () => {
        setOpen(true)
    }

    const onClose = () => {
        setOpen(false)
    }

    return (
        <>
            <Badge
                count={5}
                style={{
                    top: 5,
                    right: 10
                }}>
                <div
                    className="h-12 w-12 flex items-center justify-center bg-cardbg rounded-full border cursor-pointer"
                    onClick={showDrawer}>
                    <FaRegBell
                        size={20}
                        className="text-[#8A8A8F]"
                    />
                </div>
            </Badge>

            <Drawer
                title={
                    <div className="flex items-center gap-3 text-green-500 font-semibold text-[16px]">
                        <img
                            src={alert}
                            alt=""
                        />{' '}
                        Alert
                    </div>
                }
                onClose={onClose}
                open={open}
                width={400}>
                <div className="customscrollbar max-h-[670px]  overflow-y-scroll">
                    <p className="w-full flex items-start justify-between whitespace-nowrap text-gray-400 mb-5 pr-2 text-xs">
                        <span>Recent</span>
                        <span>View All</span>
                    </p>
                    <div className="space-y-6">
                        {alertData1.map((item, index) => (
                            <AlertMessage
                                {...item}
                                key={index}
                            />
                        ))}
                    </div>
                    <p className="w-full flex items-start justify-between whitespace-nowrap text-gray-400 my-5 mt-10 pr-2 text-xs">
                        <span>Normal</span>
                        <span>View All</span>
                    </p>
                    <div className="space-y-6">
                        {alertData1.map((item, index) => (
                            <AlertMessage
                                {...item}
                                key={index}
                            />
                        ))}
                    </div>
                </div>
            </Drawer>
        </>
    )
}

export default NotificationDrawer

const AlertMessage = ({ alertType, timestamp }) => {
    return (
        <div className="flex items-start justify-between pr-2">
            <div>
                <p className="text-sm">{alertType}</p>
                <span className="text-muted text-xs">{timestamp}</span>
            </div>
            <div className="flex items-start gap-5">
                <ViewAlert type="alert" />
            </div>
        </div>
    )
}
