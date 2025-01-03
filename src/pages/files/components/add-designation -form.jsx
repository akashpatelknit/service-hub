import { Flex, Form, Input } from "antd";
import React, { useState } from "react";

const AddDesignationForm = () => {
  const [form] = Form.useForm();
  const [formLayout, setFormLayout] = useState("vertical");
  const onFormLayoutChange = ({ layout }) => {
    setFormLayout(layout);
  };
  return (
    <Form
      layout={formLayout}
      form={form}
      initialValues={{
        layout: formLayout,
      }}
      onValuesChange={onFormLayoutChange}
      className="w-full"
    >
      <Flex vertical gap={20}>
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-3  gap-y-0 w-full mt-3">
            <Form.Item label="Designation Name">
              <Input placeholder="enter here.." className="w-full" />
            </Form.Item>
            <Form.Item label="Designation Description">
              <Input placeholder="enter here.." className="w-full" />
            </Form.Item>
          </div>
        </div>
      </Flex>
    </Form>
  );
};

export default AddDesignationForm;
