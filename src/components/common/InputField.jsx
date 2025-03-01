import { Form, Input, Select, DatePicker, Flex, Upload } from 'antd';
import ImageUploader from '../UploadImage';
import PropTypes from 'prop-types';
import { useState } from 'react';
import KeywordsInput from '../../features/Dashboard/Category/modules/KeywordsInput';

const InputField = ({
  fieldType,
  label,
  name,
  onChange = () => {},
  options,
  required,
  setImageUrl,
  imageUrl,
  className,
  fileList,
  onPreview,
  setFileList,
  multiple,
  keywords,
  setKeywords,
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
          className={className}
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
          className={className}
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
          className={className}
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
          className={className}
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
          className={className}
        >
          <Select
            onChange={onChange}
            placeholder={`Select ${label} ${name}`}
            options={options}
            showSearch
            filterOption={(input, option) => option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0}
            allowClear
          />
        </Form.Item>
      );

    case 'image':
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
          className={className}
        >
          <Upload
            action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
            listType="picture-card"
            fileList={fileList}
            onChange={onChange}
            onPreview={onPreview}
            multiple
          >
            {fileList.length < 5 && '+ Upload'}
          </Upload>
        </Form.Item>
      );

    case 'date':
      return (
        <Flex vertical gap={8}>
          <span>{label}</span>
          <DatePicker onChange={onChange} style={{ width: '100%' }} />
        </Flex>
      );

    case 'keywords':
      return <KeywordsInput keywords={keywords} setKeywords={setKeywords} />;
    default:
      return null;
  }
};

InputField.propTypes = {
  fieldType: PropTypes.oneOf(['text', 'password', 'textarea', 'number', 'select', 'image', 'date']).isRequired,
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  onChange: PropTypes.func,
  options: PropTypes.array,
  required: PropTypes.bool,
  setImageUrl: PropTypes.func,
  imageUrl: PropTypes.string,
};

export default InputField;
