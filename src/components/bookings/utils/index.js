export const normalizeBooking = (raw) => {
  if (!raw) return null;

  return {
    bookingId: raw.bookingId || raw.id || '—',

    status: {
      current: raw.status?.current || 'pending',
      paymentStatus: raw.status?.paymentStatus || raw.paymentStatus || 'unpaid',
      isPaid: raw.status?.isPaid ?? false,
    },

    service: {
      title: raw.service?.title || raw.serviceTemplate?.title || 'Unknown Service',
      description: raw.serviceTemplate?.description || 'No description available',
      category: raw.category?.name || raw.service?.category || '—',
      subCategory: raw.subCategory?.name || raw.service?.subCategory || '—',
    },

    customer: {
      name: raw.customer?.name?.includes('undefined') ? 'Customer' : raw.customer?.name || 'Customer',
      phone: raw.customer?.phone || raw.user?.phoneNumber || '—',
      email: raw.customer?.email || '—',
      avatar: raw.customer?.avatar || null,
    },

    vendor: raw.vendor?.isAssigned
      ? {
          name: raw.vendor.name,
          phone: raw.vendor.phone,
          email: raw.vendor.email,
          distance: raw.vendor.distance,
        }
      : null,

    timing: {
      scheduledDate: raw.timing?.scheduledDate || raw.date,
      slot: raw.timing?.slot || raw.timeSlot || '—',
    },

    location: {
      completeAddress: raw.address?.completeAddress || raw.location?.address || '—',
      city: raw.address?.city || '—',
      state: raw.address?.state || '—',
    },

    otpDetails: raw.otpDeatils
      ? {
          otp: raw.otpDeatils.otp,
          isVerified: raw.otpDeatils.isVerified,
        }
      : null,

    pricing: {
      basePrice: raw.pricing?.basePrice || 0,
      couponDiscount: raw.pricing?.couponDiscount || 0,
      membershipDiscount: raw.pricing?.membershipDiscount || 0,
      platformFee: raw.pricing?.platformFee || 0,
      taxAmount: raw.pricing?.taxAmount || 0,
      totalAmount: raw.pricing?.totalAmount || raw.pricing?.finalPrice || 0,
      addOnsTotal: raw.pricing?.addOnsTotal || 0,
    },

    commission: {
      earning:
        raw.pricing.totalAmount -
        (raw.comission?.bookingComissionAmount +
          raw.comission?.addOnsComissionAmount +
          raw.comission?.billingComissionAmount),
      commissionAmout:
        raw.comission?.bookingComissionAmount +
        raw.comission?.addOnsComissionAmount +
        raw.comission?.billingComissionAmount,
    },

    addOns: raw.addOns || [],
  };
};
