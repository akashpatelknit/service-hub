import React, { useState, useEffect } from 'react';
import { Upload, Button, message, Modal, Image } from 'antd';
import { UploadOutlined, PlusOutlined, InboxOutlined } from '@ant-design/icons';
import { LoadingOutlined } from '@ant-design/icons';
import { Form, Input } from 'antd';
import { customUpload } from '../services/uploadImage';

const { Dragger } = Upload;

const AntdImageUploader = () => {
  const [fileList, setFileList] = useState([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState('');
  const [previewTitle, setPreviewTitle] = useState('');

  // State to store uploaded image URLs
  const [uploadedImageUrls, setUploadedImageUrls] = useState([]);

  console.log('fileList', fileList);
  console.log('uploadedImageUrls', uploadedImageUrls);

  // Update uploaded URLs whenever fileList changes
  useEffect(() => {
    const urls = fileList
      .filter((file) => file.status === 'done' && file.url)
      .map((file) => ({
        uid: file.uid,
        name: file.name,
        url: file.url,
        uploadedAt: new Date().toISOString(),
      }));

    setUploadedImageUrls(urls);
  }, [fileList]);

  // Handle file list changes
  const handleChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  // Handle successful upload
  const handleSuccess = (url, file) => {
    message.success(`${file.name} uploaded successfully!`);

    // Update file list with download URL
    setFileList((prevList) =>
      prevList.map((item) => (item.uid === file.uid ? { ...item, url: url, status: 'done' } : item))
    );
  };

  // Handle upload error
  const handleError = (error) => {
    message.error(error.message || 'Upload failed!');
  };

  // Handle file removal
  const handleRemove = (file) => {
    const newFileList = fileList.filter((item) => item.uid !== file.uid);
    setFileList(newFileList);

    // Also remove from uploaded URLs state
    setUploadedImageUrls((prev) => prev.filter((item) => item.uid !== file.uid));
  };

  // Preview functionality
  const handlePreview = async (file) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj);
    }
    setPreviewImage(file.url || file.preview);
    setPreviewOpen(true);
    setPreviewTitle(file.name || file.url.substring(file.url.lastIndexOf('/') + 1));
  };

  // Convert file to base64 for preview
  const getBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  // Before upload validation
  const beforeUpload = (file) => {
    const isImage = file.type.startsWith('image/');
    if (!isImage) {
      message.error('You can only upload image files!');
      return false;
    }

    const isLt5M = file.size / 1024 / 1024 < 5;
    if (!isLt5M) {
      message.error('Image must be smaller than 5MB!');
      return false;
    }

    return true;
  };

  // Function to get all uploaded URLs (you can call this from parent component)
  const getAllUploadedUrls = () => {
    return uploadedImageUrls.map((item) => item.url);
  };

  // Function to clear all uploads
  const clearAllUploads = () => {
    setFileList([]);
    setUploadedImageUrls([]);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Firebase Image Upload with Ant Design</h1>

      {/* Picture Card Upload - Your preferred option */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Picture Card Upload</h2>
        <Upload
          customRequest={(options) => customUpload(options, 'picture-uploads')}
          fileList={fileList}
          onChange={handleChange}
          onPreview={handlePreview}
          onRemove={handleRemove}
          beforeUpload={beforeUpload}
          listType="picture-card"
          multiple={true} // Allow multiple uploads
        >
          {fileList.length >= 8 ? null : (
            <div>
              <PlusOutlined />
              <div style={{ marginTop: 8 }}>Upload</div>
            </div>
          )}
        </Upload>

        <Modal open={previewOpen} title={previewTitle} footer={null} onCancel={() => setPreviewOpen(false)}>
          <img alt="preview" style={{ width: '100%' }} src={previewImage} />
        </Modal>
      </div>

      {/* Action buttons */}
      <div className="mb-8 flex gap-4">
        <Button type="primary" onClick={() => console.log('All URLs:', getAllUploadedUrls())}>
          Log All URLs to Console
        </Button>
        <Button type="default" onClick={clearAllUploads} danger>
          Clear All Uploads
        </Button>
      </div>

      {/* Display uploaded URLs state */}
      {uploadedImageUrls.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Uploaded Image URLs (From State):</h2>
          <div className="bg-gray-100 p-4 rounded">
            <p className="mb-2 font-medium">Total Images: {uploadedImageUrls.length}</p>
            {uploadedImageUrls.map((item, index) => (
              <div key={item.uid} className="mb-4 p-3 bg-white rounded border">
                <div className="mb-2">
                  <strong>Image {index + 1}:</strong> {item.name}
                </div>
                <div className="mb-2 text-sm text-gray-600">
                  <strong>Uploaded:</strong> {new Date(item.uploadedAt).toLocaleString()}
                </div>
                <div className="mb-2">
                  <strong>URL:</strong>
                  <br />
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 break-all text-sm"
                  >
                    {item.url}
                  </a>
                </div>
                <Button size="small" onClick={() => navigator.clipboard.writeText(item.url)} type="link">
                  Copy URL
                </Button>
              </div>
            ))}
          </div>

          {/* URLs as JSON for easy copying */}
          <div className="mt-4">
            <h3 className="font-semibold mb-2">URLs as Array (JSON):</h3>
            <div className="bg-gray-800 text-green-400 p-3 rounded text-sm overflow-x-auto">
              <pre>{JSON.stringify(getAllUploadedUrls(), null, 2)}</pre>
            </div>
            <Button
              className="mt-2"
              onClick={() => navigator.clipboard.writeText(JSON.stringify(getAllUploadedUrls(), null, 2))}
            >
              Copy URLs Array
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

// Enhanced Avatar Upload Component with URL state
const AvatarUpload = ({ onUploadSuccess }) => {
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAvatarChange = (info) => {
    if (info.file.status === 'uploading') {
      setLoading(true);
      return;
    }
    if (info.file.status === 'done') {
      const url = info.file.response || info.file.url;
      setImageUrl(url);
      setLoading(false);
      message.success('Avatar uploaded successfully!');

      // Call parent callback with URL if provided
      if (onUploadSuccess) {
        onUploadSuccess(url);
      }
    }
    if (info.file.status === 'error') {
      setLoading(false);
      message.error('Avatar upload failed!');
    }
  };

  const beforeAvatarUpload = (file) => {
    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
    if (!isJpgOrPng) {
      message.error('You can only upload JPG/PNG file!');
      return false;
    }
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      message.error('Image must be smaller than 2MB!');
      return false;
    }
    return true;
  };

  const uploadButton = (
    <div>
      {loading ? <LoadingOutlined /> : <PlusOutlined />}
      <div style={{ marginTop: 8 }}>Upload</div>
    </div>
  );

  return (
    <div>
      <Upload
        name="avatar"
        listType="picture-card"
        className="avatar-uploader"
        showUploadList={false}
        customRequest={(options) => customUpload(options, 'avatars')}
        beforeUpload={beforeAvatarUpload}
        onChange={handleAvatarChange}
      >
        {imageUrl ? (
          <Image src={imageUrl} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          uploadButton
        )}
      </Upload>
    </div>
  );
};

// Enhanced Form Integration with URLs state
const FormWithUpload = () => {
  const [form] = Form.useForm();
  const [formImageUrls, setFormImageUrls] = useState([]);

  const handleSubmit = (values) => {
    console.log('Form values:', values);

    // Get image URLs from form fileList
    const imageUrls =
      values.images?.fileList?.filter((file) => file.status === 'done')?.map((file) => file.url || file.response) || [];

    console.log('Uploaded image URLs from form:', imageUrls);
    setFormImageUrls(imageUrls);

    // You can now use imageUrls for API calls, etc.
  };

  const normFile = (e) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };

  const beforeUpload = (file) => {
    const isImage = file.type.startsWith('image/');
    if (!isImage) {
      message.error('You can only upload image files!');
      return false;
    }
    const isLt5M = file.size / 1024 / 1024 < 5;
    if (!isLt5M) {
      message.error('Image must be smaller than 5MB!');
      return false;
    }
    return true;
  };

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-4">Form Integration with URLs State</h2>
      <Form form={form} onFinish={handleSubmit} layout="vertical">
        <Form.Item label="Title" name="title" rules={[{ required: true }]}>
          <Input placeholder="Enter title" />
        </Form.Item>

        <Form.Item
          label="Images"
          name="images"
          valuePropName="fileList"
          getValueFromEvent={normFile}
          rules={[{ required: true, message: 'Please upload at least one image!' }]}
        >
          <Upload
            customRequest={(options) => customUpload(options, 'form-uploads')}
            listType="picture-card"
            beforeUpload={beforeUpload}
            multiple
          >
            <div>
              <PlusOutlined />
              <div style={{ marginTop: 8 }}>Upload</div>
            </div>
          </Upload>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Submit Form
          </Button>
        </Form.Item>
      </Form>

      {/* Display form image URLs */}
      {formImageUrls.length > 0 && (
        <div className="mt-4 p-4 bg-blue-50 rounded">
          <h3 className="font-semibold mb-2">Form Submitted with Image URLs:</h3>
          <pre className="text-sm">{JSON.stringify(formImageUrls, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

// Parent component showing how to use the uploader
const ParentComponent = () => {
  const [avatarUrl, setAvatarUrl] = useState('');

  const handleAvatarUpload = (url) => {
    setAvatarUrl(url);
    console.log('Avatar URL received in parent:', url);
  };

  return (
    <div>
      <AntdImageUploader />

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Avatar Upload</h2>
        <AvatarUpload onUploadSuccess={handleAvatarUpload} />
        {avatarUrl && (
          <div className="mt-4 p-4 bg-green-50 rounded">
            <p>
              <strong>Avatar URL in parent state:</strong>
            </p>
            <p className="text-sm break-all">{avatarUrl}</p>
          </div>
        )}
      </div>

      <FormWithUpload />
    </div>
  );
};

export default ParentComponent;
export { AntdImageUploader, AvatarUpload, FormWithUpload, ParentComponent };
