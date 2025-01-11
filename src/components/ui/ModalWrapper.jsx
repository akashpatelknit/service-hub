import React, { useState } from 'react'

import { Button, Modal, Flex, Divider } from 'antd'

const ModalWrapper = ({ children, title, saveButtonText, onSave }) => {
    const [isModalVisible, setIsModalVisible] = useState(false)
    const handleOk = () => {
        setIsModalVisible(false)
    }

    const onCancel = () => {
        setIsModalVisible(false)
    }
    return (
        <>
            <Button
                type="primary"
                onClick={() => setIsModalVisible(true)}>
                {saveButtonText} Notification
            </Button>
            <Modal
                title={<span className="px-5 font-medium">{title}</span>}
                visible={isModalVisible}
                onOk={handleOk}
                onCancel={onCancel}
                width={400}
                centered
                footer={null}>
                <Divider style={{ margin: '10px 0px' }} />
                {children}
            </Modal>
        </>
    )
}

export default ModalWrapper
