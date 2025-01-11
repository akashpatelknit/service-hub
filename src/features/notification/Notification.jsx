import React from 'react'
import NotificationTable from '../../components/notification/NotificationTable'
import columns from './utils/columns'

const Notification = () => {
    return (
        <div>
            <NotificationTable column={columns.vendolNotificationColumns} />
        </div>
    )
}

export default Notification
