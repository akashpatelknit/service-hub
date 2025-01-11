import React from 'react'
import ModalWrapper from '../../../components/ui/ModalWrapper'
import AddNotificationForm from '../../../components/notification/AddNotificationForm'

const AddNotificationModal = ({ handleGetNotification }) => {
    return (
        <ModalWrapper
            title="Add Notification"
            saveButtonText="Add">
            <AddNotificationForm handleGetNotification={handleGetNotification} />
        </ModalWrapper>
    )
}

export default AddNotificationModal
