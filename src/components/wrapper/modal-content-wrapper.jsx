import React from 'react'
import CustomDivider from '../ui/custom-divider'

const ModalContentWrapper = ({ children }) => {
    return (
        <>
            <CustomDivider />
            <div className="px-5 w-full mx-auto">{children}</div>
            <CustomDivider />
        </>
    )
}

export default ModalContentWrapper
