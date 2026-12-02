import { Form, Input, Select, DatePicker, Flex, Upload, Image } from 'antd';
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
  productDetails,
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
          name="images"
          rules={[
            {
              required: required,
              message: `Please select ${label}!`,
            },
          ]}
          className={className}
        >
          {productDetails?._id && (
            <div className="mb-2">
              <span className="block mb-1">Existing Images:</span>
              <div className="flex gap-2">
                {productDetails.productImages && productDetails.productImages.length > 0 ? (
                  productDetails.productImages.map((img, index) => (
                    <Image
                      key={index}
                      src={img}
                      alt={`Product Image ${index + 1}`}
                      className="h-20 w-20 object-cover"
                    />
                  ))
                ) : (
                  <span>No images available</span>
                )}
              </div>
            </div>
          )}
          <Upload
            action={`http://localhost:8000/api/v1/products/${productDetails?._id}/images`}
            listType="picture-card"
            fileList={fileList}
            onChange={onChange}
            onPreview={onPreview}
            multiple
            name="images" // Important: matches your backend field name
            accept="image/*" // Only allow images
            beforeUpload={(file) => {
              // Validate file type
              const isImage = file.type.startsWith('image/');
              if (!isImage) {
                message.error('You can only upload image files!');
              }

              // Validate file size (10MB)
              const isLt10M = file.size / 1024 / 1024 < 10;
              if (!isLt10M) {
                message.error('Image must be smaller than 10MB!');
              }

              return isImage && isLt10M;
            }}
            // Add headers if you need authentication
            // headers={{
            //   'Authorization': `Bearer ${your_token}`
            // }}
          >
            Upload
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
