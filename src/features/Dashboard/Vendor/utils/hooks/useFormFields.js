import { useMemo } from 'react';

const useFormFields = ({
  searchVendors = [],
  categories = [],
  setDocumentImage,
  setSelfieImage,
  setDob,
  documentImage,
  selfieImage,
}) => {
  return useMemo(() => {
    return {
      personalInfo: [
        {
          label: 'Vendor',
          name: 'vendor',
          fieldType: 'select',
          required: true,
          options: searchVendors,
        },
        {
          label: 'First Name',
          name: 'firstName',
          fieldType: 'text',
          required: true,
        },
        {
          label: 'Middle Name',
          name: 'middleName',
          fieldType: 'text',
        },
        {
          label: 'Last Name',
          name: 'lastName',
          fieldType: 'text',
          required: true,
        },
        {
          label: 'Email',
          name: 'email',
          fieldType: 'text',
          required: true,
        },
        {
          label: 'Phone Number',
          name: 'phoneNumber',
          fieldType: 'text',
          required: true,
        },
        {
          label: 'Date of Birth',
          name: 'dob',
          fieldType: 'date',
          required: true,
          onChange: (date, dateString) => setDob(dateString),
        },
      ],
      addressInfo: [
        {
          label: 'Street',
          name: 'street',
          fieldType: 'text',
          required: true,
        },
        {
          label: 'City',
          name: 'city',
          fieldType: 'text',
          required: true,
        },
        {
          label: 'State',
          name: 'state',
          fieldType: 'text',
          required: true,
        },
        {
          label: 'Country',
          name: 'country',
          fieldType: 'text',
          required: true,
        },
        {
          label: 'Pincode',
          name: 'pincode',
          fieldType: 'text',
          required: true,
        },
        {
          label: 'Address Type',
          name: 'addressType',
          fieldType: 'select',
          required: true,
          options: [
            { value: 'home', label: 'Home' },
            { value: 'work', label: 'Work' },
            { value: 'other', label: 'Other' },
          ],
        },
        {
          label: 'Address Line 1',
          name: 'line1',
          fieldType: 'textarea',
          required: true,
        },
        {
          label: 'Address Line 2',
          name: 'line2',
          fieldType: 'textarea',
          required: false,
        },
      ],
      documentInfo: [
        {
          label: 'Document Type',
          name: 'documentType',
          fieldType: 'select',
          required: true,
          options: [
            { value: 'aadhar', label: 'Aadhar' },
            { value: 'pan', label: 'PAN' },
            { value: 'passport', label: 'Passport' },
          ],
        },
        {
          label: 'Document',
          name: 'documentImage',
          fieldType: 'image',
          required: true,
          setImageUrl: setDocumentImage,
          imageUrl: documentImage,
        },
        {
          label: 'Profile',
          name: 'selfieImage',
          fieldType: 'image',
          required: true,
          setImageUrl: setSelfieImage,
          imageUrl: selfieImage,
        },
      ],
      serviceInfo: [
        {
          label: 'Service Category',
          name: 'serviceCategory',
          fieldType: 'select',
          required: true,
          options: categories
            ?.filter((item) => item?.type === 'service')
            .map((item) => ({
              value: item._id,
              label: item.name,
            })),
        },
      ],
    };
  }, [searchVendors, categories]);
};

export default useFormFields;
