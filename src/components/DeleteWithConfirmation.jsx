import { Popconfirm, Button } from 'antd';
import { DeleteOutlined, StopOutlined } from '@ant-design/icons';

const DeleteWithConfirmation = ({ title = '', onConfirm, disabled = false, children, type = 'delete' }) => {
  const icon = {
    delete: <DeleteOutlined />,
    block: <StopOutlined />,
  };
  return (
    <Popconfirm
      title={`${type} ${title?.toLowerCase()}.`}
      description={`Are you sure to ${type?.toLowerCase()} ${title?.toLowerCase()}?`}
      onConfirm={onConfirm}
      okText="Yes"
      cancelText="No"
      placement="topLeft"
    >
      <Button icon={icon[type]} disabled={disabled} variant="outline" danger size="small" />
    </Popconfirm>
  );
};

export default DeleteWithConfirmation;
