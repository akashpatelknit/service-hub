import { useState, useEffect } from 'react';
import { Upload, Button, Image, message as antdMessage } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { useMutate } from '@/hooks/useMutate';
import { ENDPOINTS } from '@/apis/endpoints';

const ImageUploader = ({ existingImages = [], onUpload, onChangeImages, onRemoveImage }) => {
  const [fileList, setFileList] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [images, setImages] = useState(existingImages);
  const [messageApi, contextHolder] = antdMessage.useMessage();
  const { mutateAsync: generatePresignedUrl } = useMutate('POST');

  useEffect(() => {
    setImages(existingImages);
  }, [existingImages]);

  const handleFileSelect = ({ fileList: newFileList }) => {
    const validFiles = newFileList.filter((file) => {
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
      messageApi.error('Please select images to upload');
      return;
    }

    setUploading(true);
    const uploadedUrls = [];

    try {
      // Upload each file to S3
      for (const file of fileList) {
        try {
          // Get presigned URL for this file
          const { uploadUrl, key, bucket } = await generatePresignedUrl({
            endpoint: ENDPOINTS.IMAGES.GET_PRESINED_URL,
            data: {
              fileType: file.originFileObj.type,
              fileSize: file.originFileObj.size,
            },
          });

          // Upload to S3
          const s3Res = await fetch(uploadUrl, {
            method: 'PUT',
            headers: {
              'Content-Type': file.originFileObj.type,
            },
            body: file.originFileObj, // Use originFileObj, not file
          });

          if (!s3Res.ok) {
            throw new Error(`Failed to upload ${file.name}`);
          }

          // Construct the image URL
          const imageUrl = `https://${bucket}.s3.amazonaws.com/${key}`;
          uploadedUrls.push(imageUrl);
        } catch (err) {
          console.error(`Error uploading ${file.name}:`, err);
          messageApi.error(`Failed to upload ${file.name}`);
          throw err; // Stop the upload process if one fails
        }
      }

      // All uploads successful
      messageApi.success(`${uploadedUrls.length} image${uploadedUrls.length !== 1 ? 's' : ''} uploaded successfully!`);
      const updated = [...images, ...uploadedUrls];
      setImages(updated);
      onChangeImages?.(updated);
      setFileList([]);
    } catch (err) {
      console.error('Upload error:', err);
      messageApi.error('Some uploads failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveFile = (file) => {
    const newFileList = fileList.filter((item) => item.uid !== file.uid);
    setFileList(newFileList);
  };

  const handleRemoveExistingImage = (img, index) => {
    const updated = images.filter((_, i) => i !== index);
    setImages(updated);
    onChangeImages?.(updated);
    onRemoveImage?.(img);
  };

  return (
    <>
      {contextHolder}
      {images.length > 0 && (
        <div className="mb-4">
          <div className="grid grid-cols-4 gap-4">
            {images.map((img, index) => (
              <div key={index} className="relative group">
                <Image
                  src={img}
                  alt={`Image ${index}`}
                  className="h-24 w-24 object-cover rounded border"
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
                  onClick={() => handleRemoveExistingImage(img, index)}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upload Section */}
      <Upload
        listType="picture-card"
        fileList={fileList}
        onChange={handleFileSelect}
        multiple
        accept="image/*"
        beforeUpload={() => false} // Prevent auto upload
        onRemove={handleRemoveFile}
        disabled={uploading}
      >
        {!uploading && (
          <div>
            <PlusOutlined />
            <div style={{ marginTop: 8 }}>Select Images</div>
          </div>
        )}
      </Upload>

      {fileList.length > 0 && (
        <div className="flex justify-between items-center mt-4 pt-4 border-t">
          <span className="text-sm text-gray-600">
            {fileList.length} image{fileList.length !== 1 ? 's' : ''} selected
          </span>
          <div className="space-x-2">
            <Button onClick={() => setFileList([])} disabled={uploading}>
              Clear All
            </Button>
            <Button type="primary" onClick={handleUpload} loading={uploading}>
              Upload {fileList.length} Image{fileList.length !== 1 ? 's' : ''}
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default ImageUploader;
