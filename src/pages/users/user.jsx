// import { Button } from "../../components/ui/button";
import {
  BlockOutlined,
  CloudDownloadOutlined,
  DeleteOutlined,
  ImportOutlined,
  StopOutlined,
} from "@ant-design/icons";
import CustomTag from "../../components/ui/custom-tag";
import { usersTableData } from "../../lib/data";
import { Button, Card, Flex, Popconfirm, Table } from "antd";
import AddUserModal from "./components/add-user-modal";
import AssignDeviceModal from "./components/assign-device-modal";
import Time from "../../components/common/time/time";
import { useState } from "react";
import ViewAlert from "../../components/ui/view-alert";
import {
  AddressColumn,
  DateColumn,
  PhoneNoColumn,
  ProfileImageColumn,
  StatusColumn,
  UserNameColumn,
} from "../../components/common/Columns";

const Users = () => {
  const [selectedList, setSelectedPatient] = useState([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);

  const onSelectChange = (newSelectedRowKeys) => {
    setSelectedRowKeys(newSelectedRowKeys);
    setSelectedPatient(newSelectedRowKeys); // Assuming you want to store selected row keys in the state
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };

  const shiftSummaryColumns = [
    ProfileImageColumn(),
    DateColumn(),
    UserNameColumn(),
    PhoneNoColumn(),
    StatusColumn(),
    AddressColumn(),
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Flex gap={5}>
          <AddUserModal type="Edit" data={record} />
          <Popconfirm
            title="Delete user."
            description="Are you sure to delete user?"
            onConfirm={confirm}
            // onCancel={cancel}
            okText="Yes"
            cancelText="No"
          >
            <Button
              icon={<DeleteOutlined />}
              variant="outline"
              danger
              className="h-7 w-fit px-2 gap-1 shadow-none"
            >
              Delete
            </Button>
          </Popconfirm>
          <Popconfirm
            title="Delete user."
            description="Are you sure to delete user?"
            onConfirm={confirm}
            // onCancel={cancel}
            okText="Yes"
            cancelText="No"
          >
            <Button
              icon={<StopOutlined />}
              variant="outline"
              danger
              className="h-7 w-fit px-2 gap-1 shadow-none"
            >
              Block
            </Button>
          </Popconfirm>
        </Flex>
      ),
    },
  ];

  return (
    <Card
      title="Users"
      bodyStyle={{ padding: 0 }}
      extra={
        <div className="flex items-center justify-center gap-3">
          <AddUserModal />
          <Popconfirm
            title="Delete selected users."
            description="Are you sure to delete selected users?"
            onConfirm={confirm}
            // onCancel={cancel}
            okText="Yes"
            cancelText="No"
          >
            <Button type="primary" danger disabled={selectedList.length === 0}>
              Delete
            </Button>
          </Popconfirm>
          <Button>
            <ImportOutlined />
            Imprt
          </Button>
          <Button disabled={selectedList.length === 0}>
            <CloudDownloadOutlined />
            Export
          </Button>
        </div>
      }
    >
      <Table
        columns={shiftSummaryColumns}
        dataSource={usersTableData}
        bordered
        rowClassName="text-[#8F93A9] font-lexend text-[15px] rounded-3xl"
        style={{
          borderRadius: 0,
          border: "none",
        }}
        rowSelection={rowSelection}
        className="custom-ant-table-normal"
        footer={null}
      />
    </Card>
  );
};

export default Users;
