import { Avatar, Button, Card, Flex, Table } from "antd";
import TextArea from "antd/es/input/TextArea";
import React from "react";

const KYCProfile = () => {
  return (
    <Flex vertical gap={16}>
      <Card style={{ borderColor: "#d9d9d9", overflow: "hidden" }}>
        <Flex gap={50} style={{ width: "100%" }}>
          <Avatar
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D"
            style={{ height: 150, width: 150 }}
            shape="square"
          />
          <Flex
            justify="space-between"
            style={{ width: "100%", flexWrap: "wrap" }}
            gap={30}
          >
            <Flex vertical gap={8}>
              <span style={{ fontWeight: 500, minWidth: 300 }}>Name</span>
              <span>John Doe</span>
            </Flex>
            <Flex vertical gap={8}>
              <span style={{ fontWeight: 500, minWidth: 300 }}>Email</span>
              <span>John Doe</span>
            </Flex>
            <Flex vertical gap={8}>
              <span style={{ fontWeight: 500, minWidth: 300 }}>Phone</span>
              <span>John Doe</span>
            </Flex>
            <Flex vertical gap={8}>
              <span style={{ fontWeight: 500, minWidth: 300 }}>Address</span>
              <span>John Doe</span>
            </Flex>
            <Flex vertical gap={8}>
              <span style={{ fontWeight: 500, minWidth: 300 }}>
                Date of joining
              </span>
              <span>John Doe</span>
            </Flex>
            <Flex vertical gap={8}>
              <span style={{ fontWeight: 500, minWidth: 300 }}>Status</span>
              <span>John Doe</span>
            </Flex>
          </Flex>
        </Flex>
      </Card>
      <Card style={{ borderColor: "#d9d9d9", overflow: "hidden" }}>
        <Flex gap={50} style={{ width: "100%" }}>
          <div style={{ flex: 1 }}>
            <img
              src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
              style={{
                width: "100%",
                height: 300,
                borderRadius: 10,
                objectFit: "cover",
              }}
            />
          </div>
          <Flex vertical style={{ flex: 1 }}>
            <Flex style={{ width: "100%" }} gap={16}>
              <Button type="primary" size="large" style={{ width: "100%" }}>
                Approve
              </Button>
              <Button
                type="primary"
                danger
                size="large"
                style={{ width: "100%" }}
              >
                Reject
              </Button>
            </Flex>
            <Flex vertical gap={8} style={{ marginTop: 30 }}>
              <span style={{ fontWeight: 500 }}>Reason for Rejection</span>
              <TextArea
                rows={6}
                placeholder="Enter the reason for rejection here..."
              />
            </Flex>
            <Button
              type="primary"
              size="large"
              style={{ width: "100%", marginTop: 16 }}
            >
              Submit
            </Button>
          </Flex>
        </Flex>
      </Card>
    </Flex>
  );
};

export default KYCProfile;
