import { Form, Input, Select, DatePicker } from 'antd';
import ImageUploader from '../UploadImage';
import PropTypes from 'prop-types';

const InputField = ({ fieldType, label, name, onChange = () => {}, options, required, setImageUrl, imageUrl }) => {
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
          style={{ marginBottom: 0 }}
        >
          <ImageUploader setImageUrl={setImageUrl} imageUrl={imageUrl} />
        </Form.Item>
      );
    case 'date':
      return <DatePicker onChange={onChange} />;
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
