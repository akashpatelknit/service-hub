import React from 'react';
import { Card, Descriptions, Tag, Divider } from 'antd';
import { CalendarOutlined, ClockCircleOutlined, EnvironmentOutlined, UserOutlined } from '@ant-design/icons';

const BookingDetailsModal = ({ data }) => {
  const booking = data?.relatedEntity?.entityId;
  const entityType = data?.relatedEntity?.entityType;
  console.log('Booking Data in Modal:', entityType, booking?.orderIdSeq);

  return (
    <div className="p-6 space-y-6 bg-gray-50">
      {/* Header with Status */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 mt-1">
            ID: {entityType === 'Order' ? booking?.orderIdSeq : booking?.bookingId}
          </p>
        </div>
        <div className="flex gap-2">
          <Tag color="success" className="text-sm px-3 py-1 capitalize">
            {booking?.status}
          </Tag>
          <Tag color="processing" className="text-sm px-3 py-1 capitalize">
            {booking?.paymentStatus}
          </Tag>
        </div>
      </div>

      <Divider className="my-4" />

      {/* Pricing Breakdown */}
      <Card
        title={<span className="text-lg font-semibold text-gray-800">Payment Summary</span>}
        className="shadow-sm border-0"
      >
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-gray-600">Base Price</span>
            <span className="text-gray-800 font-medium">₹{booking?.pricing?.basePrice?.toFixed(2)}</span>
          </div>

          {booking?.pricing?.addOnsTotal > 0 && (
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-gray-600">Add-ons</span>
              <span className="text-gray-800 font-medium">₹{booking?.pricing?.addOnsTotal?.toFixed(2)}</span>
            </div>
          )}

          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-gray-600">Tax Amount</span>
            <span className="text-gray-800 font-medium">₹{booking?.pricing?.taxAmount?.toFixed(2)}</span>
          </div>

          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-gray-600">Platform Fee</span>
            <span className="text-gray-800 font-medium">₹{booking?.pricing?.platformFee?.toFixed(2)}</span>
          </div>

          {booking?.pricing?.membershipDiscount > 0 && (
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-green-600">Membership Discount</span>
              <span className="text-green-600 font-medium">-₹{booking?.pricing?.membershipDiscount?.toFixed(2)}</span>
            </div>
          )}

          <Divider className="my-3" />

          <div className="flex justify-between items-center py-3 bg-blue-50 px-4 rounded-lg">
            <span className="text-lg font-semibold text-gray-800">Total Amount</span>
            <span className="text-2xl font-bold text-blue-600">₹{booking?.pricing?.totalAmount?.toFixed(2)}</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default BookingDetailsModal;
