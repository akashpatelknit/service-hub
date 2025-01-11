import React, { useState } from 'react'
import { Badge, Button, Drawer } from 'antd'
import ViewAlert from './view-alert'
import { alertData1 } from '../../lib/data'

import { BellOutlined } from '@ant-design/icons'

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
                <Button
                    onClick={showDrawer}
                    size="large"
                    icon={<BellOutlined style={{ fontSize: 18 }} />}
                />
            </Badge>

            <Drawer
                title="Notifications"
                onClose={onClose}
                open={open}
                extra={<Button type="text">Mark all as read</Button>}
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
