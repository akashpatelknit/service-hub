import React from "react";
import { Tabs } from "antd";
import TableLayout from "./components/table-layout";
const onChange = (key) => {
  console.log(key);
};

const Files = () => {
  const tabItems = [
    {
      label: "Company",
      key: "1",
      children: <TableLayout tableName="Company" />,
    },
    {
      label: "Branch",
      key: "2",
      children: <TableLayout tableName="Branch" />,
    },
    {
      label: "Department",
      key: "3",
      children: <TableLayout tableName="Department" />,
    },
    {
      label: "Designation",
      key: "4",
      children: <TableLayout tableName="Designation" />,
    },
    {
      label: "Employee",
      key: "5",
      children: <TableLayout tableName="employee" />,
    },
  ];
  return <Tabs onChange={onChange} type="card" items={tabItems} />;
};
export default Files;
