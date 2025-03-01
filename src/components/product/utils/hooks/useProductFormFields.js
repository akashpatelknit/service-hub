import { useMemo } from 'react';

const useProductFormFields = ({
  categories = [],
  fileList,
  onChange,
  onPreview,
  setFileList,
  keywords,
  setKeywords,
}) => {
  return useMemo(() => {
    return {
      description: [
        {
          label: 'Product Name',
          name: 'name',
          fieldType: 'text',
          required: true,
          placeholder: 'Name of your product',
        },
        {
          label: 'Product Description',
          name: 'description',
          fieldType: 'textarea',
          placeholder: 'Description of your product',
          required: true,
        },
      ],
      categories: [
        {
          label: 'Product Category',
          name: 'category',
          fieldType: 'select',
          placeholder: 'Select category',
          required: true,
          options: categories.map((category) => ({
            value: category.value,
            label: category.label,
          })),
        },
        {
          label: 'Short Description',
          name: 'shortDescription',
          fieldType: 'textarea',
          placeholder: 'Short description of the product',
        },
        {
          label: 'Keywords',
          name: 'keywords',
          fieldType: 'keywords',
          placeholder: 'Enter keywords',
          keywords,
          setKeywords,
        },
      ],
      publish: [
        {
          label: 'Publish Status',
          name: 'publishStatus',
          fieldType: 'select',
          placeholder: 'Select status',
          required: true,
          options: [
            { value: 'draft', label: 'Draft' },
            { value: 'published', label: 'Published' },
            { value: 'archived', label: 'Archived' },
          ],
        },
        {
          label: 'Visibility',
          name: 'visibility',
          fieldType: 'select',
          placeholder: 'Select visibility',
          options: [
            { value: 'public', label: 'Public' },
            { value: 'private', label: 'Private' },
          ],
        },
        {
          label: 'Publish Date',
          name: 'publishDate',
          fieldType: 'date',
        },
      ],
      generalInfo: [
        {
          label: 'Manufacturer Name',
          name: 'manufacturerName',
          fieldType: 'text',
          placeholder: 'Enter manufacturer name',
        },
        {
          label: 'Manufacturer Brand',
          name: 'manufacturerBrand',
          fieldType: 'text',
          placeholder: 'Enter manufacturer brand',
        },
        {
          label: 'Short Description',
          name: 'generalShortDescription',
          fieldType: 'textarea',
          placeholder: 'Short description of product',
        },
        {
          label: 'Stock',
          name: 'stock',
          fieldType: 'number',
          placeholder: 'Enter stocks',
          required: true,
        },
        {
          label: 'Price',
          name: 'price',
          fieldType: 'number',
          placeholder: 'Enter price',
          required: true,
        },
        {
          label: 'Discount',
          name: 'discount',
          fieldType: 'number',
          placeholder: 'Enter discount',
        },
        {
          label: 'SKU',
          name: 'sku',
          fieldType: 'text',
          placeholder: 'Enter SKU',
          required: true,
        },
      ],
      gallery: [
        {
          label: 'Upload Images',
          name: 'images',
          fieldType: 'image',
          fileList,
          onChange: ({ fileList: newFileList }) => {
            setFileList(newFileList);
          },
          onPreview: async (file) => {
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
          },
          multiple: true,
        },
      ],
    };
  }, [categories, fileList, onChange, onPreview]);
};

export default useProductFormFields;
