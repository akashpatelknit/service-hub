import { Modal, Tag, Divider, Button } from 'antd';
import {
  ShoppingOutlined,
  EnvironmentOutlined,
  CreditCardOutlined,
  UserOutlined,
  CheckCircleOutlined,
  TruckOutlined,
  ProductOutlined,
  PhoneOutlined,
  MailOutlined,
  CalendarOutlined,
  DollarOutlined,
  HomeOutlined,
} from '@ant-design/icons';

const OrderDetailModal = ({ isModalOpen, setIsModalOpen, orderData }) => {
  const getStatusConfig = (status) => {
    const configs = {
      delivered: {
        color: 'bg-gradient-to-r from-green-500 to-emerald-600',
        text: 'Delivered Successfully',
        icon: <CheckCircleOutlined className="text-xl" />,
      },
      shipped: {
        color: 'bg-gradient-to-r from-blue-500 to-cyan-600',
        text: 'In Transit',
        icon: <TruckOutlined className="text-xl" />,
      },
      pending: {
        color: 'bg-gradient-to-r from-orange-500 to-amber-600',
        text: 'Processing',
        icon: <ProductOutlined className="text-xl" />,
      },
      cancelled: {
        color: 'bg-gradient-to-r from-red-500 to-rose-600',
        text: 'Cancelled',
        icon: <CheckCircleOutlined className="text-xl" />,
      },
    };
    return configs[status] || configs.pending;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const statusConfig = getStatusConfig(orderData.orderStatus);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8 flex items-center justify-center">
      <Modal
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        width={900}
        footer={null}
        closeIcon={null}
        className="order-detail-modal"
        styles={{
          body: { padding: 0 },
          content: { padding: 0, overflow: 'hidden', borderRadius: '16px' },
        }}
      >
        <div className="bg-white">
          <div className={`${statusConfig.color} text-white p-6 relative overflow-hidden`}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full -ml-24 -mb-24"></div>

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  {statusConfig.icon}
                  <div>
                    <h2 className="text-2xl font-bold m-0">{statusConfig.text}</h2>
                    <p className="text-white text-opacity-90 text-sm m-0 mt-1">Order #{orderData.orderIdSeq}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold">{orderData.formattedAmount}</div>
                  <div className="text-sm text-white text-opacity-90 mt-1">Total Amount</div>
                </div>
              </div>

              <div className="mt-4 bg-white bg-opacity-20 rounded-md p-2 backdrop-blur-sm">
                <div className="flex justify-between items-center relative">
                  <div className="absolute top-4 left-0 right-0 h-[1px] bg-white bg-opacity-30"></div>
                  <div
                    className="absolute top-4 left-0 h-[1px] bg-white transition-all duration-500"
                    style={{
                      width:
                        orderData.orderStatus === 'delivered'
                          ? '100%'
                          : orderData.orderStatus === 'shipped'
                            ? '66%'
                            : '33%',
                    }}
                  ></div>

                  {[
                    {
                      label: 'Placed',
                      time: orderData.timestamps.orderPlacedAt,
                      icon: <ShoppingOutlined className="text-xs" />,
                    },
                    {
                      label: 'Shipped',
                      time: orderData.timestamps.shippedAt,
                      icon: <TruckOutlined className="text-xs" />,
                    },
                    {
                      label: 'Delivered',
                      time: orderData.timestamps.deliveredAt,
                      icon: <CheckCircleOutlined className="text-xs" />,
                    },
                  ].map((step, index) => (
                    <div key={index} className="flex flex-col items-center relative z-10">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center mb-1 transition-all ${
                          step.time ? 'bg-white text-green-600 shadow' : 'bg-white bg-opacity-30 text-white'
                        }`}
                      >
                        {step.icon}
                      </div>
                      <div className="text-center leading-tight">
                        <div className="text-[10px] font-medium">{step.label}</div>
                        {step.time && (
                          <div className="text-[10px] text-white text-opacity-70 mt-0.5">
                            {new Date(step.time).toLocaleString('en-IN', {
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-6 max-h-[60vh] overflow-y-auto">
            {/* Customer & Payment Cards */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {/* Customer Info Card */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-100">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                    <UserOutlined className="text-white text-lg" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 m-0">Customer Details</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                      <UserOutlined className="text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-gray-500 mb-0.5">Full Name</div>
                      <div className="font-semibold text-gray-800 truncate">{orderData.customerName}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                      <MailOutlined className="text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-gray-500 mb-0.5">Email Address</div>
                      <div className="font-medium text-gray-700 text-sm truncate">{orderData.userId.email}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                      <PhoneOutlined className="text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-gray-500 mb-0.5">Phone Number</div>
                      <div className="font-medium text-gray-700">{orderData.userId.phoneNumber}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Info Card */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border border-green-100">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                    <CreditCardOutlined className="text-white text-lg" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 m-0">Payment Info</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                      <CheckCircleOutlined className="text-green-600" />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-gray-500 mb-0.5">Payment Status</div>
                      <div className="flex items-center gap-2">
                        <Tag color="success" className="m-0 font-semibold">
                          PAID
                        </Tag>
                        <span className="text-sm text-gray-600 uppercase">{orderData.payment.paymentMethod}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                      <DollarOutlined className="text-green-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-gray-500 mb-0.5">Transaction ID</div>
                      <div className="font-mono text-xs text-gray-700 truncate">{orderData.payment.transactionId}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                      <CalendarOutlined className="text-green-600" />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-gray-500 mb-0.5">Payment Date</div>
                      <div className="text-sm font-medium text-gray-700">
                        {new Date(orderData.payment.paymentDate).toLocaleString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Products Section */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <ShoppingOutlined className="text-xl text-indigo-600" />
                <h3 className="text-lg font-bold text-gray-800 m-0">Order Items</h3>
              </div>
              <div className="space-y-3">
                {orderData.products.map((item) => (
                  <div
                    key={item._id}
                    className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-xl p-5 border border-gray-200 hover:shadow-md transition-all"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-start gap-3">
                          <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <ProductOutlined className="text-2xl text-indigo-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-800 text-base mb-1">{item.productName}</h4>
                            <div className="flex items-center gap-3 text-sm">
                              <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full font-medium">
                                Qty: {item.quantity}
                              </span>
                              {item.pricing.unit.discountPercentage > 0 && (
                                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">
                                  {item.pricing.unit.discountPercentage}% OFF
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-2xl font-bold text-indigo-600">
                          ₹{item.pricing.finalPrice.toLocaleString('en-IN')}
                        </div>
                        {item.pricing.basePrice !== item.pricing.finalPrice && (
                          <div className="text-sm text-gray-400 line-through">
                            ₹{item.pricing.basePrice.toLocaleString('en-IN')}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">
                          Base Price ({item.quantity} × ₹{item.pricing.unit.basePrice.toLocaleString('en-IN')})
                        </span>
                        <span className="font-semibold text-gray-800">
                          ₹{item.pricing.basePrice.toLocaleString('en-IN')}
                        </span>
                      </div>
                      {item.pricing.basePrice !== item.pricing.discountPrice && (
                        <div className="flex justify-between text-sm">
                          <span className="text-green-600">Discount Applied</span>
                          <span className="font-semibold text-green-600">
                            - ₹{(item.pricing.basePrice - item.pricing.discountPrice).toLocaleString('en-IN')}
                          </span>
                        </div>
                      )}
                      <Divider className="my-2" />
                      <div className="flex justify-between">
                        <span className="font-bold text-gray-800">Item Total</span>
                        <span className="font-bold text-indigo-600 text-lg">
                          ₹{item.pricing.totalAmount.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Address */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-5 border border-orange-100">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center">
                  <EnvironmentOutlined className="text-white text-lg" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 m-0">Delivery Address</h3>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <HomeOutlined className="text-orange-600 text-lg" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Tag color="orange" className="m-0 uppercase font-semibold">
                      {orderData.address.addressType}
                    </Tag>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-3 text-sm">
                    {orderData.address.line1}, {orderData.address.line2}
                    <br />
                    {orderData.address.city}, {orderData.address.state} - {orderData.address.postalCode}
                  </p>
                  <a
                    href={orderData.address.googleMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-orange-300 text-orange-700 rounded-lg hover:bg-orange-50 transition-all font-medium text-sm"
                  >
                    <EnvironmentOutlined />
                    View on Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gradient-to-r from-slate-100 to-gray-100 px-6 py-4 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-600">
                Order placed on {formatDate(orderData.timestamps.orderPlacedAt)}
              </div>
              <Button onClick={() => setIsModalOpen(false)}>Close</Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default OrderDetailModal;
