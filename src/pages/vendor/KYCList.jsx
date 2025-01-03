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
      title="KYC Request List"
      extra={
        <Flex align="center" gap={8}>
          <Input.Search
            placeholder="Search Vendor"
            style={{ width: "250px" }}
          />
          <RangePicker style={{ width: "250px" }} />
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
          {
            title: "Profile",
            width: "5%",
            render: () => (
              <img
                src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                }}
              />
            ),
          },
          {
            title: "Date & Time",
            dataIndex: "dateTime",
            width: "10%",
          },
          {
            title: "User Name",
            dataIndex: "vendorName",
          },
          {
            title: "Phone Number",
            dataIndex: "phoneNumber",
          },
          {
            title: "Account Status",
            dataIndex: "accountStatus",
          },
          {
            title: "Address",
            dataIndex: "address",
          },
          {
            title: "View",
            dataIndex: "action",
            render: (_, record) => (
              <Button
                icon={<EyeOutlined />}
                onClick={() => navigate("/kyclist/1")}
              />
            ),
          },
        ]}
        rowSelection={{
          type: "checkbox",
          onChange: (selectedRowKeys, selectedRows) => {
            console.log(selectedRowKeys, selectedRows);
          },
        }}
        bordered
        size="small"
        pagination={false}
        dataSource={Array(5).fill({
          key: "1",
          profile: "",
          dateTime: "12/12/2021",
          vendorName: "John Doe",
          phoneNumber: "1234567890",
          accountStatus: "Active",
          address: "Indian Institute of Technology Kanpur",
        })}
      />
    </Card>
  );
};

export default VendorList;
