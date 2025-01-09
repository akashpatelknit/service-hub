import { Popconfirm, Button } from 'antd'
import { DeleteOutlined, StopOutlined } from '@ant-design/icons'

const DeleteWithConfirmation = ({ title = '', onConfirm, disabled = false, children, type = 'Delete' }) => {
    const icon = {
        delete: <DeleteOutlined />,
        block: <StopOutlined />
    }
    return (
        <Popconfirm
            title={`${type} ${title?.toLowerCase()}.`}
            description={`Are you sure to ${type?.toLowerCase()} ${title?.toLowerCase()}?`}
            onConfirm={onConfirm}
            okText="Yes"
            cancelText="No">
            <Button
                icon={icon[type]}
                disabled={disabled}
                variant="outline"
                danger
                size="small">
                {children ? children : type}
            </Button>
        </Popconfirm>
    )
}

export default DeleteWithConfirmation
