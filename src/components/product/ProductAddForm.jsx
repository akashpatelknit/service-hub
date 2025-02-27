import React, { useState } from 'react';
import { Card, Input, Select, DatePicker, Upload, Button, Form } from 'antd';
import TextArea from 'antd/es/input/TextArea';
import { InboxOutlined, UploadOutlined } from '@ant-design/icons';
import ImgCrop from 'antd-img-crop';

const { Option } = Select;
const { Dragger } = Upload;

const ProductAddForm = () => {
  const [fileList, setFileList] = useState([
    {
      uid: '-1',
      name: 'image.png',
      status: 'done',
      url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
    },
  ]);
  const onChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };
  const onPreview = async (file) => {
    let src = file.url;
    if (!src) {
      src = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(file.originFileObj);
        reader.onload = () => resolve(reader.result);
      });
    }
    const image = new Image();
    image.src = src;
    const imgWindow = window.open(src);
    imgWindow?.document.write(image.outerHTML);
  };
  return (
    <Form layout="vertical">
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-4">
          <Card title="Description" styles={{ body: { padding: 16 }, header: { padding: 16 } }}>
            <Form.Item
              label="Product Name"
              name="productName"
              rules={[{ required: true, message: 'Please enter product name' }]}
              className="mb-3"
            >
              <Input placeholder="Name of your product" />
            </Form.Item>
            <Form.Item label="Product Description" name="productDescription" className="mb-3">
              <TextArea placeholder="Description of your product" />
            </Form.Item>
          </Card>
          <Card title="Product Categories" styles={{ body: { padding: 16 }, header: { padding: 16 } }}>
            <Form.Item label="Product Category" name="productCategory" className="mb-3">
              <Select placeholder="Select category">
                <Option value="next">Next.js</Option>
                <Option value="sveltekit">SvelteKit</Option>
                <Option value="astro">Astro</Option>
                <Option value="nuxt">Nuxt.js</Option>
              </Select>
            </Form.Item>
            <Form.Item label="Product Tags" name="productTags" className="mb-3">
              <Input placeholder="Tags" />
            </Form.Item>
            <Form.Item label="Short Description" name="shortDescription" className="mb-3">
              <TextArea placeholder="Short Description of product" />
            </Form.Item>
          </Card>
          <Card title="Publish" styles={{ body: { padding: 16 }, header: { padding: 16 } }}>
            <Form.Item label="Status" name="status" className="mb-3">
              <Select placeholder="Select status">
                <Option value="draft">Draft</Option>
                <Option value="published">Published</Option>
              </Select>
            </Form.Item>
            <Form.Item label="Visibility" name="visibility" className="mb-3">
              <Select placeholder="Select visibility">
                <Option value="public">Public</Option>
                <Option value="private">Private</Option>
              </Select>
            </Form.Item>
            <Form.Item label="Publish Date" name="publishDate" className="mb-3">
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
          </Card>
        </div>
        <div className="flex flex-col gap-4">
          <Card title="General Information" styles={{ body: { padding: 16 }, header: { padding: 16 } }}>
            <Form.Item label="Manufacturer Name" name="manufacturerName" className="mb-3">
              <Input placeholder="Enter manufacturer name" />
            </Form.Item>
            <Form.Item label="Manufacturer Brand" name="manufacturerBrand" className="mb-3">
              <Input placeholder="Enter manufacturer brand" />
            </Form.Item>
            <Form.Item label="Short Description" name="generalShortDescription" className="mb-3">
              <TextArea placeholder="Short description of product" />
            </Form.Item>
            <div className="grid grid-cols-2 gap-4">
              <Form.Item label="Stocks" name="stocks" className="mb-3">
                <Input placeholder="Enter stocks" />
              </Form.Item>
              <Form.Item label="Price" name="price" className="mb-3">
                <Input placeholder="Enter price" />
              </Form.Item>
              <Form.Item label="Discount" name="discount" className="mb-3">
                <Input placeholder="Enter discount" />
              </Form.Item>
              <Form.Item label="SKU" name="sku" className="mb-3">
                <Input placeholder="Enter SKU" />
              </Form.Item>
            </div>
          </Card>
          <Card title="Product Gallery" styles={{ body: { padding: 16 }, header: { padding: 16 } }}>
            <Form.Item label="Upload Images" name="productImages" className="mb-3">
              {/* <ImgCrop rotationSlider> */}
              <Upload
                action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
                listType="picture-card"
                fileList={fileList}
                onChange={onChange}
                onPreview={onPreview}
                multiple
              >
                {fileList.length < 8 && '+ Upload'}
              </Upload>
              {/* </ImgCrop> */}
            </Form.Item>
          </Card>
        </div>
      </div>
      <div className="mt-4">
        <Button type="primary" htmlType="submit">
          Submit
        </Button>
      </div>
    </Form>
  );
};

export default ProductAddForm;
