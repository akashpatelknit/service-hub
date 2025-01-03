import { Avatar, Card, Flex, Table, Image, Input, Button } from "antd";
import React from "react";
import { ProfileImageColumn } from "../../../components/common/Columns";

import { DollarOutlined } from "@ant-design/icons";
import VendorServiceTable from "../../../components/tables/VendorServiceTable";
import VendorProductTable from "../../../components/tables/VendorProductTable";

const VendorProfile = () => {
  return (
    <Flex vertical gap={16}>
      <Card style={{ borderColor: "#d9d9d9" }}>
        <Flex gap={50} style={{ width: "100%" }}>
          <Avatar
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D"
            style={{ height: 150, width: 150 }}
            shape="square"
          />
          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
            }}
          >
            <Flex vertical gap={8}>
              <span style={{ fontWeight: 500 }}>Name</span>
              <span>John Doe</span>
            </Flex>
            <Flex vertical gap={8}>
              <span style={{ fontWeight: 500 }}>Email</span>
              <span>John Doe</span>
            </Flex>
            <Flex vertical gap={8}>
              <span style={{ fontWeight: 500 }}>Phone</span>
              <span>John Doe</span>
            </Flex>
            <Flex vertical gap={8}>
              <span style={{ fontWeight: 500 }}>Address</span>
              <span>John Doe</span>
            </Flex>
            <Flex vertical gap={8}>
              <span style={{ fontWeight: 500 }}>Date of joining</span>
              <span>John Doe</span>
            </Flex>
            <Flex vertical gap={8}>
              <span style={{ fontWeight: 500 }}>Status</span>
              <span>John Doe</span>
            </Flex>
          </div>
        </Flex>
      </Card>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
        }}
      >
        <Card className="w-full" style={{ borderColor: "#d9d9d9" }}>
          <div className="text-[#252C58] w-full">
            <div className="flex items-center justify-between w-full">
              <span className="text-[16px] font-bold">Total Earning</span>
              <div className="h-10 w-10 rounded-lg bg-[#26A0FC] flex items-center justify-center text-white">
                <DollarOutlined style={{ fontSize: 20 }} />
              </div>
            </div>
            <span className=" font-medium text-[18px]">34</span>
          </div>
        </Card>
        <Card className="w-full" style={{ borderColor: "#d9d9d9" }}>
          <div className="text-[#252C58] w-full">
            <div className="flex items-center justify-between w-full">
              <span className="text-[16px] font-bold">Total Earning</span>
              <div className="h-10 w-10 rounded-lg bg-[#26A0FC] flex items-center justify-center text-white">
                <DollarOutlined style={{ fontSize: 20 }} />
              </div>
            </div>
            <span className=" font-medium text-[18px]">34</span>
          </div>
        </Card>

        <Card
          vertical
          justify="space-between"
          gap={8}
          style={{ border: "1px solid #d9d9d9", padding: 8 }}
          bodyStyle={{ padding: 0 }}
        >
          <Flex vertical justify="space-between" gap={8}>
            <Input placeholder="Lead per cost" />
            <Input placeholder="Minimum balance required" />
            <Button type="primary" style={{ width: "fit-content" }}>
              Save
            </Button>
          </Flex>
        </Card>
        <Card
          bodyStyle={{ padding: 0 }}
          title="Vendor ID Card"
          size="small"
          style={{
            borderColor: "#d9d9d9",
            width: "fit-content",
            height: 150,
            overflow: "hidden",
          }}
        >
          <Image
            src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
            style={{
              width: "100%",
              height: 120,
              objectFit: "contain",
            }}
            children="Vendor ID Card"
          />
        </Card>
      </div>

      <VendorServiceTable />
      <VendorProductTable />
    </Flex>
  );
};

export default VendorProfile;
