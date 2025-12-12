import React, { useState } from 'react';
import { Modal, Tag, Avatar, Button } from 'antd';
import {
  UserOutlined,
  PhoneOutlined,
  MailOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  EnvironmentOutlined,
  DollarOutlined,
  CheckCircleOutlined,
  ShopOutlined,
  InfoCircleOutlined,
  SafetyOutlined,
} from '@ant-design/icons';
import ModalTitle from '@/components/wrapper/modal-title-wrapper';

const BookingDetailsModal = ({ isOpen, toggleModal, bookingData }) => {
  console?.log('Booking Data in Modal:', bookingData);
  const getStatusColor = (status) => {
    const statusColors = {
      vendor_assigned: 'processing',
      pending: 'warning',
      completed: 'success',
      cancelled: 'error',
    };
    return statusColors[status] || 'default';
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  console?.log('Rendered BookingDetailsModal with data:', bookingData);

  return (
    <div className="max-h-[800px] h-full bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center ">
      <Modal
        open={isOpen}
        title={<ModalTitle title="Booking Details" />}
        onCancel={() => toggleModal()}
        centered
        footer={null}
        width={900}
        style={{ top: 0 }}
        styles={{
          body: {
            // padding: 0,
            maxHeight: '80vh',
            overflowY: 'auto',
          },
        }}
      >
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5 text-white">
          <div className="flex justify-between items-start">
            <div>
              <div className="text-blue-100 text-xs font-medium mb-1">BOOKING ID</div>
              <div className="text-2xl font-bold tracking-wide">{bookingData?.bookingId}</div>
              <div className=" flex gap-2">
                <Tag color={getStatusColor(bookingData?.status?.current)} className="border-0">
                  {bookingData?.status?.current?.replace('_', ' ')?.toUpperCase()}
                </Tag>
                {/* <Tag color={bookingData?.status?.isPaid ? 'success' : 'warning'} className="border-0">
                  {bookingData?.status?.paymentStatus?.toUpperCase()}
                </Tag> */}
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">₹{bookingData?.pricing?.totalAmount}</div>
              <div className="text-blue-100 text-xs mt-1">Total Amount</div>
              <div className="text-blue-100 text-xs mt-1">
                OTP - {bookingData?.otpDetails?.otp}{' '}
                <Tag color={bookingData?.otpDetails?.isVerified ? 'success' : 'warning'} className="border-0">
                  {bookingData?.otpDetails?.isVerified ? 'Verified' : 'Pending'}
                </Tag>
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="p-6 grid grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            {/* Service Card */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-100">
              <div className="flex items-start gap-3">
                <div className="bg-purple-600 text-white p-2 rounded-lg">
                  <InfoCircleOutlined className="text-xl" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-gray-900 mb-1">{bookingData?.service?.title}</div>
                  <div className="flex gap-1 mb-2">
                    <Tag color="purple" className="text-xs">
                      {bookingData?.service?.subCategory}
                    </Tag>
                  </div>
                  <div className="text-xs text-gray-600">{bookingData?.service?.description}</div>
                </div>
              </div>
            </div>

            {/* Customer Card */}
            <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <UserOutlined className="text-blue-600" />
                <span className="font-semibold text-gray-900">Customer</span>
              </div>
              <div className="flex items-center gap-3">
                <Avatar size={48} src={bookingData?.customer?.avatar} icon={<UserOutlined />} />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 truncate">{bookingData?.customer?.name}</div>
                  <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                    <PhoneOutlined className="text-[10px]" />
                    {bookingData?.customer?.phone}
                  </div>
                  <div className="text-xs text-gray-500 flex items-center gap-1 truncate">
                    <MailOutlined className="text-[10px]" />
                    {bookingData?.customer?.email}
                  </div>
                </div>
              </div>
            </div>

            {/* Vendor Card */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
              <div className="flex items-center gap-3 mb-3">
                <ShopOutlined className="text-green-600" />
                <span className="font-semibold text-gray-900">Vendor</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Name:</span>
                  <span className="font-medium text-gray-900">{bookingData?.vendor?.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Phone:</span>
                  <span className="font-medium">{bookingData?.vendor?.phone}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Distance:</span>
                  <span className="font-medium text-green-600">{bookingData?.vendor?.distance} km</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Earning:</span>
                  <span className="font-medium text-green-600">{bookingData?.commission?.earning.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Commission:</span>
                  <span className="font-medium text-green-600">
                    {bookingData?.commission?.commissionAmout.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* Schedule Card */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg p-4 border border-orange-200">
              <div className="flex items-center gap-3 mb-3">
                <CalendarOutlined className="text-orange-600" />
                <span className="font-semibold text-gray-900">Schedule</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CalendarOutlined className="text-gray-400 text-sm" />
                  <span className="font-medium text-gray-900">{formatDate(bookingData?.timing?.scheduledDate)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ClockCircleOutlined className="text-gray-400 text-sm" />
                  <span className="font-medium text-gray-900">{bookingData?.timing?.slot}</span>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <EnvironmentOutlined className="text-red-500" />
                <span className="font-semibold text-gray-900">Location</span>
              </div>
              <div className="text-sm text-gray-700 mb-2">{bookingData?.location?.completeAddress}</div>
            </div>

            {/* Pricing Card */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
              <div className="flex items-center gap-3 mb-3">
                <DollarOutlined className="text-blue-600" />
                <span className="font-semibold text-gray-900">Pricing</span>
              </div>
              <div className="space-y-1?.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Base Price</span>
                  <span className="font-medium">₹{bookingData?.pricing?.basePrice}</span>
                </div>
                {bookingData?.appliedCoupon && (
                  <div className="flex justify-between text-green-600">
                    <span>Coupon ({bookingData.appliedCoupon.couponCode})</span>
                    <span>-₹{bookingData?.pricing?.couponDiscount}</span>
                  </div>
                )}

                {bookingData?.pricing?.addOnsTotal > 0 && (
                  <div className="flex justify-between">
                    <span>Add Ons</span>
                    <span>₹{bookingData?.pricing?.addOnsTotal}</span>
                  </div>
                )}

                <div className="flex justify-between text-green-600">
                  <span>Membership</span>
                  <span>-₹{bookingData?.pricing?.membershipDiscount?.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Platform Fee</span>
                  <span>₹{bookingData?.pricing?.platformFee}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span>₹{bookingData?.pricing?.taxAmount}</span>
                </div>
                <div className="border-t border-blue-200 pt-2 mt-2 flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span className="text-blue-600">₹{bookingData?.pricing?.totalAmount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default BookingDetailsModal;
