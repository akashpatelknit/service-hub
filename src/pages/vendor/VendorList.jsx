import React, { useEffect, useState } from "react";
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
  PlusOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import {
  DateColumn,
  PhoneNoColumn,
  ProfileImageColumn,
  StatusColumn,
  VendorNameColumn,
} from "../../components/common/Columns";
import axios from "axios";

const { RangePicker } = DatePicker;

const VendorList = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [tableData, setTableData] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (search.length > 0) {
      const filteredData = data.filter((item) => {
        return item.firstName.toLowerCase().includes(search.toLowerCase());
      });
      setTableData(filteredData);
    } else {
      handleGetKYCList();
    }
  }, [search]);

  console.log("tableData", tableData);

  const handleGetKYCList = () => {
    setLoading(true);
    axios
      .get("/vendor")
      .then((res) => {
        console.log(res.data);
        setData(res.data);
        setTableData(res.data);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <Card
      title="Vendor List"
      extra={
        <Flex align="center" gap={8}>
          <Input.Search placeholder="Search Vendor" />
          <RangePicker />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate("/vendor/add")}
          >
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
                  onClick={() => navigate(`/vendor/${record._id}`)}
                />
                <Button icon={<EditOutlined />} />
                <Button danger icon={<DeleteOutlined />} />
              </Flex>
            ),
          },
        ]}
        bordered
        size="small"
        dataSource={tableData}
      />
    </Card>
  );
};

export default VendorList;
