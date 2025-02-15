import { Form, Input, Select, DatePicker } from 'antd';
import React from 'react';
import ImageUploader from '../UploadImage';

const InputField = ({
  fieldType,
  label,
  name,
  onChange = () => {},
  options,
  required,
  setImageUrl,
  imageUrl,
  form,
}) => {
  switch (fieldType) {
    case 'text':
      return (
        <Form.Item
          label={label}
          name={name}
          rules={[
            {
              required: required,
              message: `Please input ${label}!`,
            },
          ]}
          style={{ marginBottom: 0 }}
        >
          <Input onChange={onChange} placeholder={`Enter ${label}`} />
        </Form.Item>
      );

    case 'password':
      return (
        <Form.Item
          label={label}
          name={name}
          rules={[
            {
              required: required,
              message: `Please input ${label}!`,
            },
          ]}
          style={{ marginBottom: 0 }}
        >
          <Input.Password onChange={onChange} placeholder={`Enter ${label}`} />
        </Form.Item>
      );

    case 'textarea':
      return (
        <Form.Item
          label={label}
          name={name}
          rules={[
            {
              required: required,
              message: `Please input ${label}!`,
            },
          ]}
          style={{ marginBottom: 0 }}
        >
          <Input.TextArea onChange={onChange} placeholder={`Enter ${label}`} />
        </Form.Item>
      );

    case 'number':
      return (
        <Form.Item
          label={label}
          name={name}
          rules={[
            {
              required: required,
              message: `Please input ${label}!`,
            },
          ]}
          style={{ marginBottom: 0 }}
        >
          <Input type="number" onChange={onChange} placeholder={`Enter ${label}`} />
        </Form.Item>
      );

    case 'select':
      return (
        <Form.Item
          label={label}
          name={name}
          rules={[
            {
              required: required,
              message: `Please select ${label}!`,
            },
          ]}
          style={{ marginBottom: 0 }}
        >
          <Select onChange={onChange} placeholder={`Select ${label}`} options={options} />
        </Form.Item>
      );
    // case 'image':
    //   return (
    //     <Form.Item
    //       label={label}
    //       name={name}
    //       rules={[
    //         {
    //           required: required,
    //           message: `Please select ${label}!`,
    //         },
    //       ]}
    //       style={{ marginBottom: 0 }}
    //     >
    //       <ImageUploader setImageUrl={setImageUrl} imageUrl={imageUrl} />
    //     </Form.Item>
    //   );
    case 'date':
      return <DatePicker onChange={onChange} />;
    default:
      return null;
  }

  return null;
};

export default InputField;
