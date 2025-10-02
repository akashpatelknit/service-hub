import { useState, useEffect } from 'react';
import { Upload, Button, Image, message as antdMessage } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';

const SingleImageUploader = ({ existingImage = null, onUpload, onChangeImage, onRemoveImage }) => {
  const [fileList, setFileList] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [image, setImage] = useState(existingImage);
  const [messageApi, contextHolder] = antdMessage.useMessage();

  useEffect(() => {
    setImage(existingImage);
  }, [existingImage]);

  const handleFileSelect = ({ fileList: newFileList }) => {
    // Allow only 1 image
    const validFiles = newFileList.slice(-1).filter((file) => {
      if (file.originFileObj) {
        const isImage = file.originFileObj.type.startsWith('image/');
        const isLt10M = file.originFileObj.size / 1024 / 1024 < 10;

        if (!isImage) {
          messageApi.error(`${file.name} is not an image file!`);
          return false;
        }
        if (!isLt10M) {
          messageApi.error(`${file.name} must be smaller than 10MB!`);
          return false;
        }
      }
      return true;
    });

    setFileList(validFiles);
  };

  const handleUpload = async () => {
    if (fileList.length === 0) {
      messageApi.error('Please select an image to upload');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', fileList[0].originFileObj);

      const response = await onUpload(formData);

      if (response?.success) {
        messageApi.success('Image uploaded successfully!');
        const uploadedUrl = response.data.url;
        setImage(uploadedUrl);
        onChangeImage?.(uploadedUrl);
        setFileList([]);
      } else {
        messageApi.error(response?.message || 'Upload failed');
      }
    } catch (err) {
      console.error('Upload error:', err);
      messageApi.error(err?.message || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveExistingImage = () => {
    setImage(null);
    onChangeImage?.(null);
    onRemoveImage?.(image);
  };

  return (
    <>
      {contextHolder}

      {/* Show existing image if available */}
      {image && (
        <div className="mb-4">
          <div className="relative inline-block group">
            <Image
              src={image}
              alt="Uploaded"
              className="h-32 w-32 object-cover rounded border"
              preview={{
                mask: <div className="text-xs">Preview</div>,
              }}
            />
            <Button
              type="primary"
              danger
              shape="circle"
              icon={<DeleteOutlined />}
              size="small"
              className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={handleRemoveExistingImage}
            />
          </div>
        </div>
      )}

      {/* Upload Section */}
      {!image && (
        <Upload
          listType="picture-card"
          fileList={fileList}
          onChange={handleFileSelect}
          maxCount={1}
          accept="image/*"
          beforeUpload={() => false} // prevent auto upload
          onRemove={() => setFileList([])}
          disabled={uploading}
        >
          {!uploading && (
            <div>
              <PlusOutlined />
              <div style={{ marginTop: 8 }}>Select Image</div>
            </div>
          )}
        </Upload>
      )}

      {fileList.length > 0 && (
        <div className="flex justify-between items-center mt-4 pt-4 border-t">
          <span className="text-sm text-gray-600">1 image selected</span>
          <div className="space-x-2">
            <Button onClick={() => setFileList([])} disabled={uploading}>
              Clear
            </Button>
            <Button type="primary" onClick={handleUpload} loading={uploading}>
              Upload Image
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default SingleImageUploader;
