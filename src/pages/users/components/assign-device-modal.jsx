import { useState } from 'react'
import { Button, Modal } from 'antd'
import ModalContentWrapper from '../../../components/wrapper/modal-content-wrapper'
import ModalFooterWrapper from '../../../components/wrapper/modal-footer-wrapper'
import ModalTitle from '../../../components/wrapper/modal-title-wrapper'
import AssignDeviceForm from './assign-device-form'

const AssignDeviceModal = () => {
    const [loading, setLoading] = useState(false)
    const [open, setOpen] = useState(false)
    const showModal = () => {
        setOpen(true)
    }
    const handleOk = () => {
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
            setOpen(false)
        }, 3000)
    }
    const handleCancel = () => {
        setOpen(false)
    }
    return (
        <>
            <Button
                type="primary"
                className="h-7 shadow-none"
                onClick={() => showModal()}>
                Assign Device
            </Button>

            <Modal
                open={open}
                title={<ModalTitle title="Assign Device" />}
                onOk={handleOk}
                onCancel={handleCancel}
                bodyStyle={{
                    padding: 0
                }}
                centered
                style={{
                    padding: 0
                }}
                width={400}
                footer={[
                    <ModalFooterWrapper key={1}>
                        <Button
                            key="back"
                            onClick={handleCancel}>
                            Cancel
                        </Button>
                        <Button
                            key="submit"
                            type="primary"
                            loading={loading}
                            onClick={handleOk}>
                            Assign
                        </Button>
                    </ModalFooterWrapper>
                ]}>
                <ModalContentWrapper>
                    <AssignDeviceForm />
                </ModalContentWrapper>
            </Modal>
        </>
    )
}
export default AssignDeviceModal
