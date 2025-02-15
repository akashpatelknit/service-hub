import React, { useEffect, useState } from 'react';
import { Form, Button, Card, message, Divider, Flex } from 'antd';

import { useParams } from 'react-router-dom';

import { useDashboardStore } from '../../../../../../store/index';
import { fetchCategories } from '../../../../Category/apis';
import { fetchKycsById, sendKyc, updateKyc } from '../../../apis';
import { useVendorStore } from '../../../store';
import { useGlobalStore } from '../../../../../../store/store';
import InputField from '../../../../../../components/common/InputField';
import useFormFields from '../../../utils/hooks/useFormFields';

const AddKYC = () => {
  const params = useParams();
  const [form] = Form.useForm();
  const [selfieImage, setSelfieImage] = useState('');
  const [documentImage, setDocumentImage] = useState('');
  const { categories, setCategories, setSearchedVendors } = useDashboardStore();
  const { searchVendors } = useGlobalStore();

  const [dob, setDob] = useState('');
  const { kycProfile, setKycProfile, selectedVendorForAddKyc } = useVendorStore();

  useEffect(() => {
    if (selfieImage) form.setFieldValue('selfieImage', selfieImage);
    if (documentImage) form.setFieldValue('documentImage', documentImage);
  }, [selfieImage, documentImage]);

  useEffect(() => {
    if (params?.id) {
      fetchKycsById(params?.id, setKycProfile);
    }
    fetchCategories(setCategories);
  }, []);

  useEffect(() => {
    if (kycProfile?._id) {
      form.setFieldsValue({
        ...kycProfile,
        line1: kycProfile?.address?.line1,
        line2: kycProfile?.address?.line2,
        city: kycProfile?.address?.city,
        state: kycProfile?.address?.state,
        country: kycProfile?.address?.country,
        postalCode: kycProfile?.address?.postalCode,
        addressType: kycProfile?.address?.addressType,
      });
      setDob(kycProfile?.dob);
      setDocumentImage(kycProfile?.documentImage);
      setSelfieImage(kycProfile?.selfieImage);
    } else if (selectedVendorForAddKyc) {
      form.setFieldsValue({
        ...selectedVendorForAddKyc,
        vendor: selectedVendorForAddKyc?._id,
        line1: selectedVendorForAddKyc?.address?.line1,
        line2: selectedVendorForAddKyc?.address?.line2,
        city: selectedVendorForAddKyc?.address?.city,
        state: selectedVendorForAddKyc?.address?.state,
        country: selectedVendorForAddKyc?.address?.country,
        postalCode: selectedVendorForAddKyc?.address?.postalCode,
        addressType: selectedVendorForAddKyc?.address?.addressType,
      });
      setDob(selectedVendorForAddKyc?.dob);
      setDocumentImage(selectedVendorForAddKyc?.documentImage);
      setSelfieImage(selectedVendorForAddKyc?.selfieImage);
    }
  }, [kycProfile, selectedVendorForAddKyc]);

  const onFinish = (values) => {
    // if (!dob || !selfieImage || !documentImage) {
    //   message.error('Please fill all the fields');
    //   return;
    // }
    console.log('values', values);
    if (params?.id) {
      updateKyc(params?.id, { ...values, dob, selfieImage, documentImage })
        .then((res) => {
          message.success('KYC updated successfully');
          fetchKycsById(params?.id, setKycProfile);
        })
        .catch((err) => {
          message.error('Error updating kyc');
        });
    } else {
      sendKyc({ ...values, dob, selfieImage, documentImage })
        .then((res) => {
          message.success('Vendor added successfully');
        })
        .catch((err) => {
          message.error('Error submitting kyc form');
        });
    }
  };

  const { personalInfo, addressInfo, documentInfo, serviceInfo } = useFormFields({
    searchVendors,
    categories,
    documentImage,
    selfieImage,
    setDocumentImage,
    setSelfieImage,
    setDob,
  });

  return (
    <>
      <Card
        className="w-full mx-auto bg-white border-[#d9d9d9]"
        title={`${params?.id ? 'Edit' : ''} KYC Form`}
        styles={{ body: { padding: 0 }, header: { padding: 16 } }}
      >
        <Form
          layout="vertical"
          form={form}
          onFinish={onFinish}
          initialValues={{
            role: 'vendor',
            availability: 'available',
          }}
          labelCol={{
            style: {
              paddingBottom: 5,
              marginBottom: 0,
            },
          }}
        >
          <div className="grid grid-cols-4 gap-5 p-4">
            {personalInfo.map((field, index) => (
              <InputField
                name={field.name}
                label={field.label}
                fieldType={field.fieldType}
                key={index}
                required={field.required}
                options={field.options}
                form={form}
              />
            ))}
          </div>
          <Divider className="m-0 mt-2" />
          <div className="grid grid-cols-4 gap-5 p-4">
            {addressInfo.map((field, index) => (
              <InputField
                name={field.name}
                label={field.label}
                fieldType={field.fieldType}
                key={index}
                required={field.required}
                options={field.options}
              />
            ))}
          </div>
          <Divider className="m-0 mt-2" />
          <div className="grid grid-cols-4 gap-5 p-4">
            {documentInfo.map((field, index) => (
              <InputField
                name={field.name}
                label={field.label}
                fieldType={field.fieldType}
                key={index}
                required={field.required}
                options={field.options}
                setImageUrl={field.setImageUrl}
                imageUrl={field.imageUrl}
              />
            ))}
          </div>
          <Flex justify="flex-end">
            <Button type="primary" htmlType="submit" className="ml-4 mb-4 mr-4">
              {params?.id ? 'Update KYC' : 'Submit KYC'}
            </Button>
          </Flex>
        </Form>
      </Card>
    </>
  );
};

export default AddKYC;
