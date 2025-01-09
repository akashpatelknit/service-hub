import { Button, Popover } from 'antd'
import React from 'react'

const content = (
    <div className="w-[100px] space-y-2">
        <Button
            type="primary"
            className="w-full">
            Mark as Read
        </Button>
        <Button
            type="primary"
            className="w-full">
            Attended
        </Button>
    </div>
)
const ViewAlert = ({ danger, type }) => {
    return (
        <Popover
            content={content}
            trigger="click">
            <Button
                type={type === 'alert' || type === 'alert-outline' ? 'primary' : 'default'}
                danger={danger}
                className="h-7 shandow-none px-2">
                View Now
            </Button>
        </Popover>
    )
}

export default ViewAlert
