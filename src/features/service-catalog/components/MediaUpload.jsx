import { useState } from 'react';
import PropTypes from 'prop-types';
import { Upload, Button, Image, message } from 'antd';
import { PlusOutlined, DeleteOutlined, LoadingOutlined } from '@ant-design/icons';
import { serviceCatalogApi } from '../services/service-catalog.api';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

// Two-step presigned upload (see docs/features/service-catalog.md §5): request a
// presigned URL for `entity`, PUT the file straight to it, then hand back { key, url } —
// the exact shape the catalog `image`/`images` fields expect on write. Auto-uploads as
// soon as a valid file is selected, one at a time.
const MediaUpload = ({ entity, value, onChange, multiple = false }) => {
  const [uploading, setUploading] = useState(false);
  const images = multiple ? (value ?? []) : value ? [value] : [];

  const handleFile = async (file) => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      message.error('Only JPEG, PNG, or WebP images are allowed.');
      return Upload.LIST_IGNORE;
    }
    if (file.size > MAX_SIZE_BYTES) {
      message.error('Image must be under 5MB.');
      return Upload.LIST_IGNORE;
    }

    setUploading(true);
    try {
      const uploaded = await serviceCatalogApi.media.uploadFile(file, entity);
      if (multiple) {
        onChange([...(value ?? []), uploaded]);
      } else {
        onChange(uploaded);
      }
    } catch {
      message.error('Image upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
    return Upload.LIST_IGNORE; // we manage previews ourselves, not antd's fileList
  };

  const handleRemove = (index) => {
    if (multiple) {
      onChange((value ?? []).filter((_, i) => i !== index));
    } else {
      onChange(null);
    }
  };

  return (
    <div>
      {images.length > 0 && (
        <div className="flex flex-wrap gap-3 mb-3">
          {images.map((img, index) => (
            <div key={img.key ?? index} className="relative group">
              <Image
                src={img.url}
                alt=""
                width={96}
                height={96}
                className="object-cover rounded-lg border border-gray-200"
              />
              <Button
                type="primary"
                danger
                shape="circle"
                size="small"
                icon={<DeleteOutlined />}
                className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => handleRemove(index)}
              />
            </div>
          ))}
        </div>
      )}

      {(multiple || images.length === 0) && (
        <Upload
          listType="picture-card"
          showUploadList={false}
          accept={ALLOWED_TYPES.join(',')}
          beforeUpload={handleFile}
          disabled={uploading}
        >
          <div>
            {uploading ? <LoadingOutlined /> : <PlusOutlined />}
            <div className="mt-2 text-xs">{uploading ? 'Uploading...' : 'Upload'}</div>
          </div>
        </Upload>
      )}
    </div>
  );
};

MediaUpload.propTypes = {
  // 'product'/'productCategory' are the product-catalog feature's entities — reusing
  // this component (and the backend's shared presigned-URL endpoint) rather than
  // duplicating the upload mechanism there.
  entity: PropTypes.oneOf(['category', 'subcategory', 'serviceGroup', 'service', 'addOn', 'product', 'productCategory']).isRequired,
  value: PropTypes.oneOfType([
    PropTypes.shape({ key: PropTypes.string, url: PropTypes.string }),
    PropTypes.arrayOf(PropTypes.shape({ key: PropTypes.string, url: PropTypes.string })),
  ]),
  onChange: PropTypes.func.isRequired,
  multiple: PropTypes.bool,
};

export default MediaUpload;
