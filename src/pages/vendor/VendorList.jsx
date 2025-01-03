import React, { useState } from "react";
import {
  Table,
  Button,
  DatePicker,
  Popover,
  Space,
  Card,
  Flex,
  Input,
} from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  CrownOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { BiCloudDownload } from "react-icons/bi";
import {
  DateColumn,
  PhoneNoColumn,
  ProfileImageColumn,
  StatusColumn,
  VendorNameColumn,
} from "../../components/common/Columns";

const { RangePicker } = DatePicker;

const VendorList = () => {
  const navigate = useNavigate();

  const handleEdit = (record) => {
    console.log("Edit", record);
  };

  const handleDelete = (record) => {
    console.log("Delete", record);
  };

  const handleView = (record) => {
    console.log("View", record);
  };

  const handleMakeAdmin = (record) => {
    console.log("Make Admin", record);
  };

  return (
    <Card
      title="Vendor List"
      extra={
        <Flex align="center" gap={8}>
          <Input.Search placeholder="Search Vendor" />
          <RangePicker />
          <Button type="primary" icon={<PlusOutlined />}>
            Add Vendor
          </Button>
        </Flex>
      }
      bodyStyle={{ padding: 0 }}
      style={{ borderColor: "#d9d9d9", overflow: "hidden" }}
    >
      <Table
        columns={[
          ProfileImageColumn(),
          DateColumn(),
          VendorNameColumn(),
          PhoneNoColumn(),
          StatusColumn(),
          {
            title: "Action",
            dataIndex: "action",
            width: "15%",
            render: (_, record) => (
              <Flex gap={8}>
                <Button
                  icon={<EyeOutlined />}
                  onClick={() => navigate("/vendor/1")}
                />
                <Button icon={<EditOutlined />} />
                <Button danger icon={<DeleteOutlined />} />
              </Flex>
            ),
          },
        ]}
        bordered
        size="small"
        pagination={false}
        dataSource={Array(5).fill({
          key: "1",
          profile: "",
          vendorName: "John Doe",
          phoneNumber: "1234567890",
          accountStatus: "Active",
        })}
      />
    </Card>
  );
};

export default VendorList;
