import { useState } from 'react'
import { Button, Modal } from 'antd'
import ModalContentWrapper from '../../../components/wrapper/modal-content-wrapper'
import ModalFooterWrapper from '../../../components/wrapper/modal-footer-wrapper'
import ModalTitle from '../../../components/wrapper/modal-title-wrapper'
import AddUserForm from './add-user-form'

const AddUserModal = ({ type = 'Add', data }) => {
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
            {type === 'Edit' ? (
                <Button
                    type="primary"
                    className="h-7 shadow-none"
                    onClick={() => showModal()}>
                    Edit
                </Button>
            ) : (
                <Button
                    type="primary"
                    className="shadow-none"
                    onClick={() => showModal()}>
                    {type} User
                </Button>
            )}

            <Modal
                open={open}
                title={<ModalTitle title={`${type} User`} />}
                onOk={handleOk}
                onCancel={handleCancel}
                bodyStyle={{
                    padding: 0
                }}
                centered
                style={{
                    padding: 0
                }}
                width={1000}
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
                            {type === 'Edit' ? 'Update' : 'Add'}
                        </Button>
                    </ModalFooterWrapper>
                ]}>
                <ModalContentWrapper>
                    <AddUserForm data={data} />
                </ModalContentWrapper>
            </Modal>
        </>
    )
}
export default AddUserModal
