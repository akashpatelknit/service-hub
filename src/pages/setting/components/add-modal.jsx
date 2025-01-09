import { useState } from 'react'
import { Button, Modal } from 'antd'
import ModalContentWrapper from '../../../components/wrapper/modal-content-wrapper'
import ModalTitle from '../../../components/wrapper/modal-title-wrapper'
import AddCompanyForm from './add-company-form'
import ModalFooterWrapper from '../../../components/wrapper/modal-footer-wrapper'
import AddBranchForm from './add-branch-form'
import AddDepartmentForm from './add-department-form'
import AddDesignationForm from './add-designation -form'

const AddModal = ({ tableName }) => {
    const [open, setOpen] = useState(false)
    const showModal = () => setOpen(true)
    const handleOk = () => setOpen(false)
    const handleCancel = () => setOpen(false)

    const forms = {
        company: <AddCompanyForm />,
        branch: <AddBranchForm />,
        department: <AddDepartmentForm />,
        designation: <AddDesignationForm />
    }

    return (
        <>
            <Button
                type="primary"
                onClick={showModal}>
                Add {tableName}
            </Button>
            <Modal
                title={<ModalTitle title={`Add ${tableName}`} />}
                visible={open}
                onOk={handleOk}
                onCancel={handleCancel}
                width={tableName === 'Designation' || tableName === 'Department' ? 400 : 1000}
                centered
                footer={[
                    <ModalFooterWrapper key="footer">
                        <Button
                            key="cancel"
                            onClick={handleCancel}>
                            Cancel
                        </Button>
                        <Button
                            key="submit"
                            type="primary"
                            onClick={handleOk}>
                            Save
                        </Button>
                        ,
                    </ModalFooterWrapper>
                ]}>
                <ModalContentWrapper>{forms[tableName.toLowerCase()]}</ModalContentWrapper>
            </Modal>
        </>
    )
}

export default AddModal
